import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const LoginPage=require("../../pages/login-page-tags")
const QuotePage=require("../../pages/quote-form")
const Multilane=require("../../pages/multi-lane")
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/lcl-multilane.json')))
// This function will be called for each user in the runner
//async function runTests(user) {

test.describe(`LCL multilane filters testing for`, function(){
    //const userType = user.userType;  // Set the userType for the current user
   // console.log("Running tests for user:", user.username, "with userType:", user.userType);
    // Loop through all cases in testDataQuote
    testDataQuote.forEach((data) => {
      //test(`LCL multilane quote ${data.movementType} ${data.case} for ${user.username}`, async ({ page }) => {
        //console.log("Running test case:", data.case, "for user:", user.username);
        test(`LCL multilane quote ${data.movementType} ${data.case}`, async ({ context }) => {
          //console.log("Running test case:", data.case, "for user:", user.username);
          await context.clearCookies();
      const page = await context.newPage();
        const login = new LoginPage(page,"Sales");
        const quote = new QuotePage(page, data);
        const multilane = new Multilane(page, expect,data);
        await login.login();
        await quote.createMultilaneQuote();
        await multilane.validateMultilaneRateCardFilter();
        await multilane.validateMultilaneRatecardList();
       await page.close();
        
      });
    }
  );
   test.afterEach(async ({ page }) => {
//await page.close();
    // Clear cookies after each test to ensure a clean state
    await page.context().clearCookies();
  });
})

  
  // Export the function so it can be used in the runner
  //module.exports = runTests;
  