import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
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
  await page.getByRole('link', { name: 'Dashboard' }).click();
  await expect(page.getByText('My Saved Quotes')).toBeVisible();
  await expect(page.getByText('My Shipments')).toBeVisible();
  await expect(page.getByText('Profile Setup')).toBeVisible();
  await expect(page.getByText('Setting Up for Success')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Get a New Quote' }).locator('span')).toBeVisible();
  await expect(page.getByText('Track a Shipment')).toBeVisible();
  await expect(page.getByText('My Templates', { exact: true })).toBeVisible();
  await page.getByText('My Templates', { exact: true }).click();
  await expect(page.getByText('Resources')).toBeVisible();
  await page.getByText('News and Market Updates').click();
  await expect(page.getByText('My Documents')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Request a Pickup' }).locator('span')).toBeVisible();
  await expect(page.getByText('Insights In Your Inbox')).toBeVisible();
  await expect(page.getByText('View All Saved Quotes')).toBeVisible();
  await page.getByText('View All Saved Quotes').click();
  await expect(page.getByText('All Saved Quotes')).toBeVisible();
  await page.getByRole('tab', { name: 'Overview' }).click();
  await expect(page.getByText('View All Shipments')).toBeVisible();
  await page.getByText('View All Shipments').click();
  await expect(page.getByText('All Shipments')).toBeVisible();
  await page.getByRole('tab', { name: 'Overview' }).click();
  await expect(page.getByLabel('Overview').getByLabel('My Profile')).toBeVisible();
  await expect(page.getByLabel('Overview').getByLabel('My Profile')).toBeVisible();
  await page.getByLabel('Overview').getByLabel('My Profile').click();
  await expect(page.getByRole('heading', { name: 'Personal Information' })).toBeVisible();
  await page.getByRole('link', { name: 'Dashboard' }).click();
  await page.getByLabel('fromCountry').click();
  await page.getByLabel('fromCountry').fill('india');
  await page.getByText('India').click();
  await page.getByLabel('toCountry').click();
  await page.getByLabel('toCountry').fill('united');
  await page.getByText('United States Of America').click();
  await page.getByLabel('Get a New Quote').click();
  await expect(page.getByText('All Modes')).toBeVisible();
  await expect(page.locator('#fromCountry')).toBeVisible();
  await expect(page.locator('#toCountry')).toBeVisible();
  await page.getByRole('link', { name: 'Dashboard' }).click();
  let scrollCount = 0;

const maxScrolls = 10; // Adjust as needed

while (scrollCount < maxScrolls) {

    await page.mouse.wheel(0, 1000);

    scrollCount++;}
  await expect(page.getByText('Manage My Templates')).toBeVisible();
  await page.getByText('Manage My Templates').click();
  await expect(page.getByRole('tab', { name: 'Quote & Book Templates' })).toBeVisible();
  await page.getByRole('link', { name: 'Dashboard' }).click();
  

while (scrollCount < maxScrolls) {

    await page.mouse.wheel(0, 1000);

    scrollCount++;}
  
  await page.getByRole('tab', { name: 'Activity Feed' }).click();
  await page.getByText('My Dashboard Welcome back,').click({
    button: 'right'
  });
  await page.getByRole('tab', { name: 'Overview' }).click();
  await page.getByLabel('Overview').click();
  await page.getByRole('link', { name: 'Dashboard' }).click();
  while (scrollCount < maxScrolls) {

    await page.mouse.wheel(0, 1000);

    scrollCount++;}
  await expect(page.getByLabel('Request a Pickup')).toBeVisible();
  await page.getByLabel('Request a Pickup').click();
  await expect(page.getByRole('heading', { name: 'Request a Pickup' })).toBeVisible();
});