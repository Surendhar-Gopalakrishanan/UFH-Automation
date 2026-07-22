import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const LoginPage = require("../../pages/login-page-tags")
const QuotePage = require("../../pages/quote-form")
const Multilane = require("../../pages/multi-lane")
const BookingPage = require("../../pages/booking-form-steps")
const ResiLift = require("../../pages/booking-resilift")
const Broker = require("../../pages/booking-broker-information")
//const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/testdata/LCL.json')))
//const testDataQuote = JSON.parse(JSON.stringify(require('gff-ufh-qa/../../utilities/testdata/FCL-multilane.json')))
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/fcl-multilane.json')))
const testDataBooking = JSON.parse(JSON.stringify(require('../../utilities/test-data/booking-form.json')))

// This function will be called for each user in the runner
//async function runTests(user) {
test.describe(`Testing the flow ${testDataQuote.case}`,function()
{


  //const userType = user.userType;  // Set the userType for the current user
 // console.log("Running tests for user:", user.username, "with userType:", user.userType);

  // Loop through all cases in testDataQuote
  testDataQuote.forEach((data) => {
   // test(`FCL multilane quote ${data.movementType} ${data.case} for ${user.username}`, async ({ page }) => {
    test(`FCL multilane quote ${data.movementType} ${data.case} `, async ({ context }) => {
      
      await context.clearCookies();
      const page = await context.newPage();
     // console.log("Running test case:", data.case, "for user:", user.username);
      console.log("Running test case:", data.case);
      const login = new LoginPage(page,"Sales");
      const quote = new QuotePage(page, data);
      const multilane = new Multilane(page, expect,data);
      // Perform the login and booking steps
      await login.login();
      // Uncomment and complete other steps as needed
      await quote.createMultilaneQuote();
      await multilane.validateMultilaneRateCardFilter();
      await page.close();
      

    });
  });
  test.afterEach(async ({ page }) => {
//await page.close();
    // Clear cookies after each test to ensure a clean state
    await page.context().clearCookies();
  });
}
)
// Export the function so it can be used in the runner
//module.exports = runTests;
