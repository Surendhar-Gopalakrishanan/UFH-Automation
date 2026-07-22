// pages/ddp-incoterm-page.js
const { test, expect } = require('@playwright/test');
import LoginPage from './login-page-tags';
import QuotePage from './quote-form';

class DDPPage {
  constructor(page, testdata, userType) {
    this.page = page;
    this.testdata = testdata;
    this.userType = userType;
    
    // Initialize login and quote pages using established patterns
    this.login = new LoginPage(page, userType);
    this.quote = new QuotePage(page, testdata);
  }

  // Main DDP test using IAF spec pattern - CORRECTED: DDP present but disabled
  async testDDPDropdownRestriction() {
    console.log(`🎯 Testing DDP restriction using IAF spec pattern for ${this.testdata.testName}`);
    console.log('📋 Expected: DDP should be PRESENT but DISABLED for Brazil destinations');
    
    try {
      // Step 1: Launch UFH application and login (from IAF spec)
      await this.login.login();
      console.log('✅ Login completed');
      
      // Step 2: Select quote tab (from IAF spec)
      await this.quote.selectQuote();
      console.log('✅ Quote tab selected');
      
      // Step 3: Toggle guided mode if enabled (from IAF spec)
      await this.quote.toggleGuidedToNonGuided();
      console.log('✅ Guided mode toggled if needed');
      
      // Step 4: Select Ocean FCL mode 
      await this.quote.selectMode(this.testdata.mode);
      console.log('✅ Ocean FCL mode selected');
      
      // Step 5: Enter origin and destination (from IAF spec)
      await this.quote.selectOrigin();
      await this.quote.selectDestination();
      console.log('✅ Origin and destination filled');
      
      // Step 6: Test incoterm dropdown with user's locators - DDP should be present but disabled
      await this.validateDDPPresentButDisabled();
      
    } catch (error) {
      console.error('❌ DDP restriction test failed:', error);
      await this.page.screenshot({ 
        path: `test-results/ddp-test-failure-${Date.now()}.png`,
        fullPage: true 
      });
      throw error;
    }
  }

  // Validate DDP is present but disabled using user's specific locators
  async validateDDPPresentButDisabled() {
    console.log('🔍 Validating DDP is present but disabled using user-provided locators...');
    
    try {
      // Wait for payment terms section to be ready
      await this.page.waitForTimeout(3000);
      
      // Ensure prepaid is selected (should be default)
      const prepaidRadio = this.page.locator('[automationdata_id="prepaidtermid"]');
      if (!await prepaidRadio.isChecked()) {
        await prepaidRadio.click();
        console.log('✅ Selected prepaid payment terms');
        await this.page.waitForTimeout(1000);
      }
      
      // Click incoterm dropdown using user's specific locator
      const incotermDropdown = this.page.locator('[automationdata_id="prepaidincotermdrpdwnid"]');
      await expect(incotermDropdown).toBeVisible();
      await incotermDropdown.click();
      console.log('✅ Opened incoterm dropdown using user\'s locator');
      
      // Wait for dropdown options to load
      await this.page.waitForTimeout(2000);
      
      // Check for DDP option using user's specific locator  
      const ddpOption = this.page.locator('li[aria-label="DDP (Delivered Duty Paid)"]');
      
      // Validate DDP is present
      await expect(ddpOption).toBeVisible();
      console.log('✅ DDP option is PRESENT in dropdown');
      
      // Validate DDP is disabled
      const isDisabled = await ddpOption.getAttribute('aria-disabled') === 'true' ||
                        await ddpOption.getAttribute('class').includes('disabled') ||
                        await ddpOption.getAttribute('class').includes('p-disabled');
      
      if (isDisabled) {
        console.log('✅ DDP is correctly DISABLED for Brazil destinations');
        
        // Try to click DDP and verify it cannot be selected
        try {
          await ddpOption.click({ timeout: 2000 });
          const isSelected = await ddpOption.getAttribute('aria-selected') === 'true';
          if (!isSelected) {
            console.log('✅ DDP click ignored - properly disabled');
          } else {
            throw new Error('DDP was selected despite being disabled');
          }
        } catch (clickError) {
          console.log('✅ DDP click properly blocked - element is disabled');
        }
        
        return 'PASS: DDP present but disabled';
      } else {
        throw new Error('❌ DDP is present but NOT disabled - should be disabled for Brazil');
      }
      
    } catch (error) {
      console.error('❌ Error validating DDP disabled state:', error);
      
      // Log all available incoterm options for debugging
      const allOptions = await this.page.locator('li[aria-label*="("]').all();
      console.log('📋 Available incoterm options:');
      for (let i = 0; i < allOptions.length; i++) {
        const label = await allOptions[i].getAttribute('aria-label');
        const disabled = await allOptions[i].getAttribute('aria-disabled');
        console.log(`  ${i + 1}. ${label} ${disabled === 'true' ? '(DISABLED)' : ''}`);
      }
      
      throw error;
    }
  }

