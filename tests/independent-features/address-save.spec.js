
import { test, expect } from '@playwright/test';

test('address save', async ({ page }) => {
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
  await page.getByLabel('My Profile').click();
  await page.getByLabel('My Profile Page').locator('a').click();
  await page.getByRole('button', { name: 'Manage' }).first().click();
  await page.getByRole('tab', { name: 'Addresses' }).click();
  await page.locator('button').filter({ hasText: 'New Address' }).click();
  await page.getByLabel('Company Name').click();
  await page.getByLabel('Company Name').fill('test');
  await page.getByLabel('manualCountryTName').click();
  await page.getByLabel('manualCountryTName').fill('india');
  await page.getByText('India').click();
  await page.getByLabel('Street Address').click();
  await page.getByLabel('Street Address').fill('street');
  await page.getByLabel('manualCityStateZip').click();
  await page.getByLabel('manualCityStateZip').fill(' mumbai');
  await page.getByText('MUMBAI, MH, 380021').click();
  await page.getByLabel('Save to My Addresses').click();
  await expect(page.getByText('Address Saved Successfully')).toBeVisible();
});