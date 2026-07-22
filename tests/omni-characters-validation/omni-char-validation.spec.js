const { test, expect } = require('@playwright/test');
const { OmniCharacterPage } = require('./omni-char-page');

const testDataOmni = JSON.parse(JSON.stringify(require('../../tests/omni-characters-validation/omni-char-test-data.json')));

// Test configuration for scsappsuat.ups.com
const testConfig = {
  baseURL: "https://scsappsuat.ups.com",
  timeout: 60000
};

// Define omni character validation tests
testDataOmni.forEach((data) => {
  test(`Omni Characters Validation - ${data.testCase} - ${data.characterType}`, async ({ page }) => {
    console.log("Running test case:", data.testCase, "for character type:", data.characterType);

    // Initialize page object
    const omniCharPage = new OmniCharacterPage(page, data);

    try {
      // Step 1: Navigate to UPS application
      console.log("Step 1: Navigating to UPS application...");
      await page.goto(testConfig.baseURL);
      await page.waitForTimeout(3000);

      // Step 2: Handle login if login page appears
      console.log("Step 2: Checking for login page...");
      const isLoginPage = await omniCharPage.checkForLoginPage();
      if (isLoginPage) {
        await omniCharPage.performLogin(data.credentials);
      }

      // Step 3: Navigate to form/search section
      console.log("Step 3: Navigating to input forms...");
      await omniCharPage.navigateToFormSection();

      // Step 4: Test omni characters in input fields
      console.log("Step 4: Testing omni characters in input fields...");
      await omniCharPage.testOmniCharactersInFields(data.testFields);

      // Step 5: Validate character acceptance
      console.log("Step 5: Validating character acceptance...");
      await omniCharPage.validateCharacterAcceptance(data.expectedBehavior);

      // Step 6: Test special scenarios
      console.log("Step 6: Testing special scenarios...");
      await omniCharPage.testSpecialScenarios(data);

      // Step 7: Validate error messages
      console.log("Step 7: Validating error messages for invalid characters...");
      await omniCharPage.validateErrorMessages();

      // Step 8: Test copy-paste functionality with omni characters
      console.log("Step 8: Testing copy-paste functionality...");
      await omniCharPage.testCopyPasteFunctionality(data.testFields);

      // Step 9: Capture results
      console.log("Step 9: Capturing validation results...");
      await omniCharPage.captureTestResults();

      console.log(`✓ Test case ${data.testCase} completed successfully`);

    } catch (error) {
      console.error(`✗ Test case ${data.testCase} failed:`, error.message);
      
      // Capture screenshot on failure
      const screenshotPath = `./utilities/screenshots/omni-char-failure-${data.testCase}-${Date.now()}.png`;
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`Screenshot saved: ${screenshotPath}`);
      
      throw error;
    }
  });
});

// Additional test for comprehensive omni character validation
test('Comprehensive Omni Character Validation - All Input Fields', async ({ page }) => {
  console.log("Running comprehensive omni character validation test...");

  const omniCharPage = new OmniCharacterPage(page, {});

  try {
    // Navigate to application
    await page.goto(testConfig.baseURL);
    await page.waitForTimeout(3000);

    // Test all Unicode ranges
    const unicodeRanges = [
      { name: 'Latin Extended-A', range: '\u0100-\u017F', sample: 'ĀāĂăĄą' },
      { name: 'Latin Extended-B', range: '\u0180-\u024F', sample: 'ƀƁƂƃƄ' },
      { name: 'Greek and Coptic', range: '\u0370-\u03FF', sample: 'ΑΒΓΔΕΖΗΘαβγδεζηθ' },
      { name: 'Cyrillic', range: '\u0400-\u04FF', sample: 'АБВГДЕЖЗабвгдежз' },
      { name: 'Arabic', range: '\u0600-\u06FF', sample: 'ابتثجحخد' },
      { name: 'Chinese (CJK)', range: '\u4E00-\u9FFF', sample: '中文字符测试' },
      { name: 'Japanese Hiragana', range: '\u3040-\u309F', sample: 'あいうえおかきく' },
      { name: 'Japanese Katakana', range: '\u30A0-\u30FF', sample: 'アイウエオカキク' },
      { name: 'Emoji', range: '\u1F300-\u1F9FF', sample: '😀😁😂🎉🎊' },
      { name: 'Mathematical Symbols', range: '\u2200-\u22FF', sample: '∀∂∃∄∅∆∇∈∉' },
      { name: 'Currency Symbols', range: '\u20A0-\u20CF', sample: '€£¥₹₽' }
    ];

    console.log("Testing Unicode character ranges...");
    for (const unicodeRange of unicodeRanges) {
      console.log(`Testing ${unicodeRange.name}: ${unicodeRange.sample}`);
      await omniCharPage.testUnicodeRange(unicodeRange);
      await page.waitForTimeout(1000);
    }

    // Test edge cases
    console.log("Testing edge cases...");
    await omniCharPage.testEdgeCases();

    // Test max length with omni characters
    console.log("Testing max length with omni characters...");
    await omniCharPage.testMaxLengthWithOmniChars();

    console.log("✓ Comprehensive omni character validation completed successfully");
} catch (error) {
    console.error("✗ Comprehensive validation failed:", error.message);
    const screenshotPath = `./utilities/screenshots/omni-char-comprehensive-failure-${Date.now()}.png`;
    await page.screenshot({ path: screenshotPath, fullPage: true });
    throw error;
  }
});

// Test for security validation - SQL injection with omni characters
test('Security Validation - Omni Characters SQL Injection Prevention', async ({ page }) => {
  console.log("Running security validation test...");

  const omniCharPage = new OmniCharacterPage(page, {});

  try {
    await page.goto(testConfig.baseURL);
    await page.waitForTimeout(3000);

    // Test SQL injection patterns with omni characters
    const sqlInjectionPatterns = [
      "' OR '1'='1",
      "'; DROP TABLE users; --",
      "中文' OR '1'='1",
      "Αρχή' OR 'α'='α",
      "Привет'; DELETE FROM data; --"
    ];

    console.log("Testing SQL injection prevention with omni characters...");
    for (const pattern of sqlInjectionPatterns) {
      await omniCharPage.testSecurityPattern(pattern);
      await page.waitForTimeout(500);
    }

    // Test XSS patterns with omni characters
    const xssPatterns = [
      "<script>alert('中文')</script>",
      "<img src=x onerror=alert('Привет')>",
      "javascript:alert('Ελληνικά')"
    ];

    console.log("Testing XSS prevention with omni characters...");
    for (const pattern of xssPatterns) {
      await omniCharPage.testSecurityPattern(pattern);
      await page.waitForTimeout(500);
    }

    console.log("✓ Security validation completed successfully");

  } catch (error) {
    console.error("✗ Security validation failed:", error.message);
    throw error;
  }
});
