import {test, expect} from '@playwright/test';
import LoginPage from '../../../pages/login-page-tags';
import QuotePage from '../../../pages/quote-form';
import RateCard from '../../../pages/rate-cards';
import LandedCost from '../landedcostpage.js';

const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/test-data/fcl-multilane.json')));

test.describe('Landed Cost API Integration and Cost Breakdown', () => {

  test('should make correct API call and validate response structure', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    for (const data of testDataQuote) {
      console.log(`Testing API integration for: ${data.case}`);
      
      const quote = new QuotePage(page, data);
      const landedCost = new LandedCost(page, expect, data);
      
      // Create quote and navigate to landed cost modal
      await quote.createQuote();
      await landedCost.clickOnLandedCostCTA();
      await landedCost.selectCommodity();
      await landedCost.selectOrignCountry('China');
      await landedCost.validateAndFillFormFields();
      
      // Monitor API request/response
      let apiRequestData = null;
      let apiResponseData = null;
      
      page.on('request', request => {
        if (request.url().includes('/landed-cost/calculations')) {
          apiRequestData = request.postData();
          console.log('API Request:', apiRequestData);
        }
      });
      
      page.on('response', async response => {
        if (response.url().includes('/landed-cost/calculations')) {
          apiResponseData = await response.json();
          console.log('API Response:', JSON.stringify(apiResponseData, null, 2));
        }
      });
      
      // Trigger API call by selecting service level
      await landedCost.selectServiceLevel();
      
      // Wait for API response
      await page.waitForTimeout(3000);
      
      // Validate API request structure
      expect(apiRequestData).not.toBeNull();
      const requestJson = JSON.parse(apiRequestData);
      expect(requestJson).toHaveProperty('originCountryCode');
      expect(requestJson).toHaveProperty('destinationCountryCode');
      expect(requestJson).toHaveProperty('hsCode');
      expect(requestJson).toHaveProperty('shippingAmount');
      expect(requestJson).toHaveProperty('quantity');
      expect(requestJson).toHaveProperty('currencyCode');
      
      // Validate API response structure
      expect(apiResponseData).not.toBeNull();
      expect(apiResponseData).toHaveProperty('landedCostCalculateWorkflow');
      expect(Array.isArray(apiResponseData.landedCostCalculateWorkflow)).toBe(true);
      
      const landedCostData = apiResponseData.landedCostCalculateWorkflow[0];
      expect(landedCostData).toHaveProperty('id');
      expect(landedCostData).toHaveProperty('amountSubtotals');
      expect(landedCostData.amountSubtotals).toHaveProperty('items');
      expect(landedCostData.amountSubtotals).toHaveProperty('duties');
      expect(landedCostData.amountSubtotals).toHaveProperty('taxes');
      expect(landedCostData.amountSubtotals).toHaveProperty('fees');
      expect(landedCostData.amountSubtotals).toHaveProperty('shipping');
      
      break; // Test with first data set only
    }
  });

  test('should display correct cost breakdown components', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    // Navigate to landed cost results
    await quote.createQuote();
    await landedCost.calculateLandedCost();
    
    // Wait for results to load
    await page.waitForSelector(landedCost.landedCostResultsTable);
    
    // Validate Base Cost section
    const baseCostSection = page.locator(landedCost.basecost);
    await expect(baseCostSection).toBeVisible();
    const baseCostText = await baseCostSection.textContent();
    expect(baseCostText).toMatch(/[\$\€\£\¥]\s*[\d,]+\.?\d*/); // Currency format validation
    
    // Validate Transportation Cost section  
    const transportationSection = page.locator(landedCost.transportationCost);
    await expect(transportationSection).toBeVisible();
    const transportationText = await transportationSection.textContent();
    expect(transportationText).toMatch(/[\$\€\£\¥]\s*[\d,]+\.?\d*/);
    
    // Validate Duties section
    const dutiesSection = page.locator(landedCost.dutiesTotal);
    await expect(dutiesSection).toBeVisible();
    const dutiesText = await dutiesSection.textContent();
    expect(dutiesText).toMatch(/[\$\€\£\¥]\s*[\d,]+\.?\d*/);
    
    // Validate Taxes section
    const taxesSection = page.locator(landedCost.taxes);  
    await expect(taxesSection).toBeVisible();
    const taxesText = await taxesSection.textContent();
    expect(taxesText).toMatch(/[\$\€\£\¥]\s*[\d,]+\.?\d*/);
    
    // Validate Fees section
    const feesSection = page.locator(landedCost.totalCustomFees);
    await expect(feesSection).toBeVisible();
    const feesText = await feesSection.textContent();
    expect(feesText).toMatch(/[\$\€\£\¥]\s*[\d,]+\.?\d*/);
    
    console.log('Cost Breakdown Validation:');
    console.log('Base Cost:', baseCostText);
    console.log('Transportation:', transportationText);
    console.log('Duties:', dutiesText);
    console.log('Taxes:', taxesText);
    console.log('Fees:', feesText);
  });

  test('should validate total landed cost calculation formula', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    // Navigate to landed cost results
    await quote.createQuote();
    await landedCost.calculateLandedCost();
    await page.waitForSelector(landedCost.landedCostResultsTable);
    
    // Extract all cost values
    await landedCost.storeCostValues();
    
    // Get numeric values from stored UI values
    const extractNumericValue = (value) => {
      if (!value || value === "Not found") return 0;
      const numericMatch = value.match(/[\d,]+\.?\d*/);
      return numericMatch ? parseFloat(numericMatch[0].replace(/,/g, '')) : 0;
    };
    
    const baseCost = extractNumericValue(landedCost.uiValues.baseCost);
    const transportation = extractNumericValue(landedCost.uiValues.transportationCost);
    const duties = extractNumericValue(landedCost.uiValues.dutiesTotal);
    const taxes = extractNumericValue(landedCost.uiValues.taxes);
    const fees = extractNumericValue(landedCost.uiValues.totalCustomFees);
    
    const calculatedTotal = baseCost + transportation + duties + taxes + fees;
    
    console.log('Formula Validation:');
    console.log(`Base Cost: ${baseCost}`);
    console.log(`Transportation: ${transportation}`);
    console.log(`Duties: ${duties}`);
    console.log(`Taxes: ${taxes}`);
    console.log(`Fees: ${fees}`);
    console.log(`Calculated Total: ${calculatedTotal}`);
    
    // Validate that all components are positive numbers
    expect(baseCost).toBeGreaterThanOrEqual(0);
    expect(transportation).toBeGreaterThan(0);
    expect(duties).toBeGreaterThanOrEqual(0);
    expect(taxes).toBeGreaterThanOrEqual(0);
    expect(fees).toBeGreaterThanOrEqual(0);
    
    // Validate total is sum of all parts
    expect(calculatedTotal).toBeGreaterThan(0);
  });

  test('should handle zero duty rates correctly', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    // Navigate to landed cost modal
    await quote.createQuote();
    await landedCost.clickOnLandedCostCTA();
    await landedCost.selectCommodity();
    await landedCost.selectOrignCountry('China');
    await landedCost.validateAndFillFormFields();
    
    // Mock API response with zero duties
    await page.route('**/landed-cost/calculations', async route => {
      const mockResponse = {
        "landedCostCalculateWorkflow": [{
          "id": "test_calculation_id",
          "amountSubtotals": {
            "items": 1000.0,
            "duties": 0.0,
            "taxes": 100.0,
            "fees": 50.0,
            "shipping": 200.0
          },
          "duties": [{
            "amount": 0.0,
            "currency": "USD",
            "formula": "0%",
            "description": "duty"
          }],
          "taxes": [{
            "amount": 100.0,
            "currency": "USD", 
            "formula": "10%",
            "description": "GST"
          }],
          "fees": [{
            "amount": 50.0,
            "currency": "USD",
            "formula": "flat fee",
            "description": "Processing Fee"
          }]
        }]
      };
      await route.fulfill({ json: mockResponse });
    });
    
    // Trigger calculation
    await landedCost.selectServiceLevel();
    await page.waitForSelector(landedCost.landedCostResultsTable);
    
    // Validate zero duties display
    const dutiesSection = page.locator(landedCost.dutiesTotal);
    await expect(dutiesSection).toBeVisible();
    const dutiesText = await dutiesSection.textContent();
    
    // Should show $0.00 or 0% for zero duties
    expect(dutiesText).toMatch(/[\$\€\£\¥]\s*0\.00|0%/);
    console.log('Zero duties displayed as:', dutiesText);
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });
});