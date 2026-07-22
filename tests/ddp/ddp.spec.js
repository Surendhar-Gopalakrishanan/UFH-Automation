// tests/ddp/ddp.spec.js
const { test } = require('@playwright/test');
const DDPPage = require('../../pages/ddp-incoterm-page-clean');
const testDataDDP = JSON.parse(JSON.stringify(require('../../utilities/test-data/ddp-test-data.json')));

// This function will be called for each user in the runner
function runTests(user) {
  console.log("Setting up DDP tests for user:", user.username, "with userType:", user.userType);

  // Create a test for each DDP test case
  testDataDDP.forEach((data) => {
    test(`${data.testCategory} - ${data.testName} for ${user.username}`, async ({ page }) => {
      console.log("Running DDP test case:", data.testName, "for user:", user.username);

      try {
        // Initialize DDP page with user type
        const ddpPage = new DDPPage(page, data, user.userType);

        // Check if this is a multi-mode test case
        if (data.testType === 'multi_mode_restriction_test' || 
            data.testType === 'multi_mode_availability_test' || 
            data.testType === 'multi_mode_domestic_test') {
          
          console.log(`🔄 Running multi-mode test across: ${data.modes.join(', ')} modes`);
          
          // Test each mode sequentially with mode switching
          for (let i = 0; i < data.modes.length; i++) {
            const mode = data.modes[i];
            console.log(`\n🎯 Testing mode ${i + 1}/${data.modes.length}: ${mode.toUpperCase()}`);
            
            // Create test data for current mode
            const currentModeData = { ...data, mode: mode };
            
            // Update DDP page with current mode data
            ddpPage.testdata = currentModeData;
            
            if (i === 0) {
              // First mode: Full setup (login, quote tab, etc.)
              await ddpPage.testDDPDropdownRestriction();
            } else {
              // Subsequent modes: Switch mode and retest
              await ddpPage.testModeSwitch(mode);
            }
            
            console.log(`✅ ${mode.toUpperCase()} mode test completed`);
            
            // Wait between mode switches
            if (i < data.modes.length - 1) {
              await page.waitForTimeout(2000);
            }
          }
          
          console.log(`\n🎉 Multi-mode test completed successfully for all modes: ${data.modes.join(', ')}`);
          
        } else {
          // Single mode test - use existing logic
          await ddpPage.testDDPDropdownRestriction();
          console.log(`✅ Single mode DDP Test completed successfully: ${data.testName}`);
        }
        
        const behaviorMsg = data.expectedBehavior === 'DDP_DISABLED' 
          ? 'DDP properly present but disabled' 
          : 'DDP available as expected';
        console.log(`✅ Result: ${behaviorMsg}`);
        
      } catch (error) {
        console.error(`❌ DDP Test failed: ${data.testName}`, error);
        
        // Take screenshot for debugging
        await page.screenshot({ 
          path: `test-results/ddp-failure-${data.testName.replace(/[^a-zA-Z0-9]/g, '-')}-${Date.now()}.png`,
          fullPage: true 
        });
        
        throw error;
      }
    });
  });
}

// Export the function so it can be used in the runner
module.exports = runTests;