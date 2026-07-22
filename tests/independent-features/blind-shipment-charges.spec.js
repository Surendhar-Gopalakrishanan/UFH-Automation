import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const LoginPage = require("../../pages/login-page-tags");
const QuotePage = require("../../pages/quote-form");
const RateCard = require("../../pages/rate-cards");
const BookingPage = require("../../pages/booking-form-steps");
const ResiLift = require("../../pages/booking-resilift");
const Broker = require("../../pages/booking-broker-information");
const QuoteDetails = require("../../pages/quote-details");
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/naaf.json')));

/**
 * Blind Shipment Charge Validation Test Suite
 * 
 * Purpose: Validate charges when Hide Pickup/Hide Delivery options are selected
 * 
 * Hierarchical Rule System (Most Specific → Most General):
 * 1. Product + Region + Country + Service Centre + Account
 * 2. Product + Region + Country + Service Centre
 * 3. Product + Region + Country
 * 4. Product + Region
 * 
 * Suspension Logic:
 * - Suspension = Y → Blind Shipment NOT available (charge should NOT be applied)
 * - Suspension = N or blank → Blind Shipment available (charge should be applied when selected)
 * 
 * Charge Validation Scenarios:
 * - Hide Pickup only
 * - Hide Delivery only  
 * - Both Hide Pickup and Hide Delivery
 * - With Cargo Ready Date
 * - With Pickup Appointment
 * - With Delivery Window
 * - With Delivery Appointment
 */

// Array to store charge validation results
const chargeResults = [];

/**
 * Helper function to validate blind shipment charges
 */
async function validateBlindShipmentCharges(page, testdata, scenario) {
    const quoteDetails = new QuoteDetails(page, testdata);
    
    try {
        // Open quote details modal to check charges
        await quoteDetails.openQuoteModalInfoIcon();
        await page.waitForTimeout(2000);
        
        // Expand the appropriate charges section based on incoterm
        if (testdata.incoterm === 'prepaid') {
            await page.locator(quoteDetails.btnOpenShipperChargesAccordianModal).click();
        } else if (testdata.incoterm === 'collect') {
            await page.locator(quoteDetails.btnOpenConsigneeChargesAccordianModal).click();
        } else if (testdata.incoterm === 'thirdparty') {
            await page.locator(quoteDetails.btnOpen3RDPartyChargesAccordianModal).click();
        }
        
        await page.waitForTimeout(1000);
        
        // Define charge line items to look for
        const blindShipmentCharges = [
            'BLIND SHIPMENT',
            'BLIND PICKUP',
            'BLIND DELIVERY',
            'HIDE SHIPPER',
            'HIDE CONSIGNEE',
            'REQUEST APPOINTMENT'
        ];
        
        const foundCharges = [];
        
        // Check for each charge line item
        for (const chargeItem of blindShipmentCharges) {
            const chargeLocator = `//div[@role="region"]/descendant::p[contains(text(),'${chargeItem}')]`;
            const chargeValueLocator = `//div[@role="region"]/descendant::p[contains(text(),'${chargeItem}')]/parent::dt/following-sibling::dd/p/span`;
            
            const isVisible = await page.locator(chargeLocator).isVisible().catch(() => false);
            
            if (isVisible) {
                const chargeValue = await page.locator(chargeValueLocator).innerText();
                foundCharges.push({
                    chargeName: chargeItem,
                    chargeValue: chargeValue
                });
                console.log(`✓ Found charge: ${chargeItem} = ${chargeValue}`);
            }
        }
        
        // Get total charges
        const totalCharges = await quoteDetails.fetchTotalCharges();
        
        // Close modal
        await quoteDetails.closeQuoteModal();
        
        // Validate based on scenario
        const validationResult = {
            testCase: testdata.case,
            scenario: scenario,
            hidePickup: testdata.bookingStep1?.hideMyPickup === 'yes',
            hideDelivery: testdata.bookingStep2?.hideMyDelivery === 'yes',
            pickupType: testdata.bookingStep1?.cargoReadyDate === 'yes' ? 'Cargo Ready Date' : 'Pickup Appointment',
            deliveryType: testdata.bookingStep2?.deliveryWindow === 'yes' ? 'Delivery Window' : 'Delivery Appointment',
            foundCharges: foundCharges,
            totalCharges: totalCharges,
            expectedCharges: calculateExpectedCharges(testdata),
            status: 'Pending'
        };
        
        // Validation logic
        const shouldHaveBlindShipmentCharge = 
            testdata.bookingStep1?.hideMyPickup === 'yes' || 
            testdata.bookingStep2?.hideMyDelivery === 'yes';
        
        if (shouldHaveBlindShipmentCharge && foundCharges.length > 0) {
            validationResult.status = 'Passed';
            validationResult.message = 'Blind shipment charges applied correctly';
        } else if (!shouldHaveBlindShipmentCharge && foundCharges.length === 0) {
            validationResult.status = 'Passed';
            validationResult.message = 'No blind shipment charges applied as expected';
        } else if (shouldHaveBlindShipmentCharge && foundCharges.length === 0) {
            validationResult.status = 'Failed';
            validationResult.message = 'Blind shipment charges missing when Hide Pickup/Delivery selected';
        } else {
            validationResult.status = 'Failed';
            validationResult.message = 'Unexpected blind shipment charges found';
        }
        
        chargeResults.push(validationResult);
        return validationResult;
        
    } catch (error) {
        console.error(`Error validating charges for ${scenario}:`, error.message);
        chargeResults.push({
            testCase: testdata.case,
            scenario: scenario,
            status: 'Error',
            message: error.message
        });
        throw error;
    }
}