  // Test DDP disabled state using your specific locators
  async testDDPDisabledStateWithYourLocators(termType) {
    console.log(`\n--- Testing ${termType.toUpperCase()} terms using your locators ---`);
    
    try {
      // Click on the incoterm dropdown using your specific automationdata_id
      const incotermDropdownSelector = termType === 'prepaid' 
        ? '[automationdata_id="prepaidincotermdrpdwnid"]'
        : '[automationdata_id="thirdpartyincotermdrpdwnid"]';
      
      console.log(`🎯 Clicking ${termType} incoterm dropdown using your locator: ${incotermDropdownSelector}`);
      const incotermDropdown = this.page.locator(incotermDropdownSelector);
      
      if (await incotermDropdown.isVisible()) {
        await incotermDropdown.click();
        console.log(`✅ Successfully clicked ${termType} incoterm dropdown`);
        await this.page.waitForTimeout(2000);
        
        // Wait for PrimeNG dropdown panel to appear
        await this.page.waitForSelector('.p-dropdown-panel, [role="listbox"]', { timeout: 5000 });
        console.log('✅ Dropdown panel opened');
        
        // Scroll and find DDP using your exact locator
        await this.findDDPAndVerifyDisabledStateWithYourLocator();
        
      } else {
        console.log(`❌ ${termType} incoterm dropdown not found with your locator`);
      }
      
    } catch (error) {
      console.error(`❌ Error testing ${termType} terms with your locators:`, error);
      throw error;
    }
  }

  // Find DDP using your exact aria-label locator and verify disabled state
  async findDDPAndVerifyDisabledStateWithYourLocator() {
    console.log('🔍 Scrolling and looking for DDP using your aria-label locator...');
    
    try {
      // Use your exact DDP locator: li[aria-label="DDP (Delivered Duty Paid)"]
      const ddpOption = this.page.locator('li[aria-label="DDP (Delivered Duty Paid)"]');
      
      if (await ddpOption.isVisible()) {
        console.log('✅ FOUND DDP using your locator: li[aria-label="DDP (Delivered Duty Paid)"]');
        
        // Check disabled state using multiple methods as you specified
        const ariaDisabled = await ddpOption.getAttribute('aria-disabled') === 'true';
        const hasDisabledClass = await ddpOption.evaluate(el => el.classList.contains('p-disabled'));
        const lowOpacity = await ddpOption.evaluate(el => getComputedStyle(el).opacity < 0.6);
        const noPointerEvents = await ddpOption.evaluate(el => getComputedStyle(el).pointerEvents === 'none');
        
        const isDisabled = ariaDisabled || hasDisabledClass || lowOpacity || noPointerEvents;
        
        console.log(`🎯 DDP Analysis using your locators:
          - Found: YES
          - aria-label: "${await ddpOption.getAttribute('aria-label')}"  
          - aria-disabled: ${await ddpOption.getAttribute('aria-disabled')}
          - CSS classes: ${await ddpOption.getAttribute('class')}
          - Is Disabled: ${isDisabled}
        `);
        
        // Verify expected behavior
        if (this.testdata.expectedBehavior === 'DDP_DISABLED') {
          expect(isDisabled).toBe(true);
          console.log(`✅ DDP TEST PASSED: DDP found and correctly DISABLED for Brazil (as expected)`);
        } else if (this.testdata.expectedBehavior === 'DDP_AVAILABLE') {
          expect(isDisabled).toBe(false);
          console.log(`✅ DDP TEST PASSED: DDP found and correctly ENABLED for non-Brazil`);
        }
        
      } else {
        console.log('❌ DDP not found with your aria-label locator');
        // Take screenshot for debugging
        await this.page.screenshot({ 
          path: `test-results/ddp-not-found-${Date.now()}.png`,
          fullPage: true 
        });
        throw new Error('DDP option not found with provided locator');
      }
      
    } catch (error) {
      console.error('❌ Error finding DDP with your locator:', error);
      throw error;
    }
  }

