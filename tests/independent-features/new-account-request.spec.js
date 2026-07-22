import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/login-page-tags';
import NewAccountRequest from '../../pages/new-account-request';

const testData = JSON.parse(JSON.stringify(require('../../utilities/test-data/test.json')));

// This function will be called for each user in the runner
async function runTests(user) {
  testData.forEach((data) => {
    test(`New Account Request for ${user.username} - ${data?.case || ''}`, async ({ page }) => {
      const login = new LoginPage(page, user.userType);
      const newAccount = new NewAccountRequest(page, data);

      await login.login();
      await newAccount.navigateToAccountRequest();
      await newAccount.fillAndSubmitRequest();

      await expect(page.getByRole('heading', { name: 'Account Requested!' })).toBeVisible();
      await expect(page.getByText('Thanks for completing the Get')).toBeVisible();
      await page.getByRole('link', { name: 'Okay' }).click();
    });
  });
}

module.exports = runTests;