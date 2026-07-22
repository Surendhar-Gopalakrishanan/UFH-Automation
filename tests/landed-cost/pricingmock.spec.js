  //fill(`${customQuoteId}`)
  import {test,expect} from '@playwright/test';
import fs from 'fs';

import LoginPage from '../../pages/login-page-tags';
import QuotePage from '../../pages/quote-form';
import LandedCost from './landedcostpage';

const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/fcl-multilane.json')));

test(`Extract landed cost modal locators`, async ({ context }) => {
  await context.clearCookies();
  const page = await context.newPage();

  // Mock the API response before any page interactions
  const mockedResponse = JSON.parse(fs.readFileSync('./tests/landed-cost/mocked.json', 'utf-8'));
   const mockedResponse2 = JSON.parse(fs.readFileSync('./tests/landed-cost/mockedresponse2.json', 'utf-8'));
  //await page.route('**/api/quote/GetCustomQuoteFullDetails', async route => {
    //  await route.fulfill({
      //    status: 200,
        //  contentType: 'application/json',
          //body: JSON.stringify(mockedResponse),
        
      //});
     
  //});
  
  
  await page.route('**/api/backoffice/pricing/CustomQuote/air/Details', async route => {
      await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(mockedResponse2),
      });
  });

  const login = new LoginPage(page,'Pricing');
  await login.login();
  
        await page.waitForTimeout(10000);

        await page.getByPlaceholder('Enter Confirmation ID').click();
        await page.getByPlaceholder('Enter Confirmation ID').fill('034252465');
        await page.getByPlaceholder('Enter Confirmation ID').click();
        await page.getByLabel('Search').nth(0).click();
        await page.waitForTimeout(3000)
       // await page.getByRole('button', { name: 'Assign to Self ' }).click();
        await page.waitForTimeout(5000)
        await page.getByRole('button', { name: 'Complete Pricing ' }).click();
        await page.waitForTimeout(15000)
});