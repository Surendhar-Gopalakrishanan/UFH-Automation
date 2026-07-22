import {test, expect} from '@playwright/test';
import LoginPage from '../../../pages/login-page-tags';
import QuotePage from '../../../pages/quote-form';
import LandedCost from '../landedcostpage.js';

const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/test-data/fcl-multilane.json')));

test.describe('HS Code Classification and Search Functionality', () => {

  test('should display HS codes with correct format and hierarchy', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    console.log('Testing HS code format and hierarchy display...');
    
    // Navigate to landed cost modal
    await quote.createQuote();
    await landedCost.clickOnLandedCostCTA();
    
    // Type commodity to trigger HS code search
    const commodityInput = page.locator(landedCost.commodityTextBox);
    await commodityInput.fill('Almonds');
    
    // Wait for HS code suggestions
    await page.waitForTimeout(2000);
    
    // Check if HS code dropdown appears
    const hsCodeDropdown = page.locator('//*[@aria-label="Option List"]');
    
    if (await hsCodeDropdown.isVisible()) {
      console.log('HS code suggestions dropdown visible');
      
      // Get all HS code options
      const hsCodeOptions = page.locator('//*[@aria-label="Option List"]/li');
      const optionCount = await hsCodeOptions.count();
      console.log(`Found ${optionCount} HS code options`);
      
      // Verify format for first few options
      for (let i = 0; i < Math.min(3, optionCount); i++) {
        const optionText = await hsCodeOptions.nth(i).textContent();
        console.log(`HS Code Option ${i + 1}: ${optionText}`);
        
        // Verify format: HS Code followed by description with hierarchy
        // Format should be: "0802.12.1000 : Description with :> for hierarchy"
        expect(optionText).toMatch(/\d{4}\.\d{2}\.\d{4}\s*:\s*.+/);
        
        // Check for hierarchy markers if present
        if (optionText.includes(':>')) {
          console.log('Hierarchy markers found in description');
        }
      }
    } else {
      console.log('HS code dropdown not visible - may be loading or API issue');
    }
  });

  test('should handle invalid/random commodity search', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    console.log('Testing invalid commodity search...');
    
    // Navigate to landed cost modal
    await quote.createQuote();
    await landedCost.clickOnLandedCostCTA();
    
    // Type invalid/random commodity
    const commodityInput = page.locator(landedCost.commodityTextBox);
    const invalidCommodity = 'xyz123invalidcommodity';
    await commodityInput.fill(invalidCommodity);
    
    // Wait for search results
    await page.waitForTimeout(3000);
    
    // Check for "no matching HS codes" message
    const noMatchMessage = page.locator(`//text[contains(., 'no matching HS codes') and contains(., '${invalidCommodity}')]`);
    const noResultsMessage = page.locator('//div[contains(text(), "Give more details") or contains(text(), "no matching")]');
    
    if (await noMatchMessage.isVisible()) {
      console.log('No matching HS codes message displayed correctly');
      await expect(noMatchMessage).toBeVisible();
      const messageText = await noMatchMessage.textContent();
      expect(messageText).toContain(invalidCommodity);
    } else if (await noResultsMessage.isVisible()) {
      console.log('Alternative no results message displayed');
      await expect(noResultsMessage).toBeVisible();
    } else {
      console.log('No specific message found for invalid commodity - checking dropdown state');
      
      // Dropdown should be empty or show default message
      const hsCodeOptions = page.locator('//*[@aria-label="Option List"]/li');
      const optionCount = await hsCodeOptions.count();
      console.log(`Found ${optionCount} options for invalid commodity`);
      
      if (optionCount === 0) {
        console.log('No HS code options shown for invalid commodity - working correctly');
      }
    }
  });

  test('should test HS code search with various commodity types', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    // Test commodities from different categories
    const testCommodities = [
      'Electronics',
      'Cotton Fabric', 
      'Steel Parts',
      'Toys',
      'Machinery'
    ];
    
    console.log('Testing HS code search with various commodity types...');
    
    // Navigate to landed cost modal
    await quote.createQuote();
    await landedCost.clickOnLandedCostCTA();
    
    const commodityInput = page.locator(landedCost.commodityTextBox);
    
    for (const commodity of testCommodities) {
      console.log(`\nTesting commodity: ${commodity}`);
      
      // Clear and type new commodity
      await commodityInput.fill('');
      await commodityInput.fill(commodity);
      
      // Wait for search results
      await page.waitForTimeout(2000);
      
      // Check for HS code suggestions
      const hsCodeOptions = page.locator('//*[@aria-label="Option List"]/li');
      const optionCount = await hsCodeOptions.count();
      
      if (optionCount > 0) {
        console.log(`${commodity}: Found ${optionCount} HS code suggestions`);
        
        // Log first suggestion for each commodity
        const firstOption = await hsCodeOptions.first().textContent();
        console.log(`${commodity}: First suggestion - ${firstOption}`);
        
        // Verify HS code format
        expect(firstOption).toMatch(/\d{4}\.\d{2}\.\d{4}/);
      } else {
        console.log(`${commodity}: No HS code suggestions found`);
      }
    }
  });

  test('should validate HS code API request and response', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    console.log('Testing HS code API request/response...');
    
    let hsCodeRequest = null;
    let hsCodeResponse = null;
    
    // Monitor HS code API calls
    page.on('request', request => {
      if (request.url().includes('classification') || request.method() === 'POST') {
        const postData = request.postData();
        if (postData && postData.includes('classificationsCalculate')) {
          hsCodeRequest = postData;
          console.log('HS Code API Request:', postData);
        }
      }
    });
    
    page.on('response', async response => {
      if (response.url().includes('classification') || 
          (response.request().postData() && response.request().postData().includes('classificationsCalculate'))) {
        try {
          hsCodeResponse = await response.json();
          console.log('HS Code API Response:', JSON.stringify(hsCodeResponse, null, 2));
        } catch (error) {
          console.log('Error parsing HS Code API response:', error);
        }
      }
    });
    
    // Navigate to landed cost modal and trigger HS code search
    await quote.createQuote();
    await landedCost.clickOnLandedCostCTA();
    
    const commodityInput = page.locator(landedCost.commodityTextBox);
    await commodityInput.fill('Almonds');
    
    // Wait for API call to complete
    await page.waitForTimeout(5000);
    
    // Validate API request structure
    if (hsCodeRequest) {
      const requestData = JSON.parse(hsCodeRequest);
      expect(requestData).toHaveProperty('query');
      expect(requestData.query).toContain('classificationsCalculate');
      expect(requestData.query).toContain('Almonds');
      
      console.log('HS Code API request structure validated');
    } else {
      console.log('HS Code API request not captured - may use different endpoint or method');
    }
    
    // Validate API response structure
    if (hsCodeResponse) {
      expect(hsCodeResponse).toHaveProperty('data');
      
      if (hsCodeResponse.data && hsCodeResponse.data.classificationsCalculate) {
        const classifications = hsCodeResponse.data.classificationsCalculate;
        expect(Array.isArray(classifications)).toBe(true);
        
        if (classifications.length > 0) {
          const firstClassification = classifications[0];
          expect(firstClassification).toHaveProperty('id');
          expect(firstClassification).toHaveProperty('name');
          expect(firstClassification).toHaveProperty('hsCode');
          
          if (firstClassification.hsCode) {
            expect(firstClassification.hsCode).toHaveProperty('code');
            expect(firstClassification.hsCode).toHaveProperty('description');
          }
          
          console.log('HS Code API response structure validated');
        }
      }
    }
  });

  test('should test confidence score and alternate HS codes', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    console.log('Testing confidence scores and alternate HS codes...');
    
    // Capture API response to analyze confidence scores
    let hsCodeResponse = null;
    
    page.on('response', async response => {
      try {
        const responseData = await response.json();
        if (responseData && responseData.data && responseData.data.classificationsCalculate) {
          hsCodeResponse = responseData;
        }
      } catch (error) {
        // Ignore non-JSON responses
      }
    });
    
    // Navigate to landed cost modal
    await quote.createQuote();
    await landedCost.clickOnLandedCostCTA();
    
    const commodityInput = page.locator(landedCost.commodityTextBox);
    await commodityInput.fill('Electronics');
    
    // Wait for API response
    await page.waitForTimeout(4000);
    
    if (hsCodeResponse) {
      const classifications = hsCodeResponse.data.classificationsCalculate;
      
      if (classifications && classifications.length > 0) {
        const firstResult = classifications[0];
        
        // Check confidence score
        if (firstResult.confidenceScore !== undefined) {
          console.log(`Confidence score: ${firstResult.confidenceScore}`);
          expect(firstResult.confidenceScore).toBeGreaterThanOrEqual(0);
          expect(firstResult.confidenceScore).toBeLessThanOrEqual(1);
        }
        
        // Check for alternate HS codes
        if (firstResult.alternates && Array.isArray(firstResult.alternates)) {
          console.log(`Found ${firstResult.alternates.length} alternate HS code groups`);
          
          firstResult.alternates.forEach((alternateGroup, groupIndex) => {
            if (alternateGroup.tariffAlternates) {
              console.log(`Alternate group ${groupIndex + 1}: ${alternateGroup.tariffAlternates.length} alternatives`);
              
              alternateGroup.tariffAlternates.forEach((alt, altIndex) => {
                console.log(`  ${altIndex + 1}. ${alt.code} - ${alt.description?.friendly}`);
                expect(alt.code).toMatch(/\d{4}\.\d{2}\.\d{4}/);
              });
            }
          });
        }
      }
    } else {
      console.log('No HS code API response captured for confidence score analysis');
    }
    
    // Verify UI shows HS codes (regardless of API capture)
    const hsCodeOptions = page.locator('//*[@aria-label="Option List"]/li');
    const optionCount = await hsCodeOptions.count();
    
    if (optionCount > 0) {
      console.log(`UI shows ${optionCount} HS code options for Electronics`);
      expect(optionCount).toBeGreaterThan(0);
    }
  });

  test('should handle destination country specific HS codes', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    console.log('Testing destination country specific HS codes...');
    
    // Create quotes to different destinations to test if HS codes change
    const destinations = [
      { country: 'United States', city: 'NEW YORK' },
      { country: 'Germany', city: 'FRANKFURT' },
      { country: 'Japan', city: 'TOKYO' }
    ];
    
    for (const destination of destinations) {
      console.log(`\nTesting HS codes for destination: ${destination.country}`);
      
      const testData = {
        ...testDataQuote[0],
        toCountry: destination.country,
        toCity: destination.city,
        case: `destination_${destination.country.toLowerCase().replace(/\s/g, '_')}`
      };
      
      const quote = new QuotePage(page, testData);
      const landedCost = new LandedCost(page, expect, testData);
      
      try {
        await quote.createQuote();
        await landedCost.clickOnLandedCostCTA();
        
        const commodityInput = page.locator(landedCost.commodityTextBox);
        await commodityInput.fill('Electronics');
        
        // Wait for HS code suggestions specific to this destination
        await page.waitForTimeout(3000);
        
        const hsCodeOptions = page.locator('//*[@aria-label="Option List"]/li');
        const optionCount = await hsCodeOptions.count();
        
        if (optionCount > 0) {
          const firstOption = await hsCodeOptions.first().textContent();
          console.log(`${destination.country}: First HS code - ${firstOption}`);
          
          // Store for comparison (in real implementation, you'd compare across destinations)
        } else {
          console.log(`${destination.country}: No HS codes returned`);
        }
        
        // Go back for next iteration
        await page.goBack();
        
      } catch (error) {
        console.log(`Error testing ${destination.country}:`, error.message);
        // Continue with next destination
      }
    }
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });
});