import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const LoginPage=require("../../pages/login-page-tags")
const QuotePage=require("../../pages/quote-form")
const RateCard=require("../../pages/rate-cards")
const BookingPage=require("../../pages/booking-form-steps")
const ResiLift=require("../../pages/booking-resilift")
const Broker=require("../../pages/booking-broker-information")
const CustomQuote=require("../../pages/custom-quote-form")
const CompletePricing=require("../../pages/complete-pricing")
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/testdata/LithiumCommodity.json')))
const testDataBooking = JSON.parse(JSON.stringify(require('../../utilities/testdata/Booking-form.json')))


test.describe('Non Confirming Reason', function() {

    for (const data of testDataQuote)
    {
        test.describe(`Testing the flow ${data.case}` , function()
        {
            test(`Lithium Commodity ${data.productType}`, async ({context}) =>
                {
                    const page = await context.newPage();
                    // const dataLoader = new DataLoader('NAAF.json');
                    // const testData = dataLoader.getData();
                    const login=new LoginPage(page,'Lasso')
                    const quote=new QuotePage(page,data)
                    const rateCard=new RateCard(page,data)
                    const booking=new BookingPage(page,data)
                    const resilift=new ResiLift(page,data)
                    const broker=new Broker(page,data)
                    const customQuote=new CustomQuote(page,data)
                    const completePricing=new CompletePricing(page,data)
                    var usertype = "lasso";
                    // login as lasso user
                     await login.login();
                    await quote.createCustomQuote();
                    if(data.mode=="lcl"){
                    await rateCard.selectCustomQuoteDummyRateCard();
                   }
                    await customQuote.validateNonConformalReasons();
                    // await customQuote.fillCustomQuoteForm();
                });
            });
    }

});



