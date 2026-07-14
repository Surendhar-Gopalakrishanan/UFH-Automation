
import { test, expect } from '@playwright/test';

test('test', {tag:['@dcsanity']},async ({ page }) => {
  await page.goto('https://scsappsqa.ups.com/forwardinghub/us/en/quotes/ngflow');
  await page.getByRole('link', { name: 'Login' }).click();
  await page.getByLabel('Email or Username').click({
    button: 'right'
  });
  await page.getByLabel('Email or Username').click();
  await page.getByLabel('Email or Username').fill('amritayop2');
  await page.getByRole('button', { name: 'Continue ' }).click();
  await page.getByLabel('Password', { exact: true }).click();
  await page.getByLabel('Password', { exact: true }).fill('India@123456');
  await page.getByRole('button', { name: 'Log In ' }).click();
  await page.goto('https://scsappsqa.ups.com/forwardinghub/us/en/quotes/ngflow?params=%7B%22loginSessionInitiated%22:true%7D');
  await page.getByLabel('My Profile').click();
  await page.getByLabel('My Authorized Users').locator('a').click();
  await expect(page.getByRole('heading', { name: 'You have 1 new invites' })).toBeVisible();
  await page.getByLabel('Accept').click();
  await expect(page.locator('div').filter({ hasText: /^Invite Accepted$/ })).toBeVisible();
});