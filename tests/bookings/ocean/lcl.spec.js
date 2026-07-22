import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const LoginPage=require("../../../pages/login-page-tags")
const QuotePage=require("../../../pages/quote-form")
const RateCard=require("../../../pages/rate-cards")
const BookingPage=require("../../../pages/booking-form-steps")
const ResiLift=require("../../../pages/booking-resilift")
const Broker=require("../../../pages/booking-broker-information")
const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/test-data/lcl.json')))
//const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/test-data/LCL-negotiated.json')))
const testDataBooking = JSON.parse(JSON.stringify(require('../../../utilities/test-data/booking-form.json')))
 const { envType } = require('../../../playwright.config');

// This function will be called for each user in the runner
async function runTests(user) {
    //const userType = user.userType;  // Set the userType for the current user
    console.log("Running tests for user:", user.username, "with userType:", user.userType);
  
    // Loop through all cases in testDataQuote
    testDataQuote.forEach((data) => {
      test(`LCL Booking ${data.movementType} ${data.case} for ${user.username}`, async ({ page }) => {
        console.log("Running test case:", data.case, "for user:", user.username);
  
        //console.log(`Navigating to: ${page.url()}`);
  
        // Initialize pages with the userType
        const login = new LoginPage(page, user.userType);
        const quote = new QuotePage(page, data);
        const rateCard = new RateCard(page, data);
        const booking = new BookingPage(page, data);
        const resilift = new ResiLift(page, data);
        const broker = new Broker(page, data);
  
        // Perform the login and booking steps
        await login.login();
        // Uncomment and complete other steps as needed
        await quote.createQuote();
        await rateCard.selectBrokerage();
        await rateCard.selectInsurance();
        await rateCard.selectRateCard();
        await resilift.selectPickupResidential();
        await resilift.selectPickupLoadingdock();
        await booking.shipperInformation(broker);
        await resilift.selectDeliveryResidential();
        await resilift.selectDeliveryLoadingdock();
        await booking.consigneeInformation(broker);
      //    if (envType !== 'PROD') 
      await booking.approveAndSubmit();
       await booking.bookingConfirmationScreen();
      });
    });
  }
  
  // Export the function so it can be used in the runner
  module.exports = runTests;
  