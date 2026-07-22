import {test,expect} from '@playwright/test';

import LoginPage from '../../pages/login-page-tags';
import QuotePage from '../../pages/quote-form';
import RateCard from '../../pages/rate-cards';
import BookingPage from '../../pages/booking-form-steps';
import ResiLift from '../../pages/booking-resilift';
import Broker from '../../pages/booking-broker-information';
import QuoteDetails from '../../pages/quote-details';
import LandedCost from './landedcostpage';

const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/fcl-multilane.json')));
//const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/test-data/iaf.json')));
//let userType = null;  // Will store the current userType

// This function will be called for each user in the runner

  //const userType = user.userType;  // Set the userType for the current user


  // Loop through all cases in testDataQuote
  
    test(`verify landed cost calculation for single commodity `, async ({ context }) => {
     // console.log("Running test case:", data.case, "for user:", user.username);
await context.clearCookies();
      const page = await context.newPage();
      //console.log(`Navigating to: ${page.url()}`);

      // Initialize pages with the userType
      const login = new LoginPage(page,'Sales');
        await login.login();
        for (const data of testDataQuote) {
          console.log(`Running test case to verify download and save functionality of landed cost for : ${data.case}`);
      const quote = new QuotePage(page, data);
      const rateCard = new RateCard(page, data);
      const quoteDetails = new QuoteDetails(page, data);
      const landedCost=new LandedCost(page,expect,data);

      // Perform the login and booking steps
    
      // Uncomment and complete other steps as needed
      await quote.createQuote();
      //await rateCard.selectBrokerage();
      //await rateCard.selectInsurance();
      await landedCost.calculateLandedCost();
    
      const locator=await page.locator('//*[@automationdata_id="cta-edit-id"]');
      await locator.scrollIntoViewIfNeeded();
      await locator.click();
      
        } 
      }
    );
    

     test.afterEach(async ({ page }) => {
//await page.close();
    // Clear cookies after each test to ensure a clean state
    await page.context().clearCookies();
   
     })