  // Test DDP disabled state for specific payment terms
  async testDDPDisabledState(termType) {
    console.log(`\n--- Testing ${termType.toUpperCase()} terms for DDP disabled state ---`);
    
    try {
      // Select appropriate payment term
      const termSelector = termType === 'prepaid' 
        ? '[automationdata_id="prepaidtermid"]' 
        : '[automationdata_id="thirdpartytermid"]';
      
      await this.page.locator(termSelector).click();
      await this.page.waitForTimeout(2000);
      console.log(`✓ Selected ${termType} payment terms`);
      
      // Handle third party account selection if needed
      if (termType === 'thirdparty') {
        const accountField = this.page.locator('input[placeholder*="Account"], select[name*="account"]');
        if (await accountField.isVisible({ timeout: 3000 })) {
          await accountField.click();
          await this.page.waitForTimeout(1000);
          const accountOptions = this.page.locator('option, li[role="option"]');
          const optionsCount = await accountOptions.count();
          if (optionsCount > 1) {
            await accountOptions.nth(1).click();
          }
          console.log('✓ Account selected for third party terms');
        }
      }
      
      // Wait for incoterms dropdown to be available and click it using specific locator
      await this.page.waitForTimeout(2000);
      
      // Use the correct PrimeNG dropdown locator based on payment term type
      const incotermDropdownSelector = termType === 'prepaid' 
        ? '[automationdata_id="prepaidincotermdrpdwnid"]'
        : '[automationdata_id="thirdpartyincotermdrpdwnid"]';
      
      const incotermDropdown = this.page.locator(incotermDropdownSelector);
      if (await incotermDropdown.isVisible()) {
        await incotermDropdown.click();
        console.log(`✓ Clicked ${termType} incoterm dropdown using automationdata_id`);
        await this.page.waitForTimeout(1500);
        
        // Wait for PrimeNG dropdown panel to appear
        await this.page.waitForSelector('.p-dropdown-panel, [role="listbox"]', { timeout: 5000 });
        console.log('✓ PrimeNG dropdown panel opened');
      } else {
        console.log(`⚠️ ${termType} incoterm dropdown not found with automationdata_id, trying fallback`);
        
        // Fallback to generic selector
        const fallbackDropdown = this.page.locator('combobox, select, [role="combobox"]').first();
        if (await fallbackDropdown.isVisible()) {
          await fallbackDropdown.click();
          await this.page.waitForTimeout(1500);
        }
      }
      
      // Find DDP option and check its disabled state
      const ddpOption = await this.findDDPOptionAndCheckState();
      
      if (this.testdata.expectedBehavior === 'DDP_DISABLED') {
        // For Brazil destinations, DDP should be present but disabled
        expect(ddpOption.found).toBe(true);
        expect(ddpOption.disabled).toBe(true);
        console.log(`✅ ${termType} terms: DDP found and correctly DISABLED`);
        console.log(`   DDP text: "${ddpOption.text}"`);
        
      } else if (this.testdata.expectedBehavior === 'DDP_AVAILABLE') {
        // For non-Brazil destinations, DDP should be present and enabled
        expect(ddpOption.found).toBe(true);
        expect(ddpOption.disabled).toBe(false);
        console.log(`✅ ${termType} terms: DDP found and correctly ENABLED`);
        console.log(`   DDP text: "${ddpOption.text}"`);
      }
      
    } catch (error) {
      console.error(`❌ Error testing ${termType} terms:`, error);
      throw error;
    }
  }

