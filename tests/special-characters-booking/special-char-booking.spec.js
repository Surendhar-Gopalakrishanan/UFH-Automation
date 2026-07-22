const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/login-page-tags');
const QuotePage = require('../../pages/quote-form');
const RateCard = require('../../pages/rate-cards');
const BookingPage = require('../../pages/booking-form-steps');
const ResiLift = require('../../pages/booking-resilift');
const Broker = require('../../pages/booking-broker-information');
const QuoteDetails = require('../../pages/quote-details');
const { SpecialCharacterBooking } = require('./special-char-booking-page');

const testDataQuote = JSON.parse(JSON.stringify(require('./special-char-test-data.json')));

// Sales user configuration
const salesUser = {
  username: "CW000005361@ups.com",
  userType: "Sales"
};

// Single test that processes all test data sequentially
test(`Special Characters E2E Booking - Multiple Test Data`, async ({ page }) => {
  console.log(`Starting test with ${testDataQuote.length} test data entries`);

  // Login once at the beginning
  const login = new LoginPage(page, salesUser.userType);
  console.log("Logging in as", salesUser.userType, "user...");
  await login.login();
  await page.waitForLoadState('load', { timeout: 60000 });
  await page.waitForTimeout(3000);

  // Loop through all test data
  for (let i = 0; i < testDataQuote.length; i++) {
    const data = testDataQuote[i];
    const iterationNum = i + 1;
    
    console.log(`\n${"=".repeat(80)}`);
    console.log(`STARTING ITERATION ${iterationNum}/${testDataQuote.length}`);
    console.log(`Test Case: ${data.case} - ${data.mode.toUpperCase()} ${data.movementType}`);
    console.log(`${"=".repeat(80)}\n`);

    // Initialize page objects with current test data
    const quote = new QuotePage(page, data);
    const rateCard = new RateCard(page, data);
    const booking = new BookingPage(page, data);
    const resilift = new ResiLift(page, data);
    const broker = new Broker(page, data);
    const quoteDetails = new QuoteDetails(page, data);
    const specialCharBooking = new SpecialCharacterBooking(page, data);

    try {
      // Step 1: Create Quote with special characters
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 1: Creating quote with special characters...`);
      await page.waitForLoadState('load', { timeout: 30000 });
      await page.waitForTimeout(3000);
      await quote.createQuote();
      await page.waitForTimeout(2000);
      
      // Step 2: Validate special characters in quote fields
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 2: Validating special characters in quote fields...`);
      await specialCharBooking.validateSpecialCharsInQuoteFields();

      // Step 3: Select brokerage and insurance
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 3: Selecting brokerage and insurance options...`);
      await rateCard.selectBrokerage();
      await rateCard.selectInsurance();

      // Step 4: Validate quote details
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 4: Validating quote details...`);
      await quoteDetails.openDetailsModal();
      await quoteDetails.validateQuoteDetails();
      await quoteDetails.saveQuoteDetailsToFile();
      await quoteDetails.closeQuoteModal();

      // Step 5: Select rate card
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 5: Selecting rate card...`);
      await rateCard.selectRateCard();
      await page.waitForTimeout(3000);
      await page.waitForLoadState('load', { timeout: 30000 });

      // Step 6: Configure pickup details
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 6: Configuring pickup details with special characters...`);
      await page.waitForTimeout(2000);
      await resilift.selectPickupResidential();
      await resilift.selectPickupLoadingdock();
      await page.waitForTimeout(2000);

      // Step 7: Fill shipper information with special characters
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 7: Filling shipper information with special characters...`);
      await page.waitForLoadState('domcontentloaded', { timeout: 30000 });
      await page.waitForTimeout(3000);
      await specialCharBooking.fillShipperWithSpecialChars(broker);
      
      // Step 8: Click continue on Step 1
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 8: Clicking Continue on booking Step 1...`);
      await specialCharBooking.clickContinueStep1();
      
      // Step 9: Configure delivery details
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 9: Configuring delivery details...`);
      await page.waitForTimeout(2000);
      await resilift.selectDeliveryResidential();
      await resilift.selectDeliveryLoadingdock();
      await page.waitForTimeout(2000);

      // Step 10: Fill consignee information with special characters
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 10: Filling consignee information with special characters...`);
      await page.waitForLoadState('domcontentloaded', { timeout: 30000 });
      await page.waitForTimeout(3000);
      await specialCharBooking.fillConsigneeWithSpecialChars(broker);
      
      // Step 11: Click continue on Step 2
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 11: Clicking Continue on booking Step 2...`);
      await specialCharBooking.clickContinueStep2();

      // Step 12: Validate special characters persistence
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 12: Validating special characters persistence across forms...`);
      await specialCharBooking.validateSpecialCharsPersistence();

      // Step 13: Set up API response capture
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 13: Setting up API response capture...`);
      const apiResponsePromise = specialCharBooking.captureSubmitBookingResponse();

      // Step 14: Submit booking
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 14: Approving and submitting booking...`);
      await page.waitForTimeout(3000);
      await booking.approveAndSubmit();
      await page.waitForTimeout(5000);

      // Step 15: Wait for API response
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 15: Waiting for SubmitBooking API response...`);
      await apiResponsePromise;

      // Step 16: Verify booking confirmation
      console.log(`[${iterationNum}/${testDataQuote.length}] Step 16: Verifying booking confirmation...`);
      await specialCharBooking.validateBookingConfirmationWithSpecialChars();
      
      // Save booking confirmation details without closing the page
      await page.waitForSelector(booking.shipmentNumber, { state: 'visible', timeout: 30000 });
      const shipmentNumberValue = await page.locator(booking.shipmentNumber).innerText();
      console.log(`✅ Booking completed! Shipment Number: ${shipmentNumberValue}`);

      console.log(`\n✅ ITERATION ${iterationNum}/${testDataQuote.length} COMPLETED SUCCESSFULLY!`);
      console.log(`Test case ${data.case} - ${data.mode.toUpperCase()} ${data.movementType} passed!\n`);

      // Navigate back to quote tab for next iteration (if not the last one)
      if (i < testDataQuote.length - 1) {
        console.log(`\n🔄 Navigating back to Quote tab for next iteration...\n`);
        await page.waitForTimeout(5000);
        const quoteTabSelector = "//*[@automationdata_id='quotemenuid']/parent::a";
        
        // Try to click the quote tab
        try {
          await page.click(quoteTabSelector, { timeout: 10000 });
          await page.waitForTimeout(3000);
          // Click twice to ensure navigation (as per existing pattern)
          await page.click(quoteTabSelector);
          await page.waitForTimeout(5000);
          await page.waitForLoadState('load', { timeout: 30000 });
          console.log("✅ Successfully navigated to Quote tab\n");
        } catch (navError) {
          console.log("⚠️ Could not click quote tab directly, trying alternative navigation...");
          // Alternative: navigate via URL or dashboard
          const dashboardCTA = '//li/a[@href="/forwardinghub/us/en/dashboard"]';
          await page.click(dashboardCTA);
          await page.waitForTimeout(3000);
          await page.waitForLoadState('load', { timeout: 30000 });
          await page.click(quoteTabSelector);
          await page.waitForTimeout(5000);
          console.log("✅ Successfully navigated to Quote tab via Dashboard\n");
        }
      }

    } catch (error) {
      console.error(`\n❌ ITERATION ${iterationNum}/${testDataQuote.length} FAILED!`);
      console.error(`Test case ${data.case} failed:`, error.message);
      
      // Take screenshot on failure - only if page is still open
      try {
        if (!page.isClosed()) {
          await page.screenshot({ 
            path: `test-results/special-chars-failure-iteration${iterationNum}-${data.case}-${Date.now()}.png`,
            fullPage: true 
          });
        }
      } catch (screenshotError) {
        console.log('Could not take screenshot:', screenshotError.message);
      }
      
      throw error;
    }
  }

  console.log(`\n${"=".repeat(80)}`);
  console.log(`ALL ${testDataQuote.length} ITERATIONS COMPLETED SUCCESSFULLY! 🎉`);
  console.log(`${"=".repeat(80)}\n`);
});
