import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const LoginPage=require("../../pages/login-page-tags")
const GuestPage=require("../../pages/guest-user-tabs-load")
const local = JSON.parse(JSON.stringify(require('../../utilities/testdata/locale.json')))
import QuotePage from '../../pages/quote-form';

const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/testdata/Guest-rate.json')))


    
    
        test.describe(`Testing that all tabs are loading for a guest user` , function()
        {
            for(const locale of local)
            {
            test(`Tabs loading for a guest user ${locale.country}`, async ({page}) =>
                {
                    
                    //const login=new LoginPage(page,"GUEST")
                    await page.goto(`https://scsappsuat.ups.com/forwardinghub/${locale.country}/quotes/ngflow`)
                
                    const guestusertab= new GuestPage(page, expect, locale.country)
                   // await login.login();
                  await guestusertab.verifyDefaultLandingView();
                    await guestusertab.clickAndVerifyAlltabs();

                });
            }
            });


test.describe(`Testing guest rate types ` , function()
        {
            for(const testdata of testDataQuote)
            {
         
 test(`verify quote creation for data ${testdata.mode} when guest rate is  ${testdata.guestrate}`,async({page})=>
            {
 await page.goto(`https://scsappsuat.ups.com/forwardinghub/en/us/quotes/ngflow`)
                const quote = new QuotePage(page, testdata);
      const guestusertab= new GuestPage(page, expect, 'us/en')
      // Uncomment and complete other steps as needed
      await quote.createQuote();
        await guestusertab.validateRateType(testdata.guestrate);
                
            });

        }   
        })
       
    