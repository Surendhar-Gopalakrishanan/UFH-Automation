import { test, expect } from '@playwright/test';

test('new account', async ({ page }) => {
  await page.goto('https://scsappsuat.ups.com/');
  await page.goto('https://scsappsuat.ups.com/forwardinghub/us/en/');
  await page.goto('https://scsappsuat.ups.com/forwardinghub/us/en/quotes/ngflow');
  await page.getByRole('link', { name: 'Login' }).click();
  await page.getByLabel('Email or Username').click();
  await page.getByLabel('Email or Username').fill('amritajha');
  await page.getByRole('button', { name: 'Continue ' }).click();
  await page.getByLabel('Password', { exact: true }).click();
  await page.getByLabel('Password', { exact: true }).fill('Helloamrita@123');
  await page.getByRole('button', { name: 'Log In ' }).click();
 
  await page.getByLabel('primary').getByLabel('My Profile').click();
  await page.getByLabel('My Profile Page').locator('a').click();
  await page.getByRole('button', { name: 'Manage' }).first().click();
  await page.getByLabel('Link an Account').click();
  await page.getByText('You can link your existing account number online.Get Started').click();
  await page.getByText('No', { exact: true }).click();
  await page.getByRole('button', { name: 'Get Started' }).click();
  await page.getByLabel('Company Name').click();
  await page.getByLabel('Company Name').fill('test');
  await page.getByLabel('countryCode').click();
  await page.getByLabel('countryCode').fill('india');
  await page.getByText('India').click();
  await page.getByLabel('Street Address').click();
  await page.getByLabel('Street Address').fill('street');
  await page.getByRole('combobox', { name: 'Enter City, State or Zip Code' }).click();
  await page.getByRole('combobox', { name: 'Enter City, State or Zip Code' }).fill('Mumbai');
  await page.getByText('MUMBAI, MH 365560').click();
  await page.getByLabel('Name of Contact').click();
  await page.getByLabel('Name of Contact').fill('test');
  await page.getByLabel('Phone Number').click();
  await page.getByLabel('Phone Number').fill('1111111111');
  await page.getByLabel('Email').click();
  await page.getByLabel('Email').fill('test@test.com');
  await page.getByText('Country CodePhone NumberEmail').click();
  await page.getByRole('button', { name: ' Close' }).click();
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.waitForTimeout(10000)
  await expect(page.getByRole('heading', { name: 'Account Requested!' })).toBeVisible();
  await expect(page.getByText('Thanks for completing the Get')).toBeVisible();
  await page.getByRole('link', { name: 'Okay' }).click();
});