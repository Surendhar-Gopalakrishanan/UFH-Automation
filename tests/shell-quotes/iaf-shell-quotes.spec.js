import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const LoginPage=require("../../pages/login-page-tags")
const QuotePage=require("../../pages/quote-form")
const Shellquotes=require("../../pages/shell-quotes")
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/testdata/Shell-quotes.json')))



test.describe('Shell quotes verification', function() {

    for (const data of testDataQuote)
    {
    
        test.describe(`Testing the flow ${data.case}` , function()
        {
            test(`Shell quotes custom rate label for  ${data.movementType}`, async ({page}) =>
                {
                    

                    // const dataLoader = new DataLoader('NAAF.json');
                    // const testData = dataLoader.getData();

            
                    const login=new LoginPage(page)
                    const quote=new QuotePage(page,data)
                    const shellquotes=new Shellquotes(page,expect,data)
                    //const booking=new BookingPage(page,data)
                    //const resilift=new ResiLift(page,data)
                    //const broker=new Broker(page,data)
                    await login.loginAsPricing();
                     //await login.loginToApplication(
                    await quote.createQuote();
                    await shellquotes.verifyShellQuotes();
                    await login.upsersLogout()
                    await page.close()
                    //await rateCard.selectBrokerage();
                    //await rateCard.selectInsurance();
                    //await rateCard.verifyCurrencyConversion();
                   // await rateCard.selectRateCard();
                    

                });
            });
    }
});




