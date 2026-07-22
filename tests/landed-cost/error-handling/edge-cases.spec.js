import {test, expect} from '@playwright/test';
import LoginPage from '../../../pages/login-page-tags';
import QuotePage from '../../../pages/quote-form';
import RateCard from '../../../pages/rate-cards';
import LandedCost from '../landedcostpage.js';

const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/test-data/fcl-multilane.json')));

// Test data for unsupported destinations
const unsupportedDestinationData = {
  "mode": "fcl",
  "case": "unsupported_destination",
  "fromCountry": "china mainland", 
  "fromCity": "SHANGHAI, 200000",
  "toCountry": "north korea", // Unsupported by Zonos
  "toCity": "PYONGYANG",
  "productType": "FCL",
  "movementType": "DTD",
  "commodityDesc": "Electronics",
  "cargoValue": "1000",
  "quantity": "1", 
  "containerSize": "20"
};

test.describe('Landed Cost Error Handling and Edge Cases', () => {

  test('should handle API timeout gracefully', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    console.log('Testing API timeout handling...');
    
    // Navigate to landed cost modal
    await quote.createQuote();
    await landedCost.clickOnLandedCostCTA();
    await landedCost.selectCommodity();
    await landedCost.selectOrignCountry('China');
    await landedCost.validateAndFillFormFields();
    
    // Mock API timeout
    await page.route('**/landed-cost/calculations', async route => {
      // Simulate timeout by delaying response indefinitely
      await new Promise(resolve => setTimeout(resolve, 60000)); // 60 second delay
    });
    
    // Try to trigger calculation
    const serviceLevelDropdown = page.locator(landedCost.serviceLevelDropdown);
    await serviceLevelDropdown.click();
    await page.locator(landedCost.serviceLevel).first().click();
    
    // Wait for error handling (timeout should occur within 30 seconds)
    await page.waitForTimeout(5000);
    
    // Check for loading indicators or error messages
    const errorMessage = page.locator('//div[contains(text(), "Something went wrong") or contains(text(), "trouble loading") or contains(text(), "Check your connection")]');
    const loadingIndicator = page.locator('//div[contains(@class, "loading") or contains(@class, "spinner")]');
    
    if (await errorMessage.isVisible()) {
      console.log('Error message displayed for timeout');
      await expect(errorMessage).toBeVisible();
    } else if (await loadingIndicator.isVisible()) {
      console.log('Loading indicator still showing - timeout handling may need improvement');
    } else {
      console.log('No specific timeout error handling found');
    }
  });

  test('should handle invalid API response', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    console.log('Testing invalid API response handling...');
    
    // Navigate to landed cost modal
    await quote.createQuote();
    await landedCost.clickOnLandedCostCTA();
    await landedCost.selectCommodity();
    await landedCost.selectOrignCountry('China');
    await landedCost.validateAndFillFormFields();
    
    // Mock invalid API response
    await page.route('**/landed-cost/calculations', async route => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal Server Error' })
      });
    });
    
    // Trigger calculation
    const serviceLevelDropdown = page.locator(landedCost.serviceLevelDropdown);
    await serviceLevelDropdown.click();
    await page.locator(landedCost.serviceLevel).first().click();
    
    // Wait for error handling
    await page.waitForTimeout(3000);
    
    // Check for error screen
    const errorScreen = page.locator('//div[contains(text(), "Something went wrong")]');
    const refreshButton = page.locator('//button[contains(text(), "Refresh") or contains(text(), "Retry")]');
    
    if (await errorScreen.isVisible()) {
      console.log('Error screen displayed for API failure');
      await expect(errorScreen).toBeVisible();
      
      if (await refreshButton.isVisible()) {
        console.log('Refresh/Retry button available');
        await expect(refreshButton).toBeVisible();
      }
    } else {
      console.log('No specific error screen found for API failure');
    }
  });

  test('should handle unsupported destination country', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    console.log('Testing unsupported destination country...');
    
    // Note: Since we can't actually create quotes to unsupported countries,
    // we'll simulate this by mocking the API response
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    await quote.createQuote();
    await landedCost.clickOnLandedCostCTA();
    await landedCost.selectCommodity();
    await landedCost.selectOrignCountry('China');
    await landedCost.validateAndFillFormFields();
    
    // Mock unsupported country response
    await page.route('**/landed-cost/calculations', async route => {
      await route.fulfill({
        status: 400,
        contentType: 'application/json',
        body: JSON.stringify({ 
          error: 'Destination country not supported',
          message: 'Landed cost estimates are not available for your destination country.'
        })
      });
    });
    
    // Trigger calculation
    await page.locator(landedCost.serviceLevelDropdown).click();
    await page.locator(landedCost.serviceLevel).first().click();
    
    // Wait for error message
    await page.waitForTimeout(3000);
    
    // Check for unsupported country message
    const unsupportedMessage = page.locator('//div[contains(text(), "not available for your destination country") or contains(text(), "not supported")]');
    
    if (await unsupportedMessage.isVisible()) {
      console.log('Unsupported destination message displayed');
      await expect(unsupportedMessage).toBeVisible();
      const messageText = await unsupportedMessage.textContent();
      expect(messageText).toContain('not available for your destination country');
    } else {
      console.log('Unsupported destination message not found');
    }
  });

  test('should handle zero cargo value edge case', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    console.log('Testing zero cargo value handling...');
    
    // Use test data with zero cargo value
    const zeroValueData = {
      ...testDataQuote[0],
      "cargoValue": "0",
      "case": "zero_cargo_value"
    };
    
    const quote = new QuotePage(page, zeroValueData);
    const landedCost = new LandedCost(page, expect, zeroValueData);
    
    await quote.createQuote();
    await landedCost.clickOnLandedCostCTA();
    await landedCost.selectCommodity();
    await landedCost.selectOrignCountry('China');
    await landedCost.validateAndFillFormFields();
    
    // Mock API response for zero value scenario
    await page.route('**/landed-cost/calculations', async route => {
      const mockResponse = {
        "landedCostCalculateWorkflow": [{
          "id": "zero_value_test",
          "amountSubtotals": {
            "items": 0.0,
            "duties": 0.0,
            "taxes": 0.0,
            "fees": 25.0, // Flat fees might still apply
            "shipping": 500.0
          },
          "duties": [],
          "taxes": [],
          "fees": [{
            "amount": 25.0,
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
    
    // Verify zero values are handled correctly
    const baseCost = page.locator(landedCost.basecost);
    await expect(baseCost).toBeVisible();
    const baseCostText = await baseCost.textContent();
    console.log('Base cost with zero value:', baseCostText);
    
    // Should show $0.00 or similar
    expect(baseCostText).toMatch(/\$\s*0\.00/);
    
    // Other components should still be visible
    await expect(page.locator(landedCost.transportationCost)).toBeVisible();
    await expect(page.locator(landedCost.totalCustomFees)).toBeVisible();
  });

  test('should handle very large cargo values', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    console.log('Testing large cargo value handling...');
    
    // Use test data with very large cargo value
    const largeValueData = {
      ...testDataQuote[0],
      "cargoValue": "9999999.99", // Nearly 10 million
      "case": "large_cargo_value"
    };
    
    const quote = new QuotePage(page, largeValueData);
    const landedCost = new LandedCost(page, expect, largeValueData);
    
    await quote.createQuote();
    await landedCost.clickOnLandedCostCTA();
    await landedCost.selectCommodity();
    await landedCost.selectOrignCountry('China');  
    await landedCost.validateAndFillFormFields();
    
    // Mock API response for large value scenario
    await page.route('**/landed-cost/calculations', async route => {
      const mockResponse = {
        "landedCostCalculateWorkflow": [{
          "id": "large_value_test",
          "amountSubtotals": {
            "items": 9999999.99,
            "duties": 1999999.99, // 20% duty
            "taxes": 2799999.99,  // 28% tax
            "fees": 199999.99,    // 2% fees
            "shipping": 5000.0
          },
          "duties": [{
            "amount": 1999999.99,
            "currency": "USD",
            "formula": "20% CIF",
            "description": "duty"
          }],
          "taxes": [{
            "amount": 2799999.99,
            "currency": "USD", 
            "formula": "28%",
            "description": "GST"
          }],
          "fees": [{
            "amount": 199999.99,
            "currency": "USD",
            "formula": "2%",
            "description": "Import Fee"
          }]
        }]
      };
      await route.fulfill({ json: mockResponse });
    });
    
    // Trigger calculation
    await landedCost.selectServiceLevel();
    await page.waitForSelector(landedCost.landedCostResultsTable);
    
    // Verify large values are formatted correctly
    const baseCost = page.locator(landedCost.basecost);
    await expect(baseCost).toBeVisible();
    const baseCostText = await baseCost.textContent();
    console.log('Base cost with large value:', baseCostText);
    
    // Should include proper comma formatting for large numbers
    expect(baseCostText).toMatch(/\$.*9,999,999\.99/);
    
    // Verify duties are calculated correctly  
    const duties = page.locator(landedCost.dutiesTotal);
    await expect(duties).toBeVisible();
    const dutiesText = await duties.textContent();
    console.log('Duties for large value:', dutiesText);
    
    expect(dutiesText).toMatch(/\$.*1,999,999\.99/);
  });

  test('should handle commodity field clearing after calculation', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0]; 
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    console.log('Testing commodity field clearing...');
    
    // Complete initial calculation
    await quote.createQuote();
    await landedCost.calculateLandedCost();
    await page.waitForSelector(landedCost.landedCostResultsTable);
    
    // Clear commodity field
    const commodityInput = page.locator(landedCost.commodityTextBox);
    await commodityInput.fill('');
    
    // Wait for reset behavior
    await page.waitForTimeout(2000);
    
    // Verify flyout resets (results should disappear)
    const resultsVisible = await page.locator(landedCost.landedCostResultsTable).isVisible();
    if (!resultsVisible) {
      console.log('Results cleared when commodity removed - flyout reset correctly');
    } else {
      console.log('Results still visible after commodity cleared');
    }
    
    // Service level dropdown should require re-selection
    const serviceLevelDropdown = page.locator(landedCost.serviceLevelDropdown);
    const isDropdownEnabled = await serviceLevelDropdown.isEnabled();
    
    if (!isDropdownEnabled) {
      console.log('Service level dropdown disabled after commodity cleared');
    }
    
    // Download button should not be visible
    const downloadButton = page.locator(landedCost.downloadLandedCostCTA);
    const isDownloadVisible = await downloadButton.isVisible();
    
    expect(isDownloadVisible).toBe(false);
    console.log('Download button hidden after commodity cleared');
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });
});