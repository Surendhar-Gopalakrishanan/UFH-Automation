import { test } from '@playwright/test';
import LoginPage from '../../pages/login-page-tags';
import QuotePage from '../../pages/quote-form';
import RateCard from '../../pages/rate-cards';
import BookingPage from '../../pages/booking-form-steps';
import ResiLift from '../../pages/booking-resilift';
import Broker from '../../pages/booking-broker-information';
import DocumentArchival from '../../pages/document-archival';

//const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/testdata/iaf-negotiated.json')));
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/test.json')));


// This function will be called for each user in the runner
async function runTests(user) {
  
  console.log("Running tests for user:", user.username, "with userType:", user.userType);

  // Loop through all cases in testDataQuote
  testDataQuote.forEach((data) => {
    test(`Document Archival ${data.movementType} ${data.case} for ${user.username}`, async ({ page }) => {
      console.log("Running test case:", data.case, "for user:", user.username);

     

      // Initialize pages with the userType
      const login = new LoginPage(page, user.userType);
      const quote = new QuotePage(page, data);
      const rateCard = new RateCard(page, data);
      const booking = new BookingPage(page, data);
      const resilift = new ResiLift(page, data);
      const broker = new Broker(page, data);
      const documentArchival=new DocumentArchival(page,data);

      // Perform the login and booking steps
      await login.login();
      // Uncomment and complete other steps as needed
      // await quote.createQuote();
      // await rateCard.selectBrokerage();
      // await rateCard.selectInsurance();
      // await rateCard.selectRateCard();
      // await resilift.selectPickupResidential();
      // await resilift.selectPickupLoadingdock();
      // await booking.shipperInformation(broker);
      // await resilift.selectDeliveryResidential();
      // await resilift.selectDeliveryLoadingdock();
      // await booking.consigneeInformation(broker);
      // await booking.approveAndSubmit();
      // await booking.bookingConfirmationScreen();
      await documentArchival.navigateToDocumentArchivalPage()
      await documentArchival.validateTabsInArchivalPage()
      //await documentArchival.validateShipmentRecordInArchival()
    });
  });
}

// Export the function so it can be used in the runner
module.exports = runTests;
