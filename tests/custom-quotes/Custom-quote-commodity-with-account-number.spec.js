import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const LoginPage=require("../../pages/login-page-tags")
const QuotePage=require("../../pages/quote-form")
const RateCard=require("../../pages/rate-cards")
const QuoteDetails=require("../../pages/quote-details")
const BookingPage=require("../../pages/booking-form-steps")
const ResiLift=require("../../pages/booking-resilift")
const Broker=require("../../pages/booking-broker-information")
const CustomQuote=require("../../pages/custom-quote-form")
const CompletePricing=require("../../pages/complete-pricing")
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/testdata/Custom-quote-CommoditywithAccountNumber.spec.json')))


test.describe('End to End Testing', function() {

    for (const data of testDataQuote)
    {
        test.describe(`Testing the flow ${data.case}` , function()
        {
            test(`Commodity ${data.productType}`, async ({context}) =>
                {
                   const page = await context.newPage();
                    const login=new LoginPage(page,"Sales")
                    const quote=new QuotePage(page,data)
                    const rateCard=new RateCard(page,data)
                    const booking=new BookingPage(page,data)
                    const resilift=new ResiLift(page,data)
                    const broker=new Broker(page,data)
                    const customQuote=new CustomQuote(page,data)
                    const completePricing=new CompletePricing(page,data)
                    var usertype = "Sales";
                    var isValidAccountNumber = data.isValidAccountNumber;
                    const quoteDetails = new QuoteDetails(page, data);
      
                     await login.login();
                     if(isValidAccountNumber == true && data.commodityType=="Prohibited"){
                        await quote.validateCommodityErrorDetails("Prohibited",isValidAccountNumber)
                        await quoteDetails.openDetailsModal();
                        await quoteDetails.validateQuoteDetails();
                        await quoteDetails.closeQuoteModal();
                     }
                    else if(isValidAccountNumber == true && data.commodityType=="Hazardous"){
                        await quote.validateCommodityErrorDetails("Hazardous",isValidAccountNumber)
                        await quoteDetails.openDetailsModal();
                        await quoteDetails.validateQuoteDetails();
                        await quoteDetails.closeQuoteModal();
                     }
                   else if(isValidAccountNumber == false && data.commodityType=="Prohibited") {
                        await quote.validateCommodityErrorDetails("Prohibited",isValidAccountNumber);
                     } 
                   else if( isValidAccountNumber == false && data.commodityType=="Hazardous") {
                        await quote.validateCommodityErrorDetails("Hazardous",isValidAccountNumber);
                        await customQuote.validateNonConformalReasons();
                     }
                    
                });
            });
    }

});



