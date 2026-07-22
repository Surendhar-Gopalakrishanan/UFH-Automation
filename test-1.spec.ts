import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://scsappsuat.ups.com/forwardinghub/us/en/quotes?tx=17641649357372655');
  await page.getByRole('link', { name: 'Login' }).click();
  await page.getByText('Email or Username *').click();
  await page.getByLabel('Email or Username *').fill('a');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Password *').click();
  await page.getByLabel('Password *').fill('H');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.goto('https://scsappsuat.ups.com/forwardinghub/us/en/quotes?tx=17641649357372655&params=%7B%22loginSessionInitiated%22:true%7D');
});