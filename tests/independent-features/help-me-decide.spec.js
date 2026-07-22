import { test, expect } from '@playwright/test';

test('help me decide', async ({ page }) => {
  await page.goto('https://scsappsuat.ups.com/');
  await page.goto('https://scsappsuat.ups.com/forwardinghub/us/en/');
  await page.goto('https://scsappsuat.ups.com/forwardinghub/us/en/quotes/ngflow');
  //await page.getByRole('link', { name: 'Login' }).click();
  //await page.getByLabel('Email or Username').click();
  //await page.getByLabel('Email or Username').fill('amritajha');
  //await page.getByRole('button', { name: 'Continue ' }).click();
  //await page.getByLabel('Password', { exact: true }).click();
  //await page.getByLabel('Password', { exact: true }).fill('Helloamrita@123');
  //await page.getByRole('button', { name: 'Log In ' }).click();
  await page.waitForTimeout(3000)
  await page.getByLabel('My Profile').click();
  await page.getByLabel('My Preferences').locator('a').click();
  await page.getByRole('button', { name: 'Payment & Currency' }).click();
  await page.getByText('Help Me Decide').click();
  await expect(page.getByRole('heading', { name: 'INCOTERMS Help' })).toBeVisible();
  await expect(page.getByText('Who is paying carriage?')).toBeVisible();
  await expect(page.getByText('Seller of goods , undefined')).toBeVisible();
  await expect(page.getByText('Buyer of goods , undefined')).toBeVisible();
  await page.locator('label').filter({ hasText: 'Seller of goods , undefined' }).locator('p-radiobutton div').nth(2).click();
  await expect(page.getByText('2. When does the risk')).toBeVisible();
  await page.getByLabel('', { exact: true }).fill('199');
  //await page.pause()
  await expect(page.getByText('Is the seller paying for insurance?')).toBeVisible();
  //await page.pause()
  //await page.locator('#IncotermSelectionLabelThree').click();
  await page.locator('//*[@automationdata_id="incotermsQuestionThree"]').click()

  await page.locator('//*[@role="option"]').nth(0).click();
  await expect(page.getByText('We recommend:')).toBeVisible();
  await expect(page.getByText('Risk transfers from Seller to')).toBeVisible();
  await expect(page.getByText('CIP – Carriage & Insurance')).toBeVisible();
  await page.getByRole('button', { name: 'Select & Close' }).click();
  
});