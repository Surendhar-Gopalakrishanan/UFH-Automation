/**
 * Login Helper Utility
 * Provides environment-aware login functions for all user types:
 *   Sales, Pricing, Upsers, Lasso, Delegator, Delegate, Guest
 *
 * Supported environments: QA | UAT (default: QA)
 * Override via ENV_TYPE env variable:  ENV_TYPE=UAT npx playwright test ...
 */

const ENV_URLS = {
  QA:  'https://scsappsqa.ups.com/forwardinghub/us/en',
  UAT: 'https://scsappsuat.ups.com/forwardinghub/us/en',
};

const ENV = (process.env.ENV_TYPE || 'QA').toUpperCase();
const BASE_URL = ENV_URLS[ENV] || ENV_URLS.QA;

// ─── Selectors (aligned with login-page-tags.js) ────────────────────────────
const SEL = {
  // UPSers / SSO flow  – exact selectors from login-page-tags.js
  upserLoginBtn:   '//*[@id="ups-headerWrap"]/div[2]/div/span[3]/a',
  upserLoginBtnAlt: '//*[@class="upsscs-webLink"]',
  emailInput:      '//*[@id="i0116"]',
  nextBtn:         '#idSIButton9',
  usePasswordLink: '//*[@id="redirectToIdpLink"]',
  workTileBtn:     '//*[@id="aadTileTitle"]',
  passwordInput:   '#passwordInput',
  submitBtn:       '#submitButton',

  // Lasso / Delegate flow – exact selectors from login-page-tags.js
  lassoLoginBtn:   '//*[@class="upsgff-cta_link upsgff-login"]',
  lassoEmail:      '//*[@id="username"]',
  lassoContinue:   '//*[contains(text(),\'Continue\')]',
  lassoPwd:        '//*[@id="pwd"]',
  lassoSubmit:     '//*[@id="submitBtn"]',

  // Common
  cookieBanner:    'div#onetrust-close-btn-container',
};

