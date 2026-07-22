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
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/custom-quote-restricted-commodity.json')))
//const testDataBooking = JSON.parse(JSON.stringify(require('../../utilities/testdata/Booking-form.json')))


test.describe('End to End Booking', function() {

    for (const data of testDataQuote)
    {
        test.describe(`Testing the flow ${data.case}` , function()
        {
            test(`Restricted Commodity ${data.productType}`, async ({context}) =>
                {
                    const page = await context.newPage();
                    // const dataLoader = new DataLoader('NAAF.json');
                    // const testData = dataLoader.getData();
                    const login=new LoginPage(page)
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
                    await quote.restrictedCommmodityBasedCreateCustomQuote(usertype,context);
                   if(data.mode=="lcl"){
                    await rateCard.selectCustomDummyRateCard();
                   }
                    await customQuote.ValidateNonCofirmingReasons();
                    await login.lassoLogout();

                     usertype = "upser";
                    //login as pricing user
                    await login.loginAsPricing();
                    await quote.restrictedCommmodityBasedCreateCustomQuote(usertype,context);
                    await rateCard.verifyOnlineRateCards();
                
                    
                });
            });
    }

});



