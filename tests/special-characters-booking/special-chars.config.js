// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const envType = 'UAT';
const authFilePath = 'tests/special-characters-booking/special-chars-auth.json';

// Check if auth file exists - if not, warn user
if (!fs.existsSync(authFilePath)) {
  console.warn('⚠️  WARNING: Session file not found at:', authFilePath);
  console.warn('⚠️  Global setup will create it on first run');
  console.warn('⚠️  If tests fail, delete the file and run again\n');
}

/**
 * Special Characters Test Configuration
 * This config uses session storage to avoid repeated logins
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({

  timeout: 300 * 1000,
  expect: {
    timeout: 10000
  },

  /* Global setup - runs once before all tests to login and save session */
  globalSetup: require.resolve('./special-chars-global-setup.js'),

  testDir: './',
  testMatch: '**/*special-char-booking.spec.js',
  
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: { 
    ...devices['Desktop Chrome'], 
    channel: 'chrome',
    trace: 'on',
    
    // Use saved authentication state (only if file exists)
    storageState: fs.existsSync(authFilePath) ? authFilePath : undefined,
    
    // The base URL can be set dynamically based on the environment variable
    // @ts-ignore
    baseURL: envType === 'UAT' ? 'https://scsappsuat.ups.com/forwardinghub/us/en/index' :
            // @ts-ignore
            envType === 'QA' ? 'https://scsappsqa.ups.com/forwardinghub/us/en/index' :
            envType === 'PROD' ? 'https://scsapps.ups.com/forwardinghub/us/en/index' :
           'https://scsappsqa.ups.com/forwardinghub/us/en/index', // Default to 'dev'
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chrome',
    },
  ],
});
