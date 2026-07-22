
import { test, expect } from '@playwright/test';
const LoginPage=require("../../pages/login-page-tags")
test('account linking', async ({ page }) => {
  await test.setTimeout(90000000);
  const login = new LoginPage(page, "Pricing");
 
  await login.login();
  await page.getByLabel('primary').getByLabel('My Profile').click();
  //await page.getByLabel('primary').getByLabel('My Profile').click();
 
  await page.getByLabel('primary').getByLabel('My Profile').nth(1).click();
  //await page.getByLabel('My Profile').nth(0).click();
  //await page.getByLabel('My Profile Page').locator('a').click();
  await page.getByRole('button', { name: 'Manage' }).first().click();
  await page.getByLabel('Link an Account').click();
  await page.getByRole('button', { name: 'Get an Account ' }).click();
  await page.getByLabel('Enter 9-Digit Account Number').click();
  await page.getByLabel('Enter 9-Digit Account Number').fill('711557157');
  await page.waitForTimeout(20000);
  await page.getByRole('button', { name: ' Search ' }).nth(1).click();
 await page.waitForTimeout(20000);
 //if(!(await page.locator('//*[@class="heading upsgff-custom-account-heading"]').toBeVisible()))
 //if(expect(await page.locator('//*[@class="heading upsgff-custom-account-heading"]').count()).toEqual(0))
  if((await page.$('//*[@class="heading upsgff-custom-account-heading"]'))== null)
  {
    console.log("account is already linked");
    await page.getByLabel('primary').getByLabel('My Profile').click();
  await page.getByLabel('primary').getByLabel('My Profile').nth(0).click();
  await page.getByLabel('My Profile').nth(0).click();
  await page.getByLabel('My Profile Page').locator('a').nth(0).click();
  await page.getByRole('button', { name: 'Manage' }).first().click();
  await page.locator("//*[@id='ActivityTypeAddrBook']").click();
  await page.locator("//*[@id='ActivityTypeAddrBook']").fill('711557157');
  await page.getByText('VITAMIN WORLD CO W2G 88 FOX LAIR BLVD').click();
  await page.locator('//*[@aria-label="Account Number 711557157"]').click();
  await page.locator("//*[contains(text(),'Remove Account')]").click();
  //await page.locator('//p-dynamicdialog/div/div', async overlay => {
    // Do something with the overlay
    
    //await dynamicDialog.click('//*[contains(text(),"Remove")]');
    await page.waitForSelector('//p-dynamicdialog/div/div', { state: 'attached' });
 
    // Interact with the dialog (e.g., clicking the dialog button)
    const dynamicDialog = page.locator('//p-dynamicdialog/div/div');
    
  
    
  
 await page.locator("//*[contains(text(),'Remove')]").nth(2).click();
  /*await page.locator("//*[@id='ActivityTypeAddrBook']").click();
  await page.locator("//*[@id='ActivityTypeAddrBook']").fill('711557157');
  await page.pause();
  await page.locator("//*[contains(text(),'No Result Found')]").click();
  console.log("Confirmed that account is removed");*/
  await page.getByLabel('primary').getByLabel('My Profile').click();
  await page.getByLabel('primary').getByLabel('My Profile').nth(0).click();
  await page.getByLabel('My Profile').nth(0).click();
  await page.getByLabel('My Profile Page').locator('a').nth(0).click();
  await page.getByRole('button', { name: 'Manage' }).first().click();
  await page.getByLabel('Link an Account').click();
  await page.getByRole('button', { name: 'Get an Account ' }).click();
  await page.getByLabel('Enter 9-Digit Account Number').click();
  await page.getByLabel('Enter 9-Digit Account Number').fill('711557157');
  await page.getByRole('button', { name: 'Search' }).nth(1).click();
 await page.waitForTimeout(20000);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByText('Fox Lair Blvd').click();
  //await page.getByRole('button', { name: ' Close' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByText('Fisherville').click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('ups-gff-link-account-result')).toContainText('Success! Your accounts are now linked.');
  await page.getByRole('link', { name: 'Dashboard' }).click();
  await page.getByRole('link', { name: 'Quote' }).click();
  await page.getByRole('link', { name: 'Quote' }).click();
  await page.getByText('Use a Linked Account').first().click();
  await page.getByLabel('Bill to Account').click();
  await page.getByLabel('Bill to Account').fill('711557157');
  await expect(page.getByLabel('711557157 - VITAMIN WORLD CO').locator('div').nth(1)).toContainText('711557157 - VITAMIN WORLD CO W2G 88 FOX LAIR BLVD , FISHERVILLE , KY 40023');
  } else{
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByText('Fox Lair Blvd').click();
  await page.getByRole('button', { name: ' Close' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByText('Fisherville').click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('ups-gff-link-account-result')).toContainText('Success! Your accounts are now linked.');
  await page.getByRole('link', { name: 'Dashboard' }).click();
  await page.getByRole('link', { name: 'Quote' }).click();
  await page.getByRole('link', { name: 'Quote' }).click();
  await page.getByText('Use a Linked Account').first().click();
  await page.getByLabel('Bill to Account').click();
  await page.getByLabel('Bill to Account').fill('711557157');
  await page.waitForTimeout(2000);
  await expect(page.getByLabel('711557157 - VITAMIN WORLD CO').locator('div').nth(1)).toContainText('711557157 - VITAMIN WORLD CO W2G 88 FOX LAIR BLVD , FISHERVILLE , KY 40023');
  }
 

  
});
