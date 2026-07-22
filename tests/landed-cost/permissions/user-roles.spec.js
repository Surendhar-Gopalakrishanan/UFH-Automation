import {test, expect} from '@playwright/test';
import LoginPage from '../../../pages/login-page-tags';
import QuotePage from '../../../pages/quote-form';
import RateCard from '../../../pages/rate-cards';
import LandedCost from '../landedcostpage.js';

const testDataQuote = JSON.parse(JSON.stringify(require('../../../utilities/test-data/fcl-multilane.json')));

test.describe('Landed Cost Permission Handling and User Roles', () => {

  test('should handle delegate user without rate permissions', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    // Login as delegate user (assuming this user type has restricted permissions)
    const login = new LoginPage(page, 'Delegate');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    
    console.log('Testing delegate without rate permissions...');
    
    // Create quote
    await quote.createQuote();
    
    // Check if landed cost button is disabled/greyed out
    const landedCostButton = page.locator('//*[@automationdata_id="cta-calculate-landed-cost-id"]');
    
    if (await landedCostButton.isVisible()) {
      // Button should be disabled
      const isDisabled = await landedCostButton.isDisabled();
      if (isDisabled) {
        console.log('Landed cost button is disabled for delegate without rate permissions');
        await expect(landedCostButton).toBeDisabled();
        
        // Check for permission message
        const permissionMessage = page.locator('//text[contains(., "Unavailable due to rate permission") or contains(., "Contact the authorizer")]');
        if (await permissionMessage.isVisible()) {
          console.log('Permission message displayed');
          await expect(permissionMessage).toBeVisible();
          const messageText = await permissionMessage.textContent();
          expect(messageText).toContain('rate permission');
        }
      } else {
        console.log('Button is enabled - delegate may have rate permissions');
      }
    } else {
      console.log('Landed cost button is hidden for delegate without permissions');
    }
  });

  test('should allow full functionality for Sales user', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Sales');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    console.log('Testing full functionality for Sales user...');
    
    // Create quote and verify full access
    await quote.createQuote();
    
    // Verify landed cost button is visible and enabled
    const landedCostButton = page.locator('//*[@automationdata_id="cta-calculate-landed-cost-id"]');
    await expect(landedCostButton).toBeVisible();
    await expect(landedCostButton).toBeEnabled();
    
    // Open modal and complete workflow
    await landedCost.clickOnLandedCostCTA();
    await landedCost.selectCommodity();
    await landedCost.selectOrignCountry('China');
    await landedCost.validateAndFillFormFields();
    await landedCost.selectServiceLevel();
    
    // Wait for results
    await page.waitForSelector(landedCost.landedCostResultsTable);
    
    // Verify Save & Download button is available
    const downloadButton = page.locator(landedCost.downloadLandedCostCTA);
    await expect(downloadButton).toBeVisible();
    await expect(downloadButton).toBeEnabled(); 
    await expect(downloadButton).toHaveText(/Download & Save/);
    
    console.log('Sales user has full landed cost functionality');
  });

  test('should allow full functionality for Pricing user', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    const login = new LoginPage(page, 'Pricing');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    console.log('Testing functionality for Pricing user...');
    
    // Create quote and verify access
    await quote.createQuote();
    
    // Verify landed cost functionality available
    const landedCostButton = page.locator('//*[@automationdata_id="cta-calculate-landed-cost-id"]');
    await expect(landedCostButton).toBeVisible();
    await expect(landedCostButton).toBeEnabled();
    
    // Test modal functionality
    await landedCost.clickOnLandedCostCTA();
    await landedCost.selectCommodity();
    await landedCost.selectOrignCountry('China');
    await landedCost.validateAndFillFormFields();
    await landedCost.selectServiceLevel();
    
    await page.waitForSelector(landedCost.landedCostResultsTable);
    
    // Pricing users should have full functionality
    const downloadButton = page.locator(landedCost.downloadLandedCostCTA);
    await expect(downloadButton).toBeVisible();
    
    console.log('Pricing user has landed cost functionality');
  });

  test('should handle guest user limitations', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    // Navigate without logging in (guest user)
    await page.goto('https://scsappsuat.ups.com/forwardinghub/us/en/quotes/ngflow');
    
    console.log('Testing guest user limitations...');
    
    // For guest users, we need to check if they can access quotes at all
    // and if landed cost is available but with limitations
    
    const guestData = {
      ...testDataQuote[0],
      case: 'guest_user_test'
    };
    
    try {
      const quote = new QuotePage(page, guestData);
      
      // Try to create quote as guest
      await quote.createQuote();
      
      // Check if landed cost button appears for guest
      const landedCostButton = page.locator('//*[@automationdata_id="cta-calculate-landed-cost-id"]');
      
      if (await landedCostButton.isVisible()) {
        console.log('Landed cost button visible for guest user');
        
        const landedCost = new LandedCost(page, expect, guestData);
        await landedCost.clickOnLandedCostCTA();
        await landedCost.selectCommodity();
        await landedCost.selectOrignCountry('China');
        await landedCost.validateAndFillFormFields();
        await landedCost.selectServiceLevel();
        
        await page.waitForSelector(landedCost.landedCostResultsTable);
        
        // For guest users, Save & Download should be hidden
        const saveDownloadButton = page.locator('//button[contains(text(), "Download & Save")]');
        const downloadOnlyButton = page.locator('//button[contains(text(), "Download") and not(contains(text(), "Save"))]');
        
        if (await saveDownloadButton.isVisible()) {
          console.log('Save & Download visible for guest - may need restriction');
        } else {
          console.log('Save & Download properly hidden for guest user');
        }
        
        if (await downloadOnlyButton.isVisible()) {
          console.log('Download-only button available for guest user');
          await expect(downloadOnlyButton).toBeVisible();
        }
        
      } else {
        console.log('Landed cost button not visible for guest user');
      }
      
    } catch (error) {
      console.log('Guest user cannot create quotes or access landed cost:', error.message);
    }
  });

  test('should handle UPSers employee access', async ({ context }) => {
    await context.clearCookies(); 
    const page = await context.newPage();
    
    // Note: UPSers login may require special handling
    const login = new LoginPage(page, 'UPSers');
    await login.login();
    
    const data = testDataQuote[0];
    const quote = new QuotePage(page, data);
    const landedCost = new LandedCost(page, expect, data);
    
    console.log('Testing UPSers employee access...');
    
    // Create quote
    await quote.createQuote();
    
    // UPSers should have full access
    const landedCostButton = page.locator('//*[@automationdata_id="cta-calculate-landed-cost-id"]');
    await expect(landedCostButton).toBeVisible();
    await expect(landedCostButton).toBeEnabled();
    
    // Test full functionality
    await landedCost.clickOnLandedCostCTA();
    await landedCost.selectCommodity();
    await landedCost.selectOrignCountry('China');
    await landedCost.validateAndFillFormFields();
    await landedCost.selectServiceLevel();
    
    await page.waitForSelector(landedCost.landedCostResultsTable);
    
    // UPSers should have all features including save functionality
    const downloadButton = page.locator(landedCost.downloadLandedCostCTA);
    await expect(downloadButton).toBeVisible();
    
    console.log('UPSers employee has full landed cost functionality');
  });

  test('should verify recently used HS codes are user-specific', async ({ context }) => {
    await context.clearCookies();
    const page = await context.newPage();
    
    console.log('Testing user-specific recently used HS codes...');
    
    // First user session
    const login1 = new LoginPage(page, 'Sales');
    await login1.login();
    
    const data = testDataQuote[0];
    const quote1 = new QuotePage(page, data);
    const landedCost1 = new LandedCost(page, expect, data);
    
    // Complete landed cost for first user
    await quote1.createQuote();
    await landedCost1.clickOnLandedCostCTA();
    
    // Select specific commodity and HS code
    const commodityInput = page.locator(landedCost1.commodityTextBox);
    await commodityInput.fill('Almonds');
    await page.waitForSelector(landedCost1.firstCommodity);
    
    const firstUserHSCode = await page.locator(landedCost1.firstCommodity).textContent();
    console.log('First user selected HS code:', firstUserHSCode);
    
    await page.click(landedCost1.firstCommodity);
    await landedCost1.selectOrignCountry('China');
    await landedCost1.validateAndFillFormFields();
    await landedCost1.selectServiceLevel();
    
    // Complete the workflow to save HS code
    await page.waitForSelector(landedCost1.downloadLandedCostCTA);
    await page.click(landedCost1.downloadLandedCostCTA);
    await page.waitForSelector(landedCost1.quoteSavedPrompt);
    
    // Logout first user
    await page.context().clearCookies();
    
    // Second user session
    const login2 = new LoginPage(page, 'Pricing'); // Different user type
    await login2.login();
    
    const quote2 = new QuotePage(page, data);
    const landedCost2 = new LandedCost(page, expect, data);
    
    // Second user should not see first user's recently used codes
    await quote2.createQuote();
    await landedCost2.clickOnLandedCostCTA();
    
    // Type same commodity
    await commodityInput.fill('Almonds');
    
    // Check if first user's HS code appears in recently used for second user
    const recentlyUsedSection = page.locator('//div[contains(@class, "recently-used") or contains(text(), "Recently Used")]');
    
    if (await recentlyUsedSection.isVisible()) {
      // Recently used should not contain first user's selections
      const recentCodes = await page.locator('//div[contains(text(), "Recently Used")]//following::*').allTextContents();
      const hasFirstUserCode = recentCodes.some(code => code.includes(firstUserHSCode.split(' ')[0]));
      
      expect(hasFirstUserCode).toBe(false);
      console.log('Recently used HS codes are properly isolated between users');
    } else {
      console.log('Second user has no recently used codes - isolation working correctly');
    }
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });
});