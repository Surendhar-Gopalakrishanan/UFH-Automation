import {test, expect} from '@playwright/test';
import LoginPage from '../../../pages/login-page-tags';
import QuotePage from '../../../pages/quote-form';
import RateCard from '../../../pages/rate-cards';

const testDataInternational = [
  {
    "mode": "fcl",
    "case": "international_china_usa",
    "fromCountry": "china mainland",
    "fromCity": "SHANGHAI, 200000",
    "toCountry": "united states of america",
    "toCity": "ATLANTA, GA 30010",
    "productType": "FCL",
    "movementType": "DTD",
    "commodityDesc": "Electronics",
    "cargoValue": "5000",
    "quantity": "1",
    "containerSize": "20"
  }
];

const testDataDomestic = [
  {
    "mode": "fcl",  
    "case": "domestic_usa",
    "fromCountry": "united states of america",
    "fromCity": "NEW YORK, NY 10001",
    "toCountry": "united states of america", 
    "toCity": "LOS ANGELES, CA 90001",
    "productType": "FCL",
    "movementType": "DTD",
    "commodityDesc": "Electronics",
    "cargoValue": "5000",
    "quantity": "1",
    "containerSize": "20"
  }
];

test.describe('Landed Cost Button Visibility Rules', () => {
  
  test('should show landed cost button for international shipments (China to USA)', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const quote = new QuotePage(page, testDataInternational[0]);
    const rateCard = new RateCard(page, testDataInternational[0]);
    
    // Create international quote
    await quote.createQuote();
    
    // Verify landed cost button is visible and enabled
    const landedCostButton = page.locator('//*[@automationdata_id="cta-calculate-landed-cost-id"]');
    await expect(landedCostButton).toBeVisible();
    await expect(landedCostButton).toBeEnabled();
    
    // Verify button text
    await expect(landedCostButton).toHaveText(/Calculate Landed Cost/);
  });

  test('should hide landed cost button for domestic USA shipments', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const quote = new QuotePage(page, testDataDomestic[0]);
    const rateCard = new RateCard(page, testDataDomestic[0]);
    
    // Create domestic USA quote
    await quote.createQuote();
    
    // Verify landed cost button is not visible for domestic shipments
    const landedCostButton = page.locator('//*[@automationdata_id="cta-calculate-landed-cost-id"]');
    await expect(landedCostButton).not.toBeVisible();
  });

  test('should show landed cost button for US to Canada cross-border', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const crossBorderData = {
      ...testDataInternational[0],
      "case": "us_to_canada",
      "fromCountry": "united states of america",
      "fromCity": "NEW YORK, NY 10001", 
      "toCountry": "canada",
      "toCity": "TORONTO, ON M5V 3L9"
    };
    
    const quote = new QuotePage(page, crossBorderData);
    const rateCard = new RateCard(page, crossBorderData);
    
    // Create US to Canada quote
    await quote.createQuote();
    
    // Verify landed cost button is visible for cross-border
    const landedCostButton = page.locator('//*[@automationdata_id="cta-calculate-landed-cost-id"]');
    await expect(landedCostButton).toBeVisible();
    await expect(landedCostButton).toBeEnabled();
  });

  test('should show landed cost button for Canada to US cross-border', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const crossBorderData = {
      ...testDataInternational[0],
      "case": "canada_to_us",
      "fromCountry": "canada",
      "fromCity": "TORONTO, ON M5V 3L9",
      "toCountry": "united states of america", 
      "toCity": "NEW YORK, NY 10001"
    };
    
    const quote = new QuotePage(page, crossBorderData);
    const rateCard = new RateCard(page, crossBorderData);
    
    // Create Canada to US quote
    await quote.createQuote();
    
    // Verify landed cost button is visible for cross-border
    const landedCostButton = page.locator('//*[@automationdata_id="cta-calculate-landed-cost-id"]');
    await expect(landedCostButton).toBeVisible(); 
    await expect(landedCostButton).toBeEnabled();
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });
});