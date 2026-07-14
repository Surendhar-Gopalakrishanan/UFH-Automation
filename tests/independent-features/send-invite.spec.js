import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://scsappsqa.ups.com/forwardinghub/us/en/quotes/ngflow');
  await page.getByRole('link', { name: 'Login' }).click();
  await page.getByLabel('Email or Username').click();
  await page.getByLabel('Email or Username').fill('amritajha');
  await page.getByRole('button', { name: 'Continue ' }).click();
  await page.getByLabel('Password', { exact: true }).click();
  await page.getByLabel('Password', { exact: true }).fill('Helloamrita@123');
  
  await page.getByRole('button', { name: 'Log In ' }).click();
  await page.goto('https://scsappsqa.ups.com/forwardinghub/us/en/quotes/ngflow?params=%7B%22loginSessionInitiated%22:true%7D');
  await page.getByLabel('My Profile').click();
  await page.getByLabel('My Authorized Users').locator('a').click();
  await page.getByLabel('Invite new').click();
  await page.getByLabel('Enter email address').click();
  await page.getByLabel('Enter email address').fill('amritayop2@yopmail.com');
  await page.getByText('Authorized Users Invite An').click();
  await page.locator('p-checkbox div').nth(2).click();
  await page.getByRole('button', { name: 'Send Invite' }).click();
  await expect(page.getByLabel('Revoke')).toBeVisible();
  await expect(page.getByText('Pending', { exact: true })).toBeVisible();
});