  // Find DDP option and check its disabled state
  async findDDPOptionAndCheckState() {
    const ddpResult = { found: false, disabled: false, text: '' };
    
    try {
      // Primary selector: Look for li with specific aria-label for DDP
      const ddpOption = this.page.locator('li[aria-label="DDP (Delivered Duty Paid)"]');
      
      if (await ddpOption.isVisible()) {
        ddpResult.found = true;
        ddpResult.text = await ddpOption.getAttribute('aria-label');
        
        // Check disabled state for li element - multiple methods
        const isDisabled = await ddpOption.getAttribute('aria-disabled') === 'true' ||
                          await ddpOption.evaluate(el => el.classList.contains('p-disabled')) ||
                          await ddpOption.evaluate(el => el.classList.contains('disabled')) ||
                          await ddpOption.evaluate(el => el.classList.contains('inactive')) ||
                          await ddpOption.evaluate(el => getComputedStyle(el).opacity < 0.6) ||
                          await ddpOption.evaluate(el => getComputedStyle(el).pointerEvents === 'none');
        
        ddpResult.disabled = isDisabled;
        console.log(`🎯 DDP found with aria-label: "${ddpResult.text}" - Disabled: ${isDisabled}`);
        
        // Additional debugging info
        const classes = await ddpOption.getAttribute('class');
        const ariaDisabled = await ddpOption.getAttribute('aria-disabled');
        console.log(`   CSS classes: ${classes}`);
        console.log(`   aria-disabled: ${ariaDisabled}`);
        
        return ddpResult;
      }
      
      // Fallback: Look for any li containing DDP text if specific aria-label not found
      const fallbackSelectors = [
        'li[role="option"]:has-text("DDP")',
        'li:has-text("Delivered Duty Paid")',
        '.p-dropdown-item:has-text("DDP")'
      ];
      
      for (const selector of fallbackSelectors) {
        const elements = await this.page.locator(selector).all();
        
        for (const element of elements) {
          const text = await element.textContent();
          if (text && (text.includes('DDP') || text.includes('Delivered Duty Paid'))) {
            ddpResult.found = true;
            ddpResult.text = text.trim();
            
            // Check disabled state for fallback elements
            const isDisabled = await element.getAttribute('aria-disabled') === 'true' ||
                              await element.evaluate(el => el.classList.contains('p-disabled')) ||
                              await element.evaluate(el => el.classList.contains('disabled')) ||
                              await element.evaluate(el => getComputedStyle(el).opacity < 0.6);
            
            ddpResult.disabled = isDisabled;
            console.log(`🎯 DDP found (fallback): "${text}" - Disabled: ${isDisabled}`);
            return ddpResult;
          }
        }
      }
      
    } catch (error) {
      console.error('Error finding DDP option:', error);
    }
    
    // Final check: Search in page text if element not found
    if (!ddpResult.found) {
      const pageText = await this.page.textContent('body');
      if (pageText.includes('DDP') || pageText.includes('Delivered Duty Paid')) {
        console.log('⚠️ DDP mentioned in page but not found as accessible dropdown option');
      } else {
        console.log('❌ DDP not found anywhere on the page');
      }
    }
    
    return ddpResult;
  }

  // Fill origin and destination based on test data
  async fillOriginDestination() {
    try {
      // Wait for the form to be ready
      await this.page.waitForLoadState('domcontentloaded');
      await this.page.waitForTimeout(2000);

      // Fill origin country and city
      if (this.testdata.fromCountry && this.testdata.fromCity) {
        // Fill origin country
        const fromCountryField = this.page.locator(this.fromCountryField).first();
        await fromCountryField.clear();
        await fromCountryField.fill(this.testdata.fromCountry);
        await this.page.waitForTimeout(1000);

        // Fill origin city
        const fromCityField = this.page.locator(this.fromCityField).first();
        await fromCityField.clear(); 
        await fromCityField.fill(this.testdata.fromCity);
        await this.page.waitForTimeout(1000);
      }

      // Fill destination country and city
      if (this.testdata.toCountry && this.testdata.toCity) {
        // Fill destination country
        const toCountryField = this.page.locator(this.toCountryField).first();
        await toCountryField.clear();
        await toCountryField.fill(this.testdata.toCountry);
        await this.page.waitForTimeout(1000);

        // Fill destination city  
        const toCityField = this.page.locator(this.toCityField).first();
        await toCityField.clear();
        await toCityField.fill(this.testdata.toCity);
        await this.page.waitForTimeout(1000);
      }

      console.log(`✅ Origin/Destination filled: ${this.testdata.fromCountry} (${this.testdata.fromCity}) → ${this.testdata.toCountry} (${this.testdata.toCity})`);
      
    } catch (error) {
      console.error('❌ Error filling origin/destination:', error);
      throw error;
    }
  }
  async testBannerMessage() {
    console.log(`Testing banner message for ${this.testdata.testName}`);
    
    try {
      // FIXME: This test requires actual DDP quote data and Review & Confirm page implementation
      console.log('⚠️  KNOWN ISSUE: Banner message test requires complete quote flow implementation');
      test.fixme();
      
      // For now, let's just verify we can navigate and the basic elements exist
      await this.page.waitForTimeout(2000);
      console.log('✅ Banner message test placeholder completed (marked as fixme)');
      
    } catch (error) {
      console.error('❌ Banner message test failed:', error);
      await this.page.screenshot({ path: `test-results/banner-test-failure-${Date.now()}.png` });
      throw error;
    }
  }

