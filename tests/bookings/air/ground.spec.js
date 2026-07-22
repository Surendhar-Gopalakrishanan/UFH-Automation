import { test } from '@playwright/test';
import LoginPage from '../../../pages/login-page-tags';
import QuotePage from '../../../pages/quote-form';
import RateCard from '../../../pages/rate-cards';
import BookingPage from '../../../pages/booking-form-steps';
import ResiLift from '../../../pages/booking-resilift';
import Broker from '../../../pages/booking-broker-information';

const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/testdata/Ground-rates.json')))

async function runTests(user) {
  testDataQuote.forEach((data) => {
    test(`Ground Booking ${data.movementType} ${data.case} for ${user.username}`, async ({ page }) => {
      test.setTimeout(120_000);

      console.log("Running test case:", data.case, "for user:", user.username);

      const login = new LoginPage(page, user.userType);
      const quote = new QuotePage(page, data);
      const rateCard = new RateCard(page, data);
      const booking = new BookingPage(page, data);
      const resilift = new ResiLift(page, data);
      const broker = new Broker(page, data);

      await login.login();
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
      await booking.approveAndSubmit();
      await booking.bookingConfirmationScreen();
    });
  });
}

module.exports = runTests;