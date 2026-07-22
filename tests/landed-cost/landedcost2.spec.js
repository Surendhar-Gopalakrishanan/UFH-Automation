import {test,expect} from '@playwright/test';

import LoginPage from '../../pages/login-page-tags';
import QuotePage from '../../pages/quote-form';
import LandedCost from './landedcostpage';

const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/test-data/fcl-multilane.json')));

test(`Extract landed cost modal locators`, async ({ context }) => {
  await context.clearCookies();
  const page = await context.newPage();

  const login = new LoginPage(page,'Sales');
  await login.login();
  
  const data = testDataQuote[0];
  const quote = new QuotePage(page, data);
  const landedCost = new LandedCost(page, expect, data);

  await quote.createQuote();
  await landedCost.calculateLandedCost();
  
  // Extract all cost breakdown locators
  await landedCost.extractAllCostLocators();
  
  // Compare API response with UI values
  await landedCost.compareApiWithUiValues();
});

test.afterEach(async ({ page }) => {
  await page.context().clearCookies();
});