// ─── Credentials per role ─────────────────────────────────────────────────────
const USERS = {
  Sales: {
    username: process.env.SALES_USERNAME || 'cw000012915@ups.com',
    password: process.env.SALES_PASSWORD || 'surendharUPS@1703',
    flow: 'upser',
  },
  Pricing: {
    username: process.env.PRICING_USERNAME || 'gd000011073@ups.com',
    password: process.env.PRICING_PASSWORD || 'Sapient@123456789',
    flow: 'upser',
  },
  Upsers: {
    username: process.env.UPSERS_USERNAME || 'gd000008780@ups.com',
    password: process.env.UPSERS_PASSWORD || 'SareHome@9871',
    flow: 'upser',
  },
  Lasso: {
    username: process.env.LASSO_USERNAME || 'ufhautomation1',
    password: process.env.LASSO_PASSWORD || 'Hellouser@123',
    flow: 'lasso',
  },
  Delegator: {
    username: process.env.DELEGATOR_USERNAME || 'amritajha',
    password: process.env.DELEGATOR_PASSWORD || 'Helloamrita@123',
    flow: 'lasso',
  },
  Delegate: {
    username: process.env.DELEGATE_USERNAME || 'ufhautomation1',
    password: process.env.DELEGATE_PASSWORD || 'Hello@123',
    flow: 'lasso',
  },
  Guest: {
    username: '',
    password: '',
    flow: 'guest',
  },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
async function dismissCookieBanner(page) {
  try {
    const banner = page.locator(SEL.cookieBanner);
    if (await banner.isVisible({ timeout: 3000 })) {
      await banner.click();
    }
  } catch (_) { /* banner may not appear */ }
}

async function waitAndClick(page, selector, timeout = 15000) {
  await page.waitForSelector(selector, { timeout });
  await page.locator(selector).first().click();
}

async function waitAndFill(page, selector, value, timeout = 15000) {
  await page.waitForSelector(selector, { timeout });
  await page.locator(selector).first().fill(value);
}

// ─── UPSers / SSO Login Flow (mirrors login-page-tags.js exactly) ───────────
async function clickUpserLoginButton(page) {
  // Try primary selector first, fall back to alternate and text-based
  const selectors = [
    SEL.upserLoginBtn,
    SEL.upserLoginBtnAlt,
    "//a[contains(text(),'UPSers Employee Login')]",
    "//a[contains(text(),'UPS Employee Login')]",
    "//span[contains(@class,'upsscs-webLink')]/a",
  ];
  for (const sel of selectors) {
    try {
      const el = page.locator(sel).first();
      await el.waitFor({ state: 'visible', timeout: 8000 });
      await el.click();
      console.log(`DEBUG: UPSers login button clicked with selector: ${sel}`);
      return;
    } catch (_) {
      console.log(`DEBUG: selector not found: ${sel}`);
    }
  }
  throw new Error('UPSers Employee Login button not found on page. Current URL: ' + page.url());
}

async function loginAsUpser(page, username, password) {
  await clickUpserLoginButton(page);
  await page.locator(SEL.emailInput).click();
  await page.locator(SEL.emailInput).fill(username);
  await waitAndClick(page, SEL.nextBtn);

  // 5-second wait to allow SSO redirect to settle (same as login-page-tags.js)
  await page.waitForTimeout(5000);

  // Handle "Use your password instead" link
  if (await page.locator(SEL.usePasswordLink).isVisible().catch(() => false)) {
    await page.locator(SEL.usePasswordLink).click();
  }

  // Handle work-account tile
  if (await page.locator(SEL.workTileBtn).isVisible().catch(() => false)) {
    await page.locator(SEL.workTileBtn).click();
    await page.locator(SEL.passwordInput).click();
    await page.locator(SEL.passwordInput).fill(password);
    await waitAndClick(page, SEL.submitBtn);
  } else {
    await page.locator(SEL.passwordInput).click();
    await page.locator(SEL.passwordInput).fill(password);
    await waitAndClick(page, SEL.submitBtn);
  }
}

// ─── Lasso / External-User Login Flow (mirrors login-page-tags.js) ──────────
async function loginAsLasso(page, username, password) {
  await waitAndClick(page, SEL.lassoLoginBtn);
  await page.locator(SEL.lassoEmail).click();
  await page.locator(SEL.lassoEmail).fill(username);
  await waitAndClick(page, SEL.lassoContinue);
  await page.locator(SEL.lassoPwd).click();
  await page.locator(SEL.lassoPwd).fill(password);
  await waitAndClick(page, SEL.lassoSubmit);
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Get the base URL for the currently active environment.
 * @returns {string}
 */
function getBaseUrl() {
  return BASE_URL;
}

/**
 * Get the current environment label ('QA' | 'UAT').
 * @returns {string}
 */
function getEnv() {
  return ENV;
}

/**
 * Get credentials for a given role.
 * @param {'Sales'|'Pricing'|'Upsers'|'Lasso'|'Delegator'|'Delegate'|'Guest'} role
 * @returns {{ username: string, password: string, flow: string }}
 */
function getCredentials(role) {
  const creds = USERS[role];
  if (!creds) throw new Error(`Unknown role: "${role}". Valid roles: ${Object.keys(USERS).join(', ')}`);
  return creds;
}

/**
 * Navigate to a specific path on the active environment and dismiss the cookie banner.
 * @param {import('@playwright/test').Page} page
 * @param {string} [path='/index']   - relative path after the locale segment
 */
async function navigateTo(page, path = '/index') {
  const url = `${BASE_URL}${path}`;
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await dismissCookieBanner(page);
}

/**
 * Log in using a specific role.  Automatically picks the correct auth flow
 * and navigates to the home page before logging in.
 *
 * @param {import('@playwright/test').Page} page
 * @param {'Sales'|'Pricing'|'Upsers'|'Lasso'|'Delegator'|'Delegate'|'Guest'} role
 * @param {string} [landingPath]  - optional URL path to land on after login
 */
async function loginAs(page, role, landingPath = '/index') {
  const creds = getCredentials(role);

  if (creds.flow === 'guest') {
    await navigateTo(page, landingPath);
    return;
  }

  // Navigate to the home/index page — this guarantees the UPSers Employee Login
  // button is present in the #ups-headerWrap header.
  // (The preferences URL can redirect unauthenticated users straight to Microsoft
  //  SSO, bypassing the header entirely and breaking the button click.)
  const homeUrl = `${BASE_URL}/index`;
  console.log(`DEBUG: Navigating to home page for login: ${homeUrl}`);
  await page.goto(homeUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
  // Wait a bit for the header/JS to fully render
  await page.waitForTimeout(3000);
  await dismissCookieBanner(page);
  console.log(`DEBUG: Home page loaded, current URL: ${page.url()}`);

  if (creds.flow === 'upser') {
    await loginAsUpser(page, creds.username, creds.password);
  } else if (creds.flow === 'lasso') {
    await loginAsLasso(page, creds.username, creds.password);
  }

  // After login redirect, go to the desired landing path
  if (landingPath && landingPath !== '/index') {
    await navigateTo(page, landingPath);
  } else {
    await dismissCookieBanner(page);
  }
}

/**
 * Log in using raw credentials and an explicit flow type.
 * Useful when overriding credentials without updating USERS table.
 *
 * @param {import('@playwright/test').Page} page
 * @param {{ username: string, password: string, flow: 'upser'|'lasso'|'guest' }} creds
 * @param {string} [landingPath]
 */
async function loginWithCreds(page, creds, landingPath = '/index') {
  if (creds.flow === 'guest') {
    await navigateTo(page, landingPath);
    return;
  }

  await navigateTo(page, '/index');

  if (creds.flow === 'upser') {
    await loginAsUpser(page, creds.username, creds.password);
  } else if (creds.flow === 'lasso') {
    await loginAsLasso(page, creds.username, creds.password);
  }

  if (landingPath && landingPath !== '/index') {
    await navigateTo(page, landingPath);
  } else {
    await dismissCookieBanner(page);
  }
}

module.exports = {
  getBaseUrl,
  getEnv,
  getCredentials,
  navigateTo,
  loginAs,
  loginWithCreds,
  USERS,
  ENV,
  BASE_URL,
};