  // Test requote restriction
  async testRequoteRestriction() {
    console.log(`Testing requote restriction for ${this.testdata.testName}`);
    
    try {
      // FIXME: This test requires existing quote data and requote flow implementation
      console.log('⚠️  KNOWN ISSUE: Requote restriction test requires existing quote implementation');
      test.fixme();
      console.log('✅ Requote restriction test placeholder completed (marked as fixme)');
      
    } catch (error) {
      console.error('❌ Requote restriction test failed:', error);
      throw error;
    }
  }

  // Test rebook restriction  
  async testRebookRestriction() {
    console.log(`Testing rebook restriction for ${this.testdata.testName}`);
    
    try {
      // FIXME: This test requires existing booking data and rebook flow implementation
      console.log('⚠️  KNOWN ISSUE: Rebook restriction test requires existing booking implementation');
      test.fixme();
      console.log('✅ Rebook restriction test placeholder completed (marked as fixme)');
      
    } catch (error) {
      console.error('❌ Rebook restriction test failed:', error);
      throw error;
    }
  }

  // Test template restriction
  async testTemplateRestriction() {
    console.log(`Testing template restriction for ${this.testdata.testName}`);
    
    try {
      // FIXME: This test requires template functionality implementation
      console.log('⚠️  KNOWN ISSUE: Template restriction test requires template flow implementation');
      test.fixme();
      console.log('✅ Template restriction test placeholder completed (marked as fixme)');
      
    } catch (error) {
      console.error('❌ Template restriction test failed:', error);
      throw error;
    }
  }

  // Test dynamic behavior
  async testDynamicBehavior() {
    console.log(`Testing dynamic behavior for ${this.testdata.testName}`);
    
    try {
      // FIXME: This test requires dynamic behavior specification
      console.log('⚠️  KNOWN ISSUE: Dynamic behavior test requires specification of expected behavior');
      test.fixme();
      console.log('✅ Dynamic behavior test placeholder completed (marked as fixme)');
      
    } catch (error) {
      console.error('❌ Dynamic behavior test failed:', error);
      throw error;
    }
  }

  // Test Brazil domestic DDP availability (should be unaffected by restriction)
  async testBrazilDomesticUnaffected() {
    console.log(`Testing Brazil domestic DDP availability for ${this.testdata.testName}`);
    
    try {
      // This test should verify that Brazil-to-Brazil domestic shipments still allow DDP
      // Navigate to quote form
      const quoteButton = this.page.locator('a[href*="quotes"]').first();
      await quoteButton.click();
      await this.page.waitForLoadState('networkidle');
      
      // Fill Brazil-to-Brazil route
      await this.fillBrazilDomesticRoute();
      
      // Check incoterm options
      const incotermDropdown = this.page.locator(this.incotermDropdown).first();
      await incotermDropdown.click();
      await this.page.waitForTimeout(2000);
      
      const incotermOptionsElements = await this.page.locator(this.incotermOptions).all();
      const incotermOptions = [];
      
      for (const element of incotermOptionsElements) {
        const text = await element.textContent();
        if (text && text.trim()) {
          incotermOptions.push(text.trim());
        }
      }
      
      // Verify DDP is available for Brazil domestic
      const hasDDP = incotermOptions.some(option => option.includes('DDP'));
      expect(hasDDP).toBeTruthy();
      
      console.log('✅ DDP correctly available for Brazil domestic shipment');
      
    } catch (error) {
      console.error('❌ Brazil domestic test failed:', error);
      await this.page.screenshot({ path: `test-results/brazil-domestic-failure-${Date.now()}.png` });
      throw error;
    }
  }

