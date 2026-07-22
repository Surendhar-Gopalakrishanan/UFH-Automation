import { test,expect } from '@playwright/test';
import LoginPage from '../../pages/login-page-tags';
import QuotePage from '../../pages/quote-form';
import RateCard from '../../pages/rate-cards';
import BookingPage from '../../pages/booking-form-steps';
import ResiLift from '../../pages/booking-resilift';
import Broker from '../../pages/booking-broker-information';
import HighValueAuthorisation from '../../pages/high-value-authorisation'
//const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/testdata/iaf-negotiated.json')));
const testdata = JSON.parse(JSON.stringify(require('../../utilities/test-data/iaf-high-value.json')));
//let userType = null;  // Will store the current userType
//const user= JSON.parse(JSON.stringify(require('../../../utilities/testdata/login-data.json')));
// This function will be called for each user in the runner
async function runTests(user) {
  //const userType = user.userType;  // Set the userType for the current user
  //console.log("Running tests for user:", user.username, "with userType:", user.userType);

  // Loop through all cases in testDataQuote
  testdata.forEach((data) => {
    test(`High Value authorisation verification for ${data.mode}  ${data.movementType} ${data.case} for ${user.username} for insurance case ${data.insurance}`, async ({ page }) => {
      test.setTimeout(150_000);
       //  test(`IAF Booking ${data.movementType} ${data.case} for `, async ({ page }) => {
      console.log("Running test case:", data.case, "for user:");

      //console.log(`Navigating to: ${page.url()}`);

      // Initialize pages with the userType
      const login = new LoginPage(page, user.userType);
      const quote = new QuotePage(page, data);
      const rateCard = new RateCard(page, data);
      const booking = new BookingPage(page, data);
      const resilift = new ResiLift(page, data);
      const broker = new Broker(page, data);
      const highvaluecargo=new HighValueAuthorisation(page,data,expect)

      // Perform the login and booking steps
      await login.login();
      // Uncomment and complete other steps as needed
      await quote.createQuote();
     
      //await rateCard.selectBrokerage();
      await rateCard.selectInsurance();
      
      await rateCard.selectRateCard();
     // await resilift.selectPickupResidential();
      await resilift.selectPickupLoadingdock();
      await booking.shipperInformation(broker);
     // await resilift.selectDeliveryResidential();
      await resilift.selectDeliveryLoadingdock();
      await booking.consigneeInformation(broker);
      await booking.approveAndSubmit();
      await booking.bookingConfirmationScreen();
       await highvaluecargo.clickOnQuoteDetailsOnBookingCompletedScreen();
      await highvaluecargo.validateHCVLabelAuthCode(data.insurance,"highcargovalue");
    })
  });
}
module.exports = runTests;