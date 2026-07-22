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
const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/custom-quote.json')))
//const testDataBooking = JSON.parse(JSON.stringify(require('../../utilities/test-data/Booking-form.json')))


test.describe('Custom Quote Cases', function() {

    for (const data of testDataQuote)
    {
    
        test.describe(`Testing the custom quote flow ${data.case}` , function()
        {
            test(`Custom Quotes ${data.nonConfHeader}`, async ({page}) =>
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
                    await quote.createCustomQuote();
                    await rateCard.selectCustomQuoteDummyRateCard()
                    await customQuote.validateNonConformalReasons()
                    await customQuote.fillCustomQuoteForm()
                    // await login.lassoLogout()
                    //await login.loginAsPricing()
                    // await completePricing.completePricing()


                   // await login.upsersLogout()
                    // await rateCard.selectBrokerage();
                    // await rateCard.selectInsurance();
                    // await rateCard.verifyCurrencyConversion();
                    // await rateCard.selectRateCard();
                    // await resilift.selectPickupResidential()
                    // await resilift.selectPickupLoadingdock()
                    // await booking.shipperInformation(broker)
                    // await resilift.selectDeliveryResidential()
                    // await resilift.selectDeliveryLoadingdock()
                    // await booking.consigneeInformation(broker)
                    // await booking.approveAndSubmit()
                    // await booking.bookingConfirmationScreen()

                });
            });
    }

});





