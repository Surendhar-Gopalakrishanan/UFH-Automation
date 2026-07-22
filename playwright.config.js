// @ts-check
const { defineConfig, devices } = require('@playwright/test');
//import dotenv from "dotenv"

// dotenv.config
// ({
//   path:'../environment/.env.setup'
// });
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// require('dotenv').config({ path: path.resolve(__dirname, '.env') });

//const envType = process.argv.includes('--env') ? process.argv[process.argv.indexOf('--env') + 1] : 'uat';

const envType = 'UAT';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({

  timeout: 300 * 1000,
  expect: {
    timeout: 15000  // Increased for better reliability
  },
 // testDir: './e2e',
  /* Run tests in files in parallel */
  fullyParallel: false,  // Changed for better debugging with MCP
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 1,  // Added retry for local runs
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 4 : 1,  // Single worker for debugging
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html'],
    ['line'],
    ['junit', { outputFile: 'test-results/results.xml' }]
  ],

  //testMatch: '**/*.spec.js',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    //...devices['Desktop Chrome'], channel: 'chrome',
    channel:'chrome',
    //uncomment trace: 'on-first-retry', if you need trace gif as well
    trace: 'on',
    video: 'off',
    //deviceScaleFactor: 2,
    //viewport:null,
    // launchOptions: {
    //   executablePath: 'C:/Program Files (x86)/Google/Chrome/Application',
    //   args: ["--start-maximized"],
      
    //}

  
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
    // {
    //   name: 'chromium',
    //   use: { ...devices['Desktop Chrome'] },
    // },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    {
    name: 'chrome',
  
     
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

