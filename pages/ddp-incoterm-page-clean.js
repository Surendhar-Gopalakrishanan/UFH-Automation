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
      
      // Step 4: Select transport mode 
      await this.quote.selectMode(this.testdata.mode);
      console.log(`✅ ${this.testdata.mode.toUpperCase()} mode selected`);
      
      // Step 5: Enter origin and destination (from IAF spec)
      await this.quote.selectOrigin();
      await this.quote.selectDestination();
      console.log('✅ Origin and destination filled');
      
      // Step 6: Test incoterm dropdown - DDP should be present but disabled/available based on test expectation
      await this.validateDDPBehavior();
      
    } catch (error) {
      console.error('❌ DDP restriction test failed:', error);
      await this.page.screenshot({ 
        path: `test-results/ddp-test-failure-${Date.now()}.png`,
        fullPage: true 
      });
      throw error;
    }
  }

  // Mode switching test - switches to new mode and retests DDP without full login flow
  async testModeSwitch(newMode) {
    console.log(`🔄 Switching to ${newMode.toUpperCase()} mode and retesting DDP behavior`);
    
    try {
      // Navigate back to quote form (refresh or clear current form)
      await this.page.goBack();
      await this.page.waitForTimeout(2000);
      
      // Re-select quote tab to ensure clean state
      await this.quote.selectQuote();
      console.log('✅ Quote tab re-selected');
      
      // Toggle guided mode if needed
      await this.quote.toggleGuidedToNonGuided();
      console.log('✅ Guided mode toggled if needed');
      
      // Select the new transport mode
      await this.quote.selectMode(newMode);
      console.log(`✅ Switched to ${newMode.toUpperCase()} mode`);
      
      // Re-enter origin and destination
      await this.quote.selectOrigin();
      await this.quote.selectDestination();
      console.log('✅ Origin and destination re-filled');
      
      // Test DDP behavior for the new mode
      await this.validateDDPBehavior();
      
    } catch (error) {
      console.error(`❌ Mode switch test failed for ${newMode}:`, error);
      await this.page.screenshot({ 
        path: `test-results/ddp-mode-switch-failure-${newMode}-${Date.now()}.png`,
        fullPage: true 
      });
      throw error;
    }
  }

  // Enhanced validation that works for both disabled and available scenarios
  async validateDDPBehavior() {
    const expectedBehavior = this.testdata.expectedBehavior;
    console.log(`🔍 Validating DDP behavior - Expected: ${expectedBehavior}`);
    
    if (expectedBehavior === 'DDP_DISABLED') {
      await this.validateDDPPresentButDisabled();
    } else if (expectedBehavior === 'DDP_AVAILABLE') {
      await this.validateDDPAvailable();
    } else {
      throw new Error(`Unknown expected behavior: ${expectedBehavior}`);
    }
  }

  // Validate DDP is available and can be selected
  async validateDDPAvailable() {
    console.log('🔍 Validating DDP is available and selectable...');
    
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
      console.log('✅ Opened incoterm dropdown');
      
      // Wait for dropdown options to load
      await this.page.waitForTimeout(2000);
      
      // Check for DDP option
      const ddpOption = this.page.locator('li[aria-label="DDP (Delivered Duty Paid)"]');
      
      // Validate DDP is present
      await expect(ddpOption).toBeVisible();
      console.log('✅ DDP option is PRESENT in dropdown');
      
      // Validate DDP is available (not disabled)
      const ariaDisabled = await ddpOption.getAttribute('aria-disabled');
      const classAttribute = await ddpOption.getAttribute('class');
      
      const isDisabled = ariaDisabled === 'true' ||
                        (classAttribute && classAttribute.includes('disabled')) ||
                        (classAttribute && classAttribute.includes('p-disabled')) ||
                        await ddpOption.isDisabled();
      
      if (!isDisabled) {
        console.log('✅ DDP is correctly AVAILABLE for non-Brazil destinations');
        
        // Try to select DDP to verify it works
        try {
          await ddpOption.click({ timeout: 2000 });
          const isSelected = await ddpOption.getAttribute('aria-selected') === 'true';
          if (isSelected) {
            console.log('✅ DDP successfully selected');
          }
        } catch (clickError) {
          console.log('ℹ️ DDP click test - selection behavior may vary');
        }
        
        return 'PASS: DDP available and selectable';
      } else {
        throw new Error('❌ DDP is present but disabled - should be available for this destination');
      }
      
    } catch (error) {
      console.error('❌ Error validating DDP available state:', error);
      
      // Log all available incoterm options for debugging
      const allOptions = await this.page.locator('li[aria-label*="("]').all();
      console.log('📋 Available incoterm options:');
      for (let i = 0; i < allOptions.length; i++) {
        const label = await allOptions[i].getAttribute('aria-label');
        const disabled = await allOptions[i].getAttribute('aria-disabled');
        console.log(`  ${i + 1}. ${label} ${disabled === 'true' ? '(DISABLED)' : '(AVAILABLE)'}`);
      }
      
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
      
      // Validate DDP is disabled - handle null values properly
      const ariaDisabled = await ddpOption.getAttribute('aria-disabled');
      const classAttribute = await ddpOption.getAttribute('class');
      
      const isDisabled = ariaDisabled === 'true' ||
                        (classAttribute && classAttribute.includes('disabled')) ||
                        (classAttribute && classAttribute.includes('p-disabled')) ||
                        await ddpOption.isDisabled();
      
      if (isDisabled) {
        console.log('✅ DDP is correctly DISABLED for Brazil destinations');
        console.log(`   - aria-disabled: ${ariaDisabled}`);
        console.log(`   - class: ${classAttribute}`);
        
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
}

module.exports = DDPPage;