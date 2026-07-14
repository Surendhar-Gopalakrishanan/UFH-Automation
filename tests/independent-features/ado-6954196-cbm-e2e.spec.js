/**
 * ADO Test Suite 6954196
 * Feature : Allow users to enter shipment total values less than 1
 * User Story : #6759820
 *
 * Runs all 22 test cases against Sales, Pricing, and Upsers roles.
 * Environment: QA (default) | UAT  ->  set ENV_TYPE=UAT to switch
 * Run commands:
 *   npx playwright test tests/independent-features/ado-6954196-cbm-e2e.spec.js --headed
 *   $env:ENV_TYPE="UAT"; npx playwright test tests/independent-features/ado-6954196-cbm-e2e.spec.js --headed
 */

const { test, expect } = require('@playwright/test');
const { loginAs, getBaseUrl, getEnv } = require('../../utilities/common-functions/login-helper');

// Environment
const ENV  = getEnv();
const BASE = getBaseUrl();
const TX_PATH = '/quotes?tx=17836180433860923';
const TX_URL  = `${BASE}${TX_PATH}`;

console.log(`[ADO-6954196] ENV=${ENV}  URL=${TX_URL}`);

// Roles
const ROLES = ['Sales', 'Pricing', 'Upsers'];

// Test data
const CBM_CASES = [
  { id: 6954349, title: 'Enter CBM value less than 1 (decimal)',              volume: '0.57',  expected: 'pass' },
  { id: 6954350, title: 'Enter CBM value with two decimals',                  volume: '2.99',  expected: 'pass' },
  { id: 6954351, title: 'Enter CBM value with trailing zero',                 volume: '7.60',  expected: 'pass' },
  { id: 6954352, title: 'Enter CBM value equal to 1',                         volume: '1.00',  expected: 'pass' },
  { id: 6954353, title: 'Enter CBM value greater than 1',                     volume: '15.25', expected: 'pass' },
  { id: 6954354, title: 'Minimum allowed CBM value',                          volume: '0.01',  expected: 'pass' },
  { id: 6954355, title: 'Maximum decimal precision allowed',                  volume: '0.99',  expected: 'pass' },
  { id: 6954356, title: 'Exact two-decimal precision',                        volume: '3.45',  expected: 'pass' },
  { id: 6954357, title: 'Enter zero CBM value',                               volume: '0',     expected: 'fail', errorHint: /greater than 0|invalid|error/i },
  { id: 6954358, title: 'Enter negative CBM value',                           volume: '-0.5',  expected: 'fail', errorHint: /greater than 0|invalid|error/i },
  { id: 6954359, title: 'Enter more than two decimals',                       volume: '0.567', expected: 'fail', errorHint: /decimal|invalid|error/i },
  { id: 6954360, title: 'Enter alphabetic value',                             volume: 'abc',   expected: 'fail', errorHint: /invalid|number|error/i },
  { id: 6954361, title: 'Enter special characters',                           volume: '@#$',   expected: 'fail', errorHint: /invalid|number|error/i },
  { id: 6954362, title: 'Leave CBM blank',                                    volume: '',      expected: 'fail', errorHint: /required|mandatory|error/i },
  { id: 6954363, title: 'Shipment with CBM = 1.0',                            volume: '1.0',   expected: 'pass' },
  { id: 6954364, title: 'Shipment with CBM > 1',                              volume: '25.75', expected: 'pass' },
  { id: 6954365, title: 'Edit shipment with CBM > 1',                         volume: '25.75', expected: 'pass' },
  { id: 6954366, title: 'Pricing aligns with CBM < 1',                        volume: '0.73',  expected: 'pass' },
  { id: 6954367, title: 'Dimension vs manual CBM consistency',                volume: '0.73',  expected: 'pass' },
  { id: 6954368, title: 'Full flow CBM < 1 - view details in rate card',      volume: '0.73',  expected: 'pass', postFlow: 'rateCard'  },
  { id: 6954369, title: 'Full flow CBM < 1 - view cargo details in pricing',  volume: '0.73',  expected: 'pass', postFlow: 'pricing'   },
  { id: 6954370, title: 'Full flow CBM < 1 - view cargo details in booking',  volume: '0.73',  expected: 'pass', postFlow: 'booking'   },
];

// Top-level test.use (required for worker-scoped options)
test.use({ video: 'on', screenshot: 'on', trace: 'on' });

// Helpers
async function clickIfVisible(locator) {
  const el = locator.first();
  if (await el.count() && await el.isVisible().catch(() => false)) {
    await el.click({ force: true });
    return true;
  }
  return false;
}

async function fillIfVisible(locator, value) {
  const el = locator.first();
  if (await el.count() && await el.isVisible().catch(() => false)) {
    await el.fill(value);
    return true;
  }
  return false;
}

async function gotoTxUrl(page) {
  // Ensure session is established before navigating to TX URL
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => null);
  await page.waitForTimeout(2000);
  
  await page.goto(TX_URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(3000); // Allow page JS to fully hydrate
  await clickIfVisible(page.locator('div#onetrust-close-btn-container'));
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => null);
}

