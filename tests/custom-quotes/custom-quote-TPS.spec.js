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
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/Custom-quote-TPS.json')))


test.describe('Custom Quote Cases', function() {

    for (const data of testDataQuote)
    {
    
        test.describe(`Testing the TPS flow ${data.case}` , function()
        {
            test(`Custom Quotes ${data.case}`, async ({page}) =>
                {
                    

                    // const dataLoader = new DataLoader('NAAF.json');
                    // const testData = dataLoader.getData();

            
                    const login=new LoginPage(page,'Upser')
                    const quote=new QuotePage(page,data)
                    const rateCard=new RateCard(page,data)
                    const booking=new BookingPage(page,data)
                    const resilift=new ResiLift(page,data)
                    const broker=new Broker(page,data)
                    const customQuote=new CustomQuote(page,data)
                    const completePricing=new CompletePricing(page,data)
                    
                    
                    await login.login();
                    await quote.createCustomQuoteforTPS();

                });
            });
    }

});



