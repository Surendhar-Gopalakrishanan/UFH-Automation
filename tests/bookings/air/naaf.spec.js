import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
import * as fs from 'fs';
import * as path from 'path';

const LoginPage=require("../../../pages/login-page-tags")
const QuotePage=require("../../../pages/quote-form")
const RateCard=require("../../../pages/rate-cards")
const BookingPage=require("../../../pages/booking-form-steps")
const ResiLift=require("../../../pages/booking-resilift")
const Broker=require("../../../pages/booking-broker-information")
//const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/testdata/NAAF-negotiated.json')))
const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/test-data/naaf.json')))
//const testDataBooking = JSON.parse(JSON.stringify(require('../../../utilities/testdata/Booking-form.json')))

// Array to store test results
const testResults = [];


// This function will be called for each user in the runner
async function runTests(user) {
    //const userType = user.userType;  // Set the userType for the current user
    console.log("Running tests for user:", user.username, "with userType:", user.userType);
  
    // Loop through all cases in testDataQuote
    testDataQuote.forEach((data) => {
      test(`NAAF Booking ${data.movementType} ${data.case} for ${user.username}`, async ({ page }) => {
        console.log("Running test case:", data.case, "for user:", user.username);
  
        // Set longer timeout for each test
        test.setTimeout(300000); // 5 minutes per test
        
        let shipmentNumber = null;
        
        try {
            // Initialize pages with the userType
            const login = new LoginPage(page, user.userType);
            const quote = new QuotePage(page, data);
            const rateCard = new RateCard(page, data);
            const booking = new BookingPage(page, data);
            const resilift = new ResiLift(page, data);
            const broker = new Broker(page, data);
      
            // Perform the login and booking steps
            await login.login();
            await page.waitForTimeout(2000); // Wait after login
            // Uncomment and complete other steps as needed
            await quote.createQuote();
            await rateCard.selectBrokerage();
            //await rateCard.selectInsurance();
            await rateCard.selectRateCard();
            await resilift.selectPickupResidential();
            await resilift.selectPickupLoadingdock();
            await resilift.selectHideMyPickup();
            
            // Booking Step 1: Select either Cargo Ready Date OR Pickup Appointment
            let step1Selection = '';
            if(data.bookingStep1.cargoReadyDate === 'yes') {
                await resilift.selectCargoReadyDate();
                step1Selection = 'Cargo Ready Date';
            } else if(data.bookingStep1.pickupAppointment === 'yes') {
                await resilift.selectPickupAppointment();
                await resilift.enterPickupAppointmentNotes();
                step1Selection = 'Pickup Appointment';
            }
            
            await booking.shipperInformation(broker);
            await resilift.selectDeliveryResidential();
            await resilift.selectDeliveryLoadingdock();
            await resilift.selectHideMyDelivery();
            
            // Booking Step 2: Select either Delivery Window OR Delivery Appointment
            let step2Selection = '';
            if(data.bookingStep2.deliveryWindow === 'yes') {
                await resilift.selectDeliveryWindow();
                step2Selection = 'Delivery Window';
            } else if(data.bookingStep2.deliveryAppointment === 'yes') {
                await resilift.selectDeliveryAppointment();
                await resilift.enterAppointmentNotes();
                step2Selection = 'Delivery Appointment';
            }
            
            await booking.consigneeInformation();
            await booking.approveAndSubmit();
            shipmentNumber = await booking.bookingConfirmationScreen();
            
            // Store result
            testResults.push({
                testCase: data.case,
                shipmentNumber: shipmentNumber || 'Not Generated',
                step1: step1Selection,
                step2: step2Selection,
                hideShipper: data.bookingStep1.hideMyPickup === 'yes' ? 'Yes' : 'No',
                hideConsignee: data.bookingStep2.hideMyDelivery === 'yes' ? 'Yes' : 'No',
                pickupNotes: data.bookingStep1.pickupNotes || 'N/A',
                deliveryNotes: data.bookingStep2.deliveryNotes || 'N/A',
                status: 'Passed'
            });
            
        } catch (error) {
            console.log(`Test failed for case ${data.case}:`, error.message);
            testResults.push({
                testCase: data.case,
                shipmentNumber: 'Failed',
                step1: data.bookingStep1.cargoReadyDate === 'yes' ? 'Cargo Ready Date' : 'Pickup Appointment',
                step2: data.bookingStep2.deliveryWindow === 'yes' ? 'Delivery Window' : 'Delivery Appointment',
                hideShipper: data.bookingStep1.hideMyPickup === 'yes' ? 'Yes' : 'No',
                hideConsignee: data.bookingStep2.hideMyDelivery === 'yes' ? 'Yes' : 'No',
                pickupNotes: data.bookingStep1.pickupNotes || 'N/A',
                deliveryNotes: data.bookingStep2.deliveryNotes || 'N/A',
                status: 'Failed',
                error: error.message
            });
            throw error; // Re-throw to mark test as failed
        }
      });
    });
    
    // Generate report after all tests complete
    test.afterAll(async () => {
        if (testResults.length > 0) {
            console.log('\n========================================');
            console.log('           TEST EXECUTION REPORT        ');
            console.log('========================================\n');
            
            testResults.forEach((result, index) => {
                console.log(`Test ${index + 1}: ${result.testCase}`);
                console.log(`  Shipment Number: ${result.shipmentNumber}`);
                console.log(`  Step 1 Selection: ${result.step1}`);
                console.log(`  Step 2 Selection: ${result.step2}`);
                console.log(`  Hide My Shipper: ${result.hideShipper}`);
                console.log(`  Hide My Consignee: ${result.hideConsignee}`);
                if (result.pickupNotes !== 'N/A') {
                    console.log(`  Pickup Notes: ${result.pickupNotes}`);
                }
                if (result.deliveryNotes !== 'N/A') {
                    console.log(`  Delivery Notes: ${result.deliveryNotes}`);
                }
                console.log(`  Status: ${result.status}`);
                if (result.error) {
                    console.log(`  Error: ${result.error}`);
                }
                console.log('----------------------------------------\n');
            });
            
            // Save report to file
            const reportPath = path.join(process.cwd(), 'utilities', 'results', 'test-execution-report.json');
            fs.writeFileSync(reportPath, JSON.stringify(testResults, null, 2));
            console.log(`Report saved to: ${reportPath}\n`);
        }
    });
  }
  
  module.exports = runTests;
