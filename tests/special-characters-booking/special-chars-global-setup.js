const { chromium } = require('@playwright/test');
const LoginPage = require('../../pages/login-page-tags');

/**
 * Special Characters Test - Global setup
 * Login once and save session state for special characters tests only
 * This runs before all tests to authenticate and store session
 */
async function globalSetup() {
  console.log('🔐 Starting special characters test authentication setup...');
  
  const envType = 'QA';
  const baseURL = envType === 'UAT' ? 'https://scsappsuat.ups.com/forwardinghub/us/en/index' :
                  envType === 'QA' ? 'https://scsappsqa.ups.com/forwardinghub/us/en/index' :
                  envType === 'PROD' ? 'https://scsapps.ups.com/forwardinghub/us/en/index' :
                  'https://scsappsqa.ups.com/forwardinghub/us/en/index';
  
  const browser = await chromium.launch();
  const context = await browser.newContext({ baseURL });
  const page = await context.newPage();

  try {
    // Login as Sales user
    const login = new LoginPage(page, 'Sales');
    console.log('Logging in as Sales user...');
    await login.login();
    
    // Wait for login to complete - use load instead of networkidle which can timeout
    console.log('Waiting for login to complete...');
    await page.waitForLoadState('load', { timeout: 60000 });
    await page.waitForTimeout(5000);
    
    // Verify login was successful by checking for profile or dashboard element
    console.log('Verifying login success...');
    const isLoggedIn = await page.locator('[id*="profile"], [class*="dashboard"], [class*="quote"], text="My Profile"').first().isVisible({ timeout: 15000 }).catch(() => false);
    
    if (!isLoggedIn) {
      console.error('Login verification failed - taking screenshot...');
      await page.screenshot({ path: 'login-failed.png' });
      throw new Error('Login verification failed - could not find profile/dashboard element');
    }
    
    console.log('✓ Login verified successfully');
    
    // Save authentication state to special-chars specific file
    await context.storageState({ path: 'tests/special-characters-booking/special-chars-auth.json' });
    console.log('✅ Authentication state saved successfully for special characters tests!');
    console.log('📁 Session file: tests/special-characters-booking/special-chars-auth.json');
    
  } catch (error) {
    console.error('❌ Global setup failed:', error.message);
    throw error;
  } finally {
    await browser.close();
  }
}

module.exports = globalSetup;