/**
 * Calculate expected charges based on test data configuration
 */
function calculateExpectedCharges(testdata) {
    const expected = [];
    
    // If hide pickup is selected, expect blind pickup charge
    if (testdata.bookingStep1?.hideMyPickup === 'yes') {
        expected.push('BLIND PICKUP or HIDE SHIPPER charge');
    }
    
    // If hide delivery is selected, expect blind delivery charge
    if (testdata.bookingStep2?.hideMyDelivery === 'yes') {
        expected.push('BLIND DELIVERY or HIDE CONSIGNEE charge');
    }
    
    // If appointments are selected, may have appointment charge
    if (testdata.bookingStep1?.pickupAppointment === 'yes' || 
        testdata.bookingStep2?.deliveryAppointment === 'yes') {
        expected.push('REQUEST APPOINTMENT charge (if applicable)');
    }
    
    return expected.length > 0 ? expected : ['No blind shipment charges expected'];
}

/**
 * Main test function for running blind shipment charge validation
 */
async function runBlindShipmentChargeTests(user) {
    console.log("=".repeat(80));
    console.log("Running Blind Shipment Charge Validation Tests");
    console.log(`User: ${user.username} | Type: ${user.userType}`);
    console.log("=".repeat(80));
    
    // Filter test cases that have blind shipment options
    const blindShipmentCases = testDataQuote.filter(data => 
        data.bookingStep1?.hideMyPickup === 'yes' || 
        data.bookingStep2?.hideMyDelivery === 'yes'
    );
    
    console.log(`Found ${blindShipmentCases.length} test cases with blind shipment options\n`);
    
    blindShipmentCases.forEach((data) => {
        test(`Blind Shipment Charges: ${data.case} for ${user.username}`, async ({ page }) => {
            console.log("\n" + "=".repeat(80));
            console.log(`Test Case: ${data.case}`);
            console.log(`Hide Pickup: ${data.bookingStep1?.hideMyPickup || 'no'}`);
            console.log(`Hide Delivery: ${data.bookingStep2?.hideMyDelivery || 'no'}`);
            console.log("=".repeat(80));
            
            test.setTimeout(300000); // 5 minutes
            
            let shipmentNumber = null;
            
            try {
                // Initialize page objects
                const login = new LoginPage(page, user.userType);
                const quote = new QuotePage(page, data);
                const rateCard = new RateCard(page, data);
                const booking = new BookingPage(page, data);
                const resilift = new ResiLift(page, data);
                const broker = new Broker(page, data);
                
                // Login
                await login.login();
                await page.waitForTimeout(2000);
                
                // Create quote
                await quote.createQuote();
                
                // Select rate card options
                await rateCard.selectBrokerage();
                await rateCard.selectRateCard();
                
                // Step 1: Pickup details
                await resilift.selectPickupResidential();
                await resilift.selectPickupLoadingdock();
                await resilift.selectHideMyPickup();
                
                // Select pickup type
                if (data.bookingStep1.cargoReadyDate === 'yes') {
                    await resilift.selectCargoReadyDate();
                } else if (data.bookingStep1.pickupAppointment === 'yes') {
                    await resilift.selectPickupAppointment();
                    await resilift.enterPickupAppointmentNotes();
                }
                
                // Shipper information
                await booking.shipperInformation(broker);
                
                // Step 2: Delivery details
                await resilift.selectDeliveryResidential();
                await resilift.selectDeliveryLoadingdock();
                await resilift.selectHideMyDelivery();
                
                // Select delivery type
                if (data.bookingStep2.deliveryWindow === 'yes') {
                    await resilift.selectDeliveryWindow();
                } else if (data.bookingStep2.deliveryAppointment === 'yes') {
                    await resilift.selectDeliveryAppointment();
                    await resilift.enterAppointmentNotes();
                }
                
                // Consignee information
                await booking.consigneeInformation();
                
                // Before submitting, validate charges on booking summary
                console.log("\n📊 Validating Blind Shipment Charges...");
                const chargeValidation = await validateBlindShipmentCharges(
                    page, 
                    data, 
                    'Before Booking Submission'
                );
                
                // Log validation results
                console.log("\n" + "-".repeat(80));
                console.log("Charge Validation Results:");
                console.log("-".repeat(80));
                console.log(`Status: ${chargeValidation.status}`);
                console.log(`Message: ${chargeValidation.message}`);
                console.log(`Charges Found: ${chargeValidation.foundCharges.length}`);
                chargeValidation.foundCharges.forEach(charge => {
                    console.log(`  - ${charge.chargeName}: ${charge.chargeValue}`);
                });
                console.log(`Total Charges: ${chargeValidation.totalCharges}`);
                console.log("-".repeat(80));
                
                // Assert that charges are as expected
                expect(chargeValidation.status).toBe('Passed');
                
                // Submit booking
                await booking.approveAndSubmit();
                shipmentNumber = await booking.bookingConfirmationScreen();
                
                console.log(`\n✅ Booking created successfully: ${shipmentNumber}`);
                
            } catch (error) {
                console.error(`\n❌ Test failed for case ${data.case}:`, error.message);
                throw error;
            }
        });
    });
    
    // Generate charge validation report
    test.afterAll(async () => {
        if (chargeResults.length > 0) {
            console.log('\n' + '='.repeat(80));
            console.log('BLIND SHIPMENT CHARGE VALIDATION REPORT');
            console.log('='.repeat(80));
            
            const passed = chargeResults.filter(r => r.status === 'Passed').length;
            const failed = chargeResults.filter(r => r.status === 'Failed').length;
            const errors = chargeResults.filter(r => r.status === 'Error').length;
            
            console.log(`\nSummary:`);
            console.log(`  Total Tests: ${chargeResults.length}`);
            console.log(`  ✅ Passed: ${passed}`);
            console.log(`  ❌ Failed: ${failed}`);
            console.log(`  ⚠️  Errors: ${errors}`);
            console.log('='.repeat(80));
            
            chargeResults.forEach((result, index) => {
                console.log(`\nTest ${index + 1}: ${result.testCase}`);
                console.log(`  Scenario: ${result.scenario}`);
                console.log(`  Hide Pickup: ${result.hidePickup ? 'Yes' : 'No'}`);
                console.log(`  Hide Delivery: ${result.hideDelivery ? 'No' : 'No'}`);
                console.log(`  Pickup Type: ${result.pickupType || 'N/A'}`);
                console.log(`  Delivery Type: ${result.deliveryType || 'N/A'}`);
                console.log(`  Status: ${result.status}`);
                console.log(`  Message: ${result.message}`);
                
                if (result.foundCharges && result.foundCharges.length > 0) {
                    console.log(`  Charges Found:`);
                    result.foundCharges.forEach(charge => {
                        console.log(`    - ${charge.chargeName}: ${charge.chargeValue}`);
                    });
                }
                
                if (result.totalCharges) {
                    console.log(`  Total Charges: ${result.totalCharges}`);
                }
                
                console.log('-'.repeat(80));
            });
            
            // Save report to file
            const reportPath = path.join(
                process.cwd(), 
                'utilities', 
                'results', 
                'blind-shipment-charge-validation-report.json'
            );
            fs.writeFileSync(reportPath, JSON.stringify(chargeResults, null, 2));
            console.log(`\n📄 Detailed report saved to: ${reportPath}\n`);
        }
    });
}

// Export for use in runner
module.exports = { runBlindShipmentChargeTests, validateBlindShipmentCharges };