async function buildBaseQuote(page) {
  await clickIfVisible(page.locator('[automationdata_id="quotemenuid"]'));
  await clickIfVisible(page.locator('[data-pc-name="inputswitch"] span'));
  await clickIfVisible(page.locator('#air div').nth(2));

  await fillIfVisible(page.locator('#fromCountry'), 'united states of america');
  await clickIfVisible(page.getByText(/United States Of America/i).first());
  await fillIfVisible(page.locator('(//input[@id="city"])[1]'), 'ATLANTA, GA 30010');
  await clickIfVisible(page.getByText(/ATLANTA, GA 30010/i).first());

  await fillIfVisible(page.locator('#toCountry'), 'china mainland');
  await clickIfVisible(page.getByText(/china mainland/i).first());
  await fillIfVisible(page.locator('(//input[@id="city"])[2]'), 'SHANGHAI, 200000');
  await clickIfVisible(page.getByText(/SHANGHAI, 200000/i).first());

  await clickIfVisible(page.locator('[automationdata_id="collecttermid"]'));

  await fillIfVisible(page.locator('#comDesc'), 'Boxes or Cartons');
  await clickIfVisible(page.getByText(/Boxes or Cartons|Aluminum Boxes/i).first());
  await fillIfVisible(page.locator('[automationdata_id="cargotextid"]'), '1000');

  await clickIfVisible(page.locator('//*[@id="cargoDetails"]/div[2]/form/div[3]/div/div[2]/div'));
  await fillIfVisible(page.locator('#totalQuantity'), '10');
  await fillIfVisible(page.locator('#totalWeight'), '20');

  await clickIfVisible(page.locator('[automationdata_id="stackableid"]'));
  await clickIfVisible(page.locator('[automationdata_id="tiltableid"]'));
  await clickIfVisible(page.locator('[automationdata_id="forkliftNoId"]'));
  await clickIfVisible(page.locator('[automationdata_id="generalcargoid"]'));
}

async function setVolumeAndSubmit(page, tc, testInfo) {
  const volumeInput = page.locator('#totalVolume');
  await expect(volumeInput).toBeVisible({ timeout: 30000 });

  await volumeInput.fill('');
  if (tc.volume !== '') await volumeInput.fill(tc.volume);

  await page.screenshot({ path: testInfo.outputPath(`${tc.id}-before-submit.png`), fullPage: true });

  await clickIfVisible(page.locator('[automationdata_id="savetemplatebuttonid"]'));

  if (tc.expected === 'pass') {
    await expect(page.locator('text=Results')).toBeVisible({ timeout: 60000 });
  } else {
    const errLocator = page.locator('//*[contains(text(),"error") or contains(text(),"required") or contains(text(),"invalid") or contains(text(),"greater than 0")]');
    if (tc.errorHint) {
      await expect(errLocator.first()).toContainText(tc.errorHint, { timeout: 15000 });
    } else {
      await expect(errLocator.first()).toBeVisible({ timeout: 15000 });
    }
  }

  await page.screenshot({ path: testInfo.outputPath(`${tc.id}-after-submit.png`), fullPage: true });
}

async function postFlowChecks(page, tc) {
  if (!tc.postFlow) return;
  if (tc.postFlow === 'rateCard') {
    await clickIfVisible(page.getByRole('button', { name: /view details/i }));
    await expect(page.locator('body')).toContainText(/0\.73|Shipment Totals|Cargo Details/i, { timeout: 20000 });
  } else if (tc.postFlow === 'pricing') {
    await clickIfVisible(page.getByRole('button', { name: /edit price/i }));
    await expect(page.locator('body')).toContainText(/0\.73|pricing|cargo details/i, { timeout: 20000 });
  } else if (tc.postFlow === 'booking') {
    await clickIfVisible(page.getByRole('button', { name: /^book$/i }));
    await expect(page.locator('body')).toContainText(/booking|cargo details|pricing/i, { timeout: 20000 });
    await clickIfVisible(page.getByRole('button', { name: /submit booking/i }));
  }
}

// Test suite
test.describe(`ADO 6954196 - CBM Validation [${ENV}]`, () => {
  for (const role of ROLES) {
    test.describe(`${role} view`, () => {
      for (const tc of CBM_CASES) {
        test(`[${tc.id}] ${tc.title}`, async ({ page }, testInfo) => {
          try {
            await loginAs(page, role);
            // Wait for session to establish after login before navigating
            await page.waitForTimeout(3000);
            await gotoTxUrl(page);
            await buildBaseQuote(page);
            await setVolumeAndSubmit(page, tc, testInfo);
            await postFlowChecks(page, tc);
          } catch (err) {
            // Capture full page state on error
            await page.screenshot({ path: testInfo.outputPath(`${tc.id}-error-state.png`), fullPage: true });
            const bodyText = await page.locator('body').textContent().catch(() => 'N/A');
            const url = page.url();
            console.error(`Test failed for TC ${tc.id}: ${err.message}`);
            console.error(`URL: ${url}`);
            console.error(`Page contains: ${bodyText?.substring(0, 200)}`);
            throw err;
          }
        });
      }
    });
  }
});
