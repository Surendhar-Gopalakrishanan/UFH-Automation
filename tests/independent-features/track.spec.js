import { test,expect } from '@playwright/test';
import LoginPage from '../../pages/login-page-tags';



// This function will be called for each user in the runner
async function runTests(user) {
  
  console.log("Running tests for user:", user.username, "with userType:", user.userType);

 
      // Initialize pages with the userType
test('track', async ({ page }) => {
  const login = new LoginPage(page, user.userType);
  await login.login();
  await page.getByRole('link', { name: 'Track' }).click();
  await page.getByRole('tab', { name: 'ACTIVE SHIPMENTS' }).waitFor();
  await expect(page.getByRole('tab', { name: 'ACTIVE SHIPMENTS' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'ONLINE BOOKING REQUESTS' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'PAST SHIPMENTS' })).toBeVisible();
  await expect(page.locator('#pn_id_13')).toBeVisible();
  await page.locator('#pn_id_14').click();
  await expect(page.locator('#pn_id_16')).toBeVisible();
  await expect(page.locator('#pn_id_18')).toBeVisible();
  await expect(page.locator('#pn_id_20')).toBeVisible();
  //await expect(page.locator('div').filter({ hasText: /^To navigate, press the arrow keys\.$/ }).nth(1)).toBeVisible();
  //await page.locator('#pn_id_13 div').nth(0).click();
  //await page.locator('#pn_id_14 span').nth(1).click();
  await page.getByLabel('Origin').click();
  await page.getByLabel('Destination').click();
  await page.getByRole('tab', { name: 'ONLINE BOOKING REQUESTS' }).click();
  await expect(page.getByText('Booking Requests UPS Shipment')).toBeVisible();
  await page.getByRole('tab', { name: 'Track a Shipment' }).click();
  await page.getByPlaceholder('Tracking Number').click();
  await page.getByPlaceholder('Tracking Number').fill('2222222222');
  await page.getByLabel('Get Tracking Details').click();
  //await expect(page.getByRole('heading', { name: 'Shipment Not Found' })).toBeVisible();
});}
module.exports= runTests;