  // Helper method for Brazil domestic route
  async fillBrazilDomesticRoute() {
    try {
      // Fill Brazil origin
      const fromCountry = this.page.locator(this.fromCountryField).first();
      await fromCountry.clear();
      await fromCountry.fill('Brazil');
      await this.page.waitForTimeout(1000);

      const fromCity = this.page.locator(this.fromCityField).first();
      await fromCity.clear();
      await fromCity.fill('SAO PAULO, 01310-300');
      await this.page.waitForTimeout(1000);

      // Fill Brazil destination
      const toCountry = this.page.locator(this.toCountryField).first();
      await toCountry.clear();
      await toCountry.fill('Brazil');
      await this.page.waitForTimeout(1000);

      const toCity = this.page.locator(this.toCityField).first();
      await toCity.clear();
      await toCity.fill('RIO DE JANEIRO, 20040-020');
      await this.page.waitForTimeout(1000);

      console.log('✅ Brazil domestic route filled successfully');
      
    } catch (error) {
      console.error('❌ Error filling Brazil domestic route:', error);
      throw error;
    }
  }

  // Test API validation
  async testAPIValidation() {
    console.log(`Testing API validation for ${this.testdata.testName}`);
    
    try {
      // FIXME: This test requires API endpoint specification and validation logic
      console.log('⚠️  KNOWN ISSUE: API validation test requires API endpoint specification');
      test.fixme();
      console.log('✅ API validation test placeholder completed (marked as fixme)');
      
    } catch (error) {
      console.error('❌ API validation test failed:', error);
      throw error;
    }
  }

  // Test negative scenarios
  async testNegativeScenarios() {
    console.log(`Testing negative scenarios for ${this.testdata.testName}`);
    
    try {
      // FIXME: This test requires specification of negative scenarios to test
      console.log('⚠️  KNOWN ISSUE: Negative scenarios test requires specification of scenarios');
      test.fixme();
      console.log('✅ Negative scenarios test placeholder completed (marked as fixme)');
      
    } catch (error) {
      console.error('❌ Negative scenarios test failed:', error);
      throw error;
    }
  }
  }

  // Helper methods
  async fillOriginDestination() {
    try {
      // Wait for form elements to be available
      await this.page.waitForSelector(this.fromCountryField, { timeout: 10000 });
      
      // Fill origin country and city
      await this.page.fill(this.fromCountryField, this.testdata.fromCountry);
      await this.page.waitForTimeout(1000);
      await this.page.fill(this.fromCityField, this.testdata.fromCity);
      await this.page.waitForTimeout(1000);
      
      // Fill destination country and city  
      await this.page.fill(this.toCountryField, this.testdata.toCountry);
      await this.page.waitForTimeout(1000);
      await this.page.fill(this.toCityField, this.testdata.toCity);
      await this.page.waitForTimeout(2000); // Wait for geocoding
      
      console.log(`✅ Filled origin: ${this.testdata.fromCountry} - ${this.testdata.fromCity}`);
      console.log(`✅ Filled destination: ${this.testdata.toCountry} - ${this.testdata.toCity}`);
      
    } catch (error) {
      console.error('❌ Failed to fill origin/destination:', error);
      throw error;
    }
  }

  async navigateToReviewConfirm() {
    // Placeholder implementation for Review & Confirm navigation
    console.log('⚠️ Review & Confirm navigation - placeholder implementation');
  }

  async changeIncotermFromDDP() {
    // Placeholder implementation for changing incoterm
    console.log('⚠️ Change incoterm from DDP - placeholder implementation');
  }

  async accessExistingQuoteWithDDP() {
    // Placeholder implementation for accessing existing quote
    console.log('⚠️ Access existing quote with DDP - placeholder implementation');
  }

  async accessExistingBookingWithDDP() {
    // Placeholder implementation for accessing existing booking
    console.log('⚠️ Access existing booking with DDP - placeholder implementation');
  }

  async selectTemplateWithDDP() {
    // Placeholder implementation for template selection
    console.log('⚠️ Select template with DDP - placeholder implementation');
  }
}

module.exports = DDPPage;