import { test, expect } from '@playwright/test';
import QuotePage from '../../pages/quote-form.js';
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/testdata/IAF-delegate.json')));
const DelegateDashboardPage = require("../../pages/delegate-dashboard.js")
const DelegatorDashboardPage = require("../../pages/delegator-dashboard.js")
const LoginPage = require("../../pages/login-page-tags.js")
const permissionCombos = require("./permissions.js")
const dcdata = JSON.parse(JSON.stringify(require('../../utilities/testdata/Delegate-name-email.json')));
test('Verify deny invite and deny toast notification', async ({ page }) => {


  const delegator = new DelegatorDashboardPage(page, expect);

  const delegate = new DelegateDashboardPage(page, expect, permissionCombos.indexOf(0));

  const loginAsDelegator = new LoginPage(page, "Delegator");
  await loginAsDelegator.login();
  //await delegator.switchToAuthorizedUserProfile()
  await delegator.inviteDelegate({ addressBook: true, account: false, rates: true });
  await loginAsDelegator.lassoLogout();
  const loginAsDelegate = new LoginPage(page, "Delegate");
  await loginAsDelegate.login();
  await delegate.denyInvite();
  await loginAsDelegate.lassoLogout();
  await loginAsDelegator.login();

})
//below methods are part of pending test cases
test('Verify deny and resend invite with toast notification', async ({ page }) => {


  const delegator = new DelegatorDashboardPage(page, expect);

  const delegate = new DelegateDashboardPage(page, expect, permissionCombos.indexOf(0));

  const loginAsDelegator = new LoginPage(page, "Delegator");
  await loginAsDelegator.login();

  await delegator.inviteDelegate({ addressBook: true, account: false, rates: true });
  await loginAsDelegator.lassoLogout();
  const loginAsDelegate = new LoginPage(page, "Delegate");
  await loginAsDelegate.login();
  await delegate.denyInvite();
  await loginAsDelegate.lassoLogout();
  await loginAsDelegator.login();
  await delegator.verifyResendInvite();

})
test('Verify accept invite and accept toast notification', async ({ page }) => {


  const delegator = new DelegatorDashboardPage(page, expect);

  const delegate = new DelegateDashboardPage(page, expect, permissionCombos.indexOf(0));

  const loginAsDelegator = new LoginPage(page, "Delegator");
  await loginAsDelegator.login();
  //await delegator.switchToAuthorizedUserProfile()
  await delegator.inviteDelegate({ addressBook: true, account: false, rates: true });
  await loginAsDelegator.lassoLogout();
  const loginAsDelegate = new LoginPage(page, "Delegate");
  await loginAsDelegate.login();
  await delegate.acceptInvite();
  await delegate.validateToastMessages(dcdata.emailOfDelegator, dcdata.nameOfDelegator, "inviteAccepted")
  await loginAsDelegate.lassoLogout();


})
test('Verify accept invite from dashboard and accept toast notification', async ({ page }) => {


  const delegator = new DelegatorDashboardPage(page, expect);

  const delegate = new DelegateDashboardPage(page, expect, permissionCombos.indexOf(0));

  const loginAsDelegator = new LoginPage(page, "Delegator");
  await loginAsDelegator.login();
  await delegator.switchToAuthorizedUserProfile()
  await delegator.inviteDelegate({ addressBook: true, account: false, rates: true });
  await loginAsDelegator.lassoLogout();
  const loginAsDelegate = new LoginPage(page, "Delegate");
  await loginAsDelegate.login();
  await delegate.acceptInviteFromDashboard(nameOfDelegator);
  await delegate.validateToastMessages(dcdata.emailOfDelegator, dcdata.nameOfDelegator, "inviteAccepted")
  await loginAsDelegate.lassoLogout();


})
test('Verify list of viewing as and list of accepted invites count is same', async ({ page }) => {

  const delegator = new DelegatorDashboardPage(page, expect);

  const delegate = new DelegateDashboardPage(page, expect, permissionCombos.indexOf(0));

  const loginAsDelegator = new LoginPage(page, "Delegator");
  await loginAsDelegator.login();
  await delegator.switchToAuthorizedUserProfile()
  await delegator.inviteDelegate({ addressBook: true, account: false, rates: true });
  await loginAsDelegator.lassoLogout();
  const loginAsDelegate = new LoginPage(page, "Delegate");
  await loginAsDelegate.login();
  await delegate.acceptInviteFromDashboard();
  await delegate.validateToastMessages(dcdata.emailOfDelegator, dcdata.nameOfDelegator, "inviteAccepted")
  await delegator.switchToAuthorizedUserProfile()
  await delegate.validateListOfTeamsYouAreOnList()


})
test('Verify list of inactive users header is showing same count  as the number of inactive/past users displayed in the list', async ({ page }) => {

  const delegator = new DelegatorDashboardPage(page, expect);

  const delegate = new DelegateDashboardPage(page, expect, permissionCombos.indexOf(0));

  const loginAsDelegator = new LoginPage(page, "Delegator");
  await loginAsDelegator.login();
  await delegator.switchToAuthorizedUserProfile()

  await delegate.validateInacticePastUsersList()


})
test.only('Verify list of pending/expired users header is showing same count  as the number of pending/expired users displayed in the list', async ({ page }) => {

  const delegator = new DelegatorDashboardPage(page, expect);

  const delegate = new DelegateDashboardPage(page, expect, permissionCombos.indexOf(0));

  const loginAsDelegator = new LoginPage(page, "Delegator");
  await loginAsDelegator.login();
  await delegator.switchToAuthorizedUserProfile()

  await delegate.validatePendingExpiredUsersList()


})



