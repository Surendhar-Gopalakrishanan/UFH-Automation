import { test, expect } from '@playwright/test';


const DelegatorDashboardPage = require("../../pages/delegator-dashboard.js")
const DelegateDashboardPage = require("../../pages/delegate-dashboard.js")
const LoginPage = require("../../pages/login-page-tags.js")
const combo = { addressBook: true, account: false, masked: false, rates: false }



test(`Verify that request pickup is disabled for account false persmission delegate - AddressBook: ${combo.addressBook}, Account: ${combo.account},Masked:${combo.masked}, Rates: ${combo.rates}`, { tag: ['@dcregression'] }, async ({ page }) => {

      
    const delegator = new DelegatorDashboardPage(page,  expect);
  const delegate = new DelegateDashboardPage(page, expect, combo);
  const loginAsDelegator = new LoginPage(page, "Delegator");
  await loginAsDelegator.login();
  await delegator.inviteDelegate(combo);
  await loginAsDelegator.lassoLogout();
  const loginAsDelegate = new LoginPage(page, "Delegate");
  await loginAsDelegate.login();
  await delegate.acceptInvite();
  await delegate.switchToDelegatorProfile()
  await delegate.validateRequestPickupCTA();
  await loginAsDelegate.lassoLogout();
  await loginAsDelegator.login();
  await delegator.revokeDelegate();
  await loginAsDelegator.lassoLogout();


});




