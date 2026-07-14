import { test } from '@playwright/test';
import LoginPage from '../../pages/login-page-tags';
import QuotePage from '../../pages/quote-form';
import RateCard from '../../pages/rate-cards';
import BookingPage from '../../pages/booking-form-steps';
import ResiLift from '../../pages/booking-resilift';
import Broker from '../../pages/booking-broker-information';
import DynamicPrice from '../../pages/dynamic-price';

const data = JSON.parse(JSON.stringify(require('../../utilities/testdata/dynamic-rates.json')));

async function runTests(user) {

    test(`Dynamic Price for ${user.username}`, async ({ page }) => {
 
      // Initialize pages with the userType
      const login = new LoginPage(page, user.userType);
      const dynamicPrice= new DynamicPrice(page)
       const rateCard = new RateCard(page, data);
      const booking = new BookingPage(page, data);
      const resilift = new ResiLift(page, data);
      const broker = new Broker(page, data);
      
      await dynamicPrice.setupDb()
      await dynamicPrice.saveDynamicRatesLaneDataToJSON()
      await login.login();
      await dynamicPrice.createQuoteWithDyanmicRatesData()
      // await dynamicPrice.completeBookingWithDyanmicRatesLans()
      // // Uncomment and complete other steps as needed
      // // await quote.createQuote();
      // // await rateCard.selectBrokerage();
      // // await rateCard.selectInsurance();
      // await rateCard.selectRateCard();
      // await resilift.selectPickupResidential();
      // await resilift.selectPickupLoadingdock();
      // await booking.shipperInformation(broker);
      // await resilift.selectDeliveryResidential();
      // await resilift.selectDeliveryLoadingdock();
      // await booking.consigneeInformation(broker);
      // await booking.approveAndSubmit();
      // await booking.bookingConfirmationScreen();
      
   // });
  });
}

// Export the function so it can be used in the runner
module.exports = runTests;
