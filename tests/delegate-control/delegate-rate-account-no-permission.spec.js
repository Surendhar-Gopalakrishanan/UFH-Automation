import { test, expect } from '@playwright/test';
import QuotePage from '../../pages/quote-form.js';
import RateCard from '../../pages/rate-cards.js';
import BookingPage from '../../pages/booking-form-steps.js';
import ResiLift from '../../pages/booking-resilift.js';
import Broker from '../../pages/booking-broker-information.js';

const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/testdata/iaf-no-rate-delegate.json')));
const DelegateDashboardPage = require("../../pages/delegate-dashboard.js")
const DelegatorDashboardPage = require("../../pages/delegator-dashboard.js")
const LoginPage = require("../../pages/login-page-tags.js")
const combo = { addressBook: true, account: true, masked: true, rates: false }



test(`Delegate UI - AddressBook: ${combo.addressBook}, Account: ${combo.account},Masked:${combo.masked}, Rates: ${combo.rates}`, { tag: ['@dcregression'] }, async ({ page }) => {

  const quote = new QuotePage(page, testDataQuote);
  const rateCard = new RateCard(page, testDataQuote);
  const booking = new BookingPage(page, testDataQuote);
  const resilift = new ResiLift(page, testDataQuote);
  const broker = new Broker(page, testDataQuote);
 
    const delegator = new DelegatorDashboardPage(page, expect);
  const delegate = new DelegateDashboardPage(page, expect, combo);
  const loginAsDelegator = new LoginPage(page, "Delegator");
  await loginAsDelegator.login();
  await delegator.inviteDelegate(combo);
  await loginAsDelegator.lassoLogout();
  const loginAsDelegate = new LoginPage(page, "Delegate");
  await loginAsDelegate.login();

  await delegate.acceptInvite();
  await delegate.validatePermissionsOnQuotePage(combo);
  await quote.createQuote();
  await delegate.validatePermissionsOnRateCardPage(combo);
  await delegate.clickOnQuoteDetailsOnRateCard();
  await delegate.validatePermissionOnQuoteDetails();

  await rateCard.selectInsurance();
  await delegate.clickOnRequestQuote();

  await resilift.selectPickupResidential();
  await resilift.selectPickupLoadingdock();
  await booking.shipperInformation(broker);
  await delegate.clickOnQuodetDetailsOnBookingPage();
  await delegate.validatePermissionOnQuoteDetails();
  await resilift.selectDeliveryResidential();
  await resilift.selectDeliveryLoadingdock();
  //await delegate.validateCompanyNameIsmasked();
  await booking.consigneeInformation(broker);
  await delegate.clickOnQuodetDetailsOnBookingPage();
  await delegate.validateChargesOnChargeSummaryPage();
  await delegate.validatePermissionOnQuoteDetails();
  await booking.approveAndSubmit();
  // await booking.bookingConfirmationScreen();
  await delegate.clickOnQuodetDetailsOnBookingPage();
  await delegate.validatePermissionOnQuoteDetails();

  await loginAsDelegate.lassoLogout();
  await loginAsDelegator.login();

  await delegator.verifylogDownload();

  await delegator.revokeDelegate();

  await loginAsDelegator.lassoLogout();


});




