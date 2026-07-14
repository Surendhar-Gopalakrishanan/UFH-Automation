import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const LoginPage=require("../../pages/login-page-tags")

const DirectBooking=require("../../pages/direct-booking")
const testDataDirectBooking = JSON.parse(JSON.stringify(require('../../utilities/testdata/Direct-booking.json')))

test.describe('Direct Booking  Flow', function() {

    for (const data of testDataDirectBooking)
    {
    
        test.describe(`Testing the flow of Direct booking ` , function()
        {
            test(`@dcsanity Direct Booking ${data.type}`, async ({page}) =>
                {
                    const login=new LoginPage(page,"Pricing")
                    const directbooking=new DirectBooking(page,data, expect)
                    await login.login();
                    await directbooking.requestPickup();
                   
                

                });
            });
    }

});



