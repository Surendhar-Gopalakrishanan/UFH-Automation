import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const LoginPage = require("../../pages/login-page-tags")
const QuotePage = require("../../pages/quote-form")
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/via-multilane.json')))
// This function will be called for each user in the runner
//async function runTests(user) {

//test.describe(`Multilane  for ${user.username} & ${user.userType}`, function() {

    for (const data of testDataQuote)
    {
    
        test.describe(`Testing the flow ${data.case} ${data.productType} ${data.movementType} ${data.case} for Lasso` , function()
        {
  //const userType = user.userType;  // Set the userType for the current user
  //console.log("Running tests for user:", user.username, "with userType:", user.userType);
  // Loop through all cases in testDataQuote
  testDataQuote.forEach((data) => {
    //test(`VIA multilane quote ${data.productType} ${data.movementType} ${data.case} for ${user.username}`, async ({ page }) => {
    test(`VIA multilane quote ${data.productType} ${data.movementType} ${data.case} `, async ({ context }) => {
      //console.log("Running test case:", data.case, "for user:", user.username);
      await context.clearCookies();
      const page = await context.newPage();
      const login = new LoginPage(page,"Sales");
      const quote = new QuotePage(page, data);
      await login.login();
      await quote.createMultilaneQuote();
      await quote.validateViaText();
      await page.close();
    });
   test(`Change Via codes quote ${data.productType} ${data.movementType} ${data.case} `, async ({ context }) => {
     //  test(`Change Via codes quote ${data.productType} ${data.movementType} ${data.case} for ${user.username}`, async ({ page }) => {
      //console.log("Running test case:", data.case, "for user:", user.username);
      await context.clearCookies();
      const page = await context.newPage();
      const login = new LoginPage(page, "Sales");
      const quote = new QuotePage(page, data);
      //const validate= new validation(page);
      await login.login();
      await quote.createMultilaneQuote();
      await quote.changePort();
      await page.close();
    });
  }
  );
   test.afterEach(async ({ page }) => {
//await page.close();
    // Clear cookies after each test to ensure a clean state
    await page.context().clearCookies();
    await page.waitForTimeout(2000);
  });

});}
//}
// Export the function so it can be used in the runner
//module.exports = runTests;
