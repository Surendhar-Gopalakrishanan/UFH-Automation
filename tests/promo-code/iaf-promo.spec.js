import { test,expect } from '@playwright/test';
const LoginPage = require("../../pages/login-page-tags")
const QuotePage = require("../../pages/quote-form")
const PromoPage= require("../../pages/iaf-promo")
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/testdata/IAF-promo.json')));

  testDataQuote.forEach((data) => {
    //test(`IAF Booking ${data.movementType} ${data.case} for ${user.username}`, async ({ page }) => {
      test(`IAF Booking ${data.movementType} ${data.case}`,async ({ page }) => {
      //console.log("Running test case:", data.case, "for user:", user.username);

      //console.log(`Navigating to: ${page.url()}`);

      // Initialize pages with the userType
      const login = new LoginPage(page,'Lasso');
      const quote = new QuotePage(page, data);
      const promo = new PromoPage(page,data,expect);

      // Perform the login and booking steps
      await login.login();
      // Uncomment and complete other steps as needed
      await quote.createQuote();
      await promo.enterAndApplyPromoCode();
      //  await booking.approveAndSubmit();
      // await booking.bookingConfirmationScreen();
    });
  });

// Export the function so it can be used in the runner

