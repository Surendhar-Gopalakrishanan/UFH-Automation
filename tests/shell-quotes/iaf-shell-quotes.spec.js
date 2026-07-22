import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const LoginPage = require("../../pages/login-page-tags")
const QuotePage = require("../../pages/quote-form")
const Shellquotes = require("../../pages/shell-quotes")
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/shell-quotes.json')))



test.describe('Shell quotes verification', function () {

    for (const data of testDataQuote) {

        test.describe(`Testing the flow ${data.case}`, function () {
            test(`Shell quotes custom rate label for  ${data.movementType} ${data.shellQuoteFlow}`, async ({ page }) => {

                const login = new LoginPage(page)
                const quote = new QuotePage(page, data)
                const shellquotes = new Shellquotes(page, expect, data)
                await login.loginAsPricing();
                await quote.createQuote();
                await shellquotes.verifyShellQuotes();
                await login.upsersLogout()
                await page.close()



            });
        });
    }
});




