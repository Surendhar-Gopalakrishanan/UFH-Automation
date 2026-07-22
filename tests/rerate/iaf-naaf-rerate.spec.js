import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const LoginPage=require("../../pages/login-page-tags")
const QuotePage=require("../../pages/quote-form")
const RateCard=require("../../pages/rate-cards")
const BookingPage=require("../../pages/booking-form-steps")
const ResiLift=require("../../pages/booking-resilift")
const Broker=require("../../pages/booking-broker-information")
const CustomQuote=require("../../pages/custom-quote-form")
const CompletePricing=require("../../pages/rerate-complete-pricing")
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/custom-quote.json')))
const testDataBooking = JSON.parse(JSON.stringify(require('../../utilities/test-data/booking-form.json')))
const NAAFData = JSON.parse(JSON.stringify(require('../../utilities/test-data/rerate-naaf-form.json')))

test.describe('End to End Booking', function() {

    for (const data of testDataQuote)
    {
    
        test.describe(`Testing the flow ${data.case}` , function()
        {
            test(`Custom Quote ${data.movementType} for ${data.nonConfHeader}`, async ({page}) =>
                {
                    

                    // const dataLoader = new DataLoader('NAAF.json');
                    // const testData = dataLoader.getData();

            
                    const login=new LoginPage(page,'Sales')
                    const quote=new QuotePage(page,data)
                    const Reratequote=new QuotePage(page,NAAFData)
                    const rateCard=new RateCard(page,data)
                    const booking=new BookingPage(page,NAAFData)
                    const resilift=new ResiLift(page,data)
                    const broker=new Broker(page,data)
                    const customQuote=new CustomQuote(page,data)
                    const completePricing=new CompletePricing(page,data)
                    
                    
                    await login.login();
                    await quote.createCustomQuote();
                    await quote.requestCustomQuote();
                    await customQuote.fillCustomQuoteForm()

                   await login.upsersLogout()
                   await page.pause();
                   
                   await login.login('Pricing');
                   //await login.loginAsPricing()
                    await completePricing.editPricing()
                    await Reratequote.createRerateQuote();
                    await rateCard.selectReRateCard();
                    await completePricing.completeReRatePricing();
                    await login.upsersLogout()
                    await page.pause();
                    await login.login();
                    await booking.searchAndBookQuoteOnActivityFeed();
                    await resilift.selectPickupResidential()
                    await resilift.selectPickupLoadingdock()
                     await booking.shipperInformation()
                     await resilift.selectDeliveryResidential()
                     await resilift.selectDeliveryLoadingdock()
                     await booking.consigneeInformation()
                     await booking.approveAndSubmit()
                     await booking.bookingConfirmationScreen()
                     await page.close()

                });
            });
    }

});



