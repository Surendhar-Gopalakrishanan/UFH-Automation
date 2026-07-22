import { test } from '@playwright/test';
import LoginPage from '../../pages/login-page-tags';
import QuotePage from '../../pages/quote-form';
import RateCard from '../../pages/rate-cards';
import BookingPage from '../../pages/booking-form-steps';
import ResiLift from '../../pages/booking-resilift';
import Broker from '../../pages/booking-broker-information';
import AdaptivePrice from '../../pages/adaptive-price';
import QuoteDetails from '../../pages/quote-details';

const data = JSON.parse(JSON.stringify(require('../../utilities/testdata/AdaptiveRates.json')));

async function runTests(user) {

    test(`Dynamic Price for ${user.username}`, async ({ page }) => {
 
      // Initialize pages with the userType
      const login = new LoginPage(page, user.userType);
       const quote = new QuotePage(page, data);
      const adaptivePrice= new AdaptivePrice(page)
       const rateCard = new RateCard(page, data);
      const booking = new BookingPage(page, data);
      const resilift = new ResiLift(page, data);
      const broker = new Broker(page, data);
      const quoteDetails=new QuoteDetails(page,data);
      
      
      await adaptivePrice.saveAdaptivePriceConfgToJSON()
      await login.login();
//       // // Uncomment and complete other steps as needed
      //pening--falgadaptierate,
      await quote.createQuote();

      await quoteDetails.openDetailsModal();
      await quoteDetails.expandChargesSection();
      await quoteDetails.validateAParticularChargeLineItem('AIR FREIGHT');
      await quoteDetails.closeQuoteModal();
      await adaptivePrice.validateAFChargePerAttempt();
     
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
      //  await adaptivePrice.validateAFCharge();
      
      
   // });
  });
}

// Export the function so it can be used in the runner
module.exports = runTests;
