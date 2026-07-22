import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/login-page-tags';
import QuotePage from '../../pages/quote-form';
import RateCard from '../../pages/rate-cards';
import Cargo from '../../pages/booking-cargo-ready-date';



const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/testdata/cargo-ready-date.json')));


testDataQuote.forEach((data) => {
  test(`Verify cargo ready date displayed on booking step 1 is correct for ${data.productType}  ${data.movementType} ${data.case} for sales user`, async ({ page }) => {
    //console.log("Running test case:", data.case, "for user:sales");

    //console.log(`Navigating to: ${page.url()}`);

    // Initialize pages with the userType
    const login = new LoginPage(page, "Sales");
    const quote = new QuotePage(page, data);
    const rateCard = new RateCard(page, data);

    const cargo = new Cargo(page, expect, data);


    await login.login();

    await quote.createQuote();
    await rateCard.selectRateCard();
    await cargo.verifyCargoReadyDate();

  });
});


// Export the function so it can be used in the runner
//module.exports = runTests;
