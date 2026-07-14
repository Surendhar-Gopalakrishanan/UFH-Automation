import { test, expect } from '@playwright/test';
import QuotePage from '../../pages/quote-form.js';
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/testdata/IAF-delegate.json')));
const DelegateDashboardPage = require("../../pages/delegate-dashboard.js")
const DelegatorDashboardPage = require("../../pages/delegator-dashboard.js")
const LoginPage = require("../../pages/login-page-tags.js")
const permissionCombos=require("../delegate-control/permissions.js")


for (const combo of permissionCombos) {
  test(`Delegate UI - AddressBook: ${combo.addressBook}, Account: ${combo.account},Masked:${combo.masked}, Rates: ${combo.rates}`,{tag:['@dcregression']}, async ({ page }) => {
    
const quote = new QuotePage(page, testDataQuote);
     
    const delegator = new DelegatorDashboardPage(page,  expect);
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
    await loginAsDelegate.lassoLogout();
    await loginAsDelegator.login();

    await delegator.revokeDelegate();

    await loginAsDelegator.lassoLogout();

    //await delegate.switchToDelegatorProfile();

    //const quotePage = new QuoteCreationPage(page);
   //await quotePage.verifyPermissions(combo);

    //const rateCard = new RateCardPage(page);
    //await rateCard.verifyRatesVisibility(combo.rates);
  });
}

  test('@dcsanity upser email validation',async({page})=>
  {

const loginAsDelegator = new LoginPage(page, "Delegator");
    await loginAsDelegator.login();
  
    const delegator = new DelegatorDashboardPage(page, expect);
    await delegator.validateUpserEmailInviteError();



  }
  
  )

