import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://scsappsqa.ups.com/forwardinghub/us/en/quotes/ngflow');
    await page.getByRole('link', { name: 'Login' }).click();
    await page.getByLabel('Email or Username').click({
      button: 'right'
    });
    await page.getByLabel('Email or Username').click();
    await page.getByLabel('Email or Username').fill('amritajha');
    await page.getByRole('button', { name: 'Continue ' }).click();
    await page.getByLabel('Password', { exact: true }).click();
    await page.getByLabel('Password', { exact: true }).fill('Helloamrita@123');
    await page.getByRole('button', { name: 'Log In ' }).click();
    await page.goto('https://scsappsqa.ups.com/forwardinghub/us/en/quotes/ngflow?params=%7B%22loginSessionInitiated%22:true%7D');
  await page.getByLabel('My Profile').click();
  await page.getByLabel('My Authorized Users').locator('a').click();
  await page.locator('.upsscs-icon-useraccepted').first().click();
  await expect(page.getByRole('button', { name: 'Remove authorized user' })).toBeVisible();
  await page.getByRole('button', { name: 'Remove authorized user' }).click();
  await expect(page.getByRole('button', { name: 'Yes, remove user' })).toBeVisible();
  await page.getByRole('button', { name: 'Yes, remove user' }).click();
  await expect(page.getByText('Authorized access to ‘')).toBeVisible();
});