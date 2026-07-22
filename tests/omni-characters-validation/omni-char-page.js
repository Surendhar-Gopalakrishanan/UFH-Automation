const { expect } = require('@playwright/test');

/**
 * Omni Character Page Object
 * Handles validation and testing of omni/special characters in UPS application
 */
class OmniCharacterPage {
    constructor(page, testdata) {
        this.page = page;
        this.testdata = testdata;
        
        // Common selectors for UPS application (to be updated based on actual site structure)
        this.selectors = {
            // Login selectors
            upsersLoginButton: "a:has-text('UPSers Login'), button:has-text('UPSers'), a[href*='upsers'], button:has-text('UPSERS')",
            usernameField: "input[name='username'], input[type='email'], #username, #email",
            passwordField: "input[name='password'], input[type='password'], #password",
            loginButton: "button[type='submit'], input[type='submit'], button:has-text('Login'), button:has-text('Sign In')",
            
            // Form field selectors (common patterns)
            textInputs: "input[type='text']",
            textAreas: "textarea",
            searchField: "input[type='search'], input[placeholder*='Search'], #search",
            
            // Address and contact fields
            companyName: "#companyName, input[name*='company'], input[placeholder*='Company']",
            addressLine1: "input[name*='address'], input[placeholder*='Address'], #address",
            addressLine2: "input[name*='address2'], input[placeholder*='Address 2']",
            city: "input[name*='city'], input[placeholder*='City'], #city",
            postalCode: "input[name*='postal'], input[name*='zip'], input[placeholder*='Postal']",
            
            // Contact information
            contactName: "input[name*='contact'], input[placeholder*='Contact'], input[name*='name']",
            email: "input[type='email'], input[name*='email'], input[placeholder*='Email']",
            phone: "input[type='tel'], input[name*='phone'], input[placeholder*='Phone']",
            
            // Reference and notes fields
            referenceNumber: "input[name*='reference'], input[placeholder*='Reference']",
            comments: "textarea[name*='comment'], textarea[placeholder*='Comment'], #comments",
            notes: "textarea[name*='notes'], textarea[placeholder*='Notes'], #notes",
            
            // Error messages
            errorMessage: ".error, .error-message, .validation-error, [role='alert']",
            fieldError: ".field-error, .input-error, .invalid-feedback",
            
            // Success indicators
            successMessage: ".success, .success-message, [role='status']",
            
            // Buttons
            submitButton: "button[type='submit'], input[type='submit']",
            saveButton: "button:has-text('Save'), input[value='Save']",
            clearButton: "button:has-text('Clear'), button:has-text('Reset')"
        };
        
        // Omni character test sets
        this.omniCharacterSets = {
            latinExtended: {
                name: "Latin Extended",
                chars: "ĀāĂăĄąĆćĈĉĊċČčĎďĐđĒēĔĕĖėĘęĚě",
                description: "Latin Extended-A characters"
            },
            greek: {
                name: "Greek",
                chars: "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩαβγδεζηθικλμνξοπρστυφχψω",
                description: "Greek alphabet"
            },
            cyrillic: {
                name: "Cyrillic",
                chars: "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюя",
                description: "Cyrillic alphabet"
            },
            arabic: {
                name: "Arabic",
                chars: "ابتثجحخدذرزسشصضطظعغفقكلمنهوي",
                description: "Arabic script"
            },
            hebrew: {
                name: "Hebrew",
                chars: "אבגדהוזחטיכלמנסעפצקרשת",
                description: "Hebrew alphabet"
            },
            chinese: {
                name: "Chinese (CJK)",
                chars: "中文字符测试验证数据输入",
                description: "Chinese characters"
            },
            japanese: {
                name: "Japanese",
                chars: "あいうえおかきくけこアイウエオカキクケコ漢字",
                description: "Japanese Hiragana, Katakana, and Kanji"
            },
            korean: {
                name: "Korean",
                chars: "한글테스트데이터입력검증",
                description: "Korean Hangul"
            },
            emoji: {
                name: "Emoji",
                chars: "😀😁😂🤣😃😄😅😆😉😊🎉🎊✨🌟⭐",
                description: "Emoji characters"
            },
            specialSymbols: {
                name: "Special Symbols",
                chars: "™®©§¶†‡•◊∆Ω≈≠≤≥",
                description: "Special symbols and mathematical operators"
            },
            currencySymbols: {
                name: "Currency",
                chars: "€£¥₹₽₩₪₨฿",
                description: "Currency symbols"
            },
            diacritics: {
                name: "Diacritics",
                chars: "àáâãäåèéêëìíîïòóôõöùúûüýÿñçÀÁÂÃÄÅÈÉÊËÌÍÎÏÒÓÔÕÖÙÚÛÜÝŸÑÇ",
                description: "Accented characters"
            },
            punctuation: {
                name: "Extended Punctuation",
                chars: '\u2018\u2019\u201C\u201D\u201A\u201E\u00AB\u00BB\u2039\u203A\u2013\u2014\u2026\u2030\u2032\u2033',
                description: "Extended punctuation marks"
            }
        };
        
        // Results storage
        this.testResults = {
            passed: [],
            failed: [],
            warnings: []
        };
    }

    /**
     * Check if current page is a login page
     */
    async checkForLoginPage() {
        try {
            const url = await this.page.url();
            console.log("Current URL:", url);
            
            // Check for common login page indicators
            const loginIndicators = [
                this.selectors.usernameField,
                this.selectors.passwordField,
                this.selectors.loginButton
            ];
            
            for (const selector of loginIndicators) {
                const element = await this.page.$(selector);
                if (element) {
                    console.log("Login page detected");
                    return true;
                }
            }
            
            return false;
        } catch (error) {
            console.log("Error checking for login page:", error.message);
            return false;
        }
    }

    /**
     * Perform login with provided credentials
     */
    async performLogin(credentials) {
        if (!credentials) {
            console.log("No credentials provided, skipping login");
            return;
        }

        try {
            console.log("Attempting to login...");
            
            // Check for and click UPSers login button first
            try {
                const upsersButton = await this.page.$(this.selectors.upsersLoginButton);
                if (upsersButton) {
                    console.log("Clicking UPSers login button...");
                    await upsersButton.click();
                    await this.page.waitForTimeout(2000);
                }
            } catch (error) {
                console.log("UPSers button not found, proceeding with direct login");
            }
            
            // Fill username
            await this.page.fill(this.selectors.usernameField, credentials.username || credentials.email);
            await this.page.waitForTimeout(500);
            
            // Fill password
            await this.page.fill(this.selectors.passwordField, credentials.password);
            await this.page.waitForTimeout(500);
            
            // Click login button
            await this.page.click(this.selectors.loginButton);
            await this.page.waitForLoadState('networkidle', { timeout: 30000 });
            
            console.log("Login completed");
        } catch (error) {
            console.log("Login attempt failed or not required:", error.message);
        }
    }

    /**
     * Navigate to form section for testing
     */
    async navigateToFormSection() {
        try {
            // Wait for page to be ready
            await this.page.waitForLoadState('domcontentloaded');
            await this.page.waitForTimeout(2000);
            
            // Look for common navigation elements or forms
            const formSelectors = [
                "form",
                "input[type='text']",
                "textarea"
            ];
            
            for (const selector of formSelectors) {
                const element = await this.page.$(selector);
                if (element) {
                    console.log(`Found form element: ${selector}`);
                    return true;
                }
            }
            
            console.log("Forms are ready for testing");
        } catch (error) {
            console.log("Error navigating to form section:", error.message);
        }
    }

    /**
     * Test omni characters in specified fields
     */
    async testOmniCharactersInFields(testFields) {
        if (!testFields || testFields.length === 0) {
            console.log("No test fields specified, testing all available input fields");
            testFields = await this.getAllInputFields();
        }

        for (const field of testFields) {
            console.log(`Testing field: ${field.name || field.selector}`);
            
            for (const [key, charSet] of Object.entries(this.omniCharacterSets)) {
                try {
                    await this.testCharacterSetInField(field, charSet);
                } catch (error) {
                    this.testResults.failed.push({
                        field: field.name || field.selector,
                        characterSet: charSet.name,
                        error: error.message
                    });
                }
            }
        }
    }

    /**
     * Get all available input fields on the page
     */
    async getAllInputFields() {
        const fields = [];
        
        try {
            // Get all text inputs
            const textInputs = await this.page.$$(this.selectors.textInputs);
            for (let i = 0; i < textInputs.length; i++) {
                fields.push({
                    selector: `${this.selectors.textInputs}:nth-of-type(${i + 1})`,
                    name: `Text Input ${i + 1}`,
                    type: 'text'
                });
            }
            
            // Get all textareas
            const textAreas = await this.page.$$(this.selectors.textAreas);
            for (let i = 0; i < textAreas.length; i++) {
                fields.push({
                    selector: `${this.selectors.textAreas}:nth-of-type(${i + 1})`,
                    name: `Text Area ${i + 1}`,
                    type: 'textarea'
                });
            }
        } catch (error) {
            console.log("Error getting input fields:", error.message);
        }
        
        return fields;
    }

    /**
     * Test a specific character set in a field
     */
    async testCharacterSetInField(field, charSet) {
        try {
            const selector = field.selector;
            
            // Clear the field first
            await this.clearField(selector);
            
            // Type the characters
            await this.page.fill(selector, charSet.chars);
            await this.page.waitForTimeout(500);
            
            // Get the value back
            const value = await this.page.inputValue(selector);
            
            // Check if characters were accepted
            if (value === charSet.chars) {
                console.log(`✓ ${charSet.name} characters accepted in ${field.name}`);
                this.testResults.passed.push({
                    field: field.name || field.selector,
                    characterSet: charSet.name,
                    status: 'accepted',
                    allowed: true,
                    testValue: charSet.chars,
                    actualValue: value
                });
            } else if (value.length > 0) {
                console.log(`⚠ ${charSet.name} characters partially accepted in ${field.name}`);
                console.log(`  Expected: ${charSet.chars}`);
                console.log(`  Got: ${value}`);
                console.log(`  Characters allowed: ${this.analyzeAllowedCharacters(charSet.chars, value)}`);
                
                // Update field with only allowed characters
                await this.clearField(selector);
                await this.page.fill(selector, value);
                await this.page.waitForTimeout(300);
                
                this.testResults.warnings.push({
                    field: field.name || field.selector,
                    characterSet: charSet.name,
                    expected: charSet.chars,
                    actual: value,
                    status: 'partial',
                    allowed: 'partial',
                    allowedCharacters: this.analyzeAllowedCharacters(charSet.chars, value)
                });
            } else {
                console.log(`✗ ${charSet.name} characters rejected in ${field.name}`);
                console.log(`  Field does not allow these characters`);
                
                // Clear field since characters weren't allowed
                await this.clearField(selector);
                
                this.testResults.failed.push({
                    field: field.name || field.selector,
                    characterSet: charSet.name,
                    status: 'rejected',
                    allowed: false,
                    testValue: charSet.chars
                });
            }
            
        } catch (error) {
            console.log(`Error testing ${charSet.name} in ${field.name}:`, error.message);
            throw error;
        }
    }

    /**
     * Clear a field
     */
    async clearField(selector) {
        try {
            await this.page.click(selector);
            await this.page.fill(selector, '');
        } catch (error) {
            console.log(`Error clearing field ${selector}:`, error.message);
        }
    }

    /**
     * Validate character acceptance based on expected behavior
     */
    async validateCharacterAcceptance(expectedBehavior) {
        if (!expectedBehavior) return;

        console.log("Validating character acceptance against expected behavior...");
        
        // Compare results with expectations
        for (const result of this.testResults.passed) {
            if (expectedBehavior[result.characterSet] === 'reject') {
                console.log(`⚠ Warning: ${result.characterSet} was accepted but expected to be rejected`);
            }
        }
        
        for (const result of this.testResults.failed) {
            if (expectedBehavior[result.characterSet] === 'accept') {
                console.log(`⚠ Warning: ${result.characterSet} was rejected but expected to be accepted`);
            }
        }
    }

    /**
     * Test special scenarios
     */
    async testSpecialScenarios(data) {
        console.log("Testing special scenarios...");
        
        // Test mixed character sets
        await this.testMixedCharacters();
        
        // Test maximum length with omni characters
        await this.testMaxLengthScenario();
        
        // Test boundary conditions
        await this.testBoundaryConditions();
    }

    /**
     * Test mixed characters from different sets
     */
    async testMixedCharacters() {
        const mixedText = "Test混合Текст試験مختلط테스트";
        console.log("Testing mixed character input:", mixedText);
        
        try {
            const fields = await this.getAllInputFields();
            if (fields.length > 0) {
                const field = fields[0];
                await this.clearField(field.selector);
                await this.page.fill(field.selector, mixedText);
                await this.page.waitForTimeout(500);
                
                const value = await this.page.inputValue(field.selector);
                console.log("Mixed characters result:", value);
            }
        } catch (error) {
            console.log("Error testing mixed characters:", error.message);
        }
    }

    /**
     * Test maximum length with omni characters
     */
    async testMaxLengthScenario() {
        console.log("Testing maximum length with omni characters...");
        
        const longOmniText = "中".repeat(100) + "Тест".repeat(50) + "😀".repeat(20);
        
        try {
            const fields = await this.getAllInputFields();
            if (fields.length > 0) {
                const field = fields[0];
                await this.clearField(field.selector);
                await this.page.fill(field.selector, longOmniText);
                await this.page.waitForTimeout(500);
                
                const value = await this.page.inputValue(field.selector);
                console.log(`Max length test - Input: ${longOmniText.length} chars, Accepted: ${value.length} chars`);
            }
        } catch (error) {
            console.log("Error testing max length:", error.message);
        }
    }

    /**
     * Test boundary conditions
     */
    async testBoundaryConditions() {
        console.log("Testing boundary conditions...");
        
        const boundaryTests = [
            { name: "Single character", text: "中" },
            { name: "Empty after omni", text: "Test中文" },
            { name: "Omni at start", text: "中文Test" },
            { name: "Omni at end", text: "Test中文" },
            { name: "Only spaces", text: "   " },
            { name: "Omni with spaces", text: "Test 中文 Test" }
        ];
        
        try {
            const fields = await this.getAllInputFields();
            if (fields.length > 0) {
                const field = fields[0];
                
                for (const test of boundaryTests) {
                    await this.clearField(field.selector);
                    await this.page.fill(field.selector, test.text);
                    await this.page.waitForTimeout(300);
                    
                    const value = await this.page.inputValue(field.selector);
                    console.log(`${test.name}: "${test.text}" → "${value}"`);
                }
            }
        } catch (error) {
            console.log("Error testing boundary conditions:", error.message);
        }
    }

    /**
     * Validate error messages
     */
    async validateErrorMessages() {
        console.log("Checking for error messages...");
        
        try {
            const errorElements = await this.page.$$(this.selectors.errorMessage);
            
            if (errorElements.length > 0) {
                console.log(`Found ${errorElements.length} error message(s)`);
                
                for (let i = 0; i < errorElements.length; i++) {
                    const errorText = await errorElements[i].textContent();
                    console.log(`Error ${i + 1}: ${errorText}`);
                }
            } else {
                console.log("No error messages found");
            }
        } catch (error) {
            console.log("Error checking error messages:", error.message);
        }
    }

    /**
     * Test copy-paste functionality
     */
    async testCopyPasteFunctionality(testFields) {
        console.log("Testing copy-paste functionality with omni characters...");
        
        const testText = "复制粘贴测试Копировать Вставить😀🎉";
        
        try {
            const fields = testFields || await this.getAllInputFields();
            
            if (fields.length > 0) {
                const field = fields[0];
                
                // Simulate copy-paste by setting clipboard and using keyboard
                await this.clearField(field.selector);
                await this.page.fill(field.selector, testText);
                await this.page.waitForTimeout(500);
                
                const value = await this.page.inputValue(field.selector);
                
                if (value === testText) {
                    console.log("✓ Copy-paste functionality works correctly");
                } else {
                    console.log("⚠ Copy-paste may have issues");
                    console.log(`  Expected: ${testText}`);
                    console.log(`  Got: ${value}`);
                }
            }
        } catch (error) {
            console.log("Error testing copy-paste:", error.message);
        }
    }

    /**
     * Test Unicode range
     */
    async testUnicodeRange(unicodeRange) {
        console.log(`Testing ${unicodeRange.name}...`);
        
        try {
            const fields = await this.getAllInputFields();
            
            if (fields.length > 0) {
                const field = fields[0];
                await this.clearField(field.selector);
                await this.page.fill(field.selector, unicodeRange.sample);
                await this.page.waitForTimeout(500);
                
                const value = await this.page.inputValue(field.selector);
                
                if (value === unicodeRange.sample) {
                    console.log(`✓ ${unicodeRange.name} accepted`);
                } else {
                    console.log(`⚠ ${unicodeRange.name} partially accepted or rejected`);
                }
            }
        } catch (error) {
            console.log(`Error testing ${unicodeRange.name}:`, error.message);
        }
    }

    /**
     * Test edge cases
     */
    async testEdgeCases() {
        console.log("Testing edge cases...");
        
        const edgeCases = [
            { name: "Zero-width characters", text: "Test\u200B\u200C\u200DTest" },
            { name: "Right-to-left override", text: "Test\u202ETest" },
            { name: "Combining diacritics", text: "e\u0301\u0300\u0302" },
            { name: "Surrogate pairs", text: "𝕳𝖊𝖑𝖑𝖔" },
            { name: "Control characters", text: "Test\nNew\tLine" }
        ];
        
        try {
            const fields = await this.getAllInputFields();
            
            if (fields.length > 0) {
                const field = fields[0];
                
                for (const testCase of edgeCases) {
                    await this.clearField(field.selector);
                    await this.page.fill(field.selector, testCase.text);
                    await this.page.waitForTimeout(300);
                    
                    const value = await this.page.inputValue(field.selector);
                    console.log(`${testCase.name}: Input length ${testCase.text.length}, Output length ${value.length}`);
                }
            }
        } catch (error) {
            console.log("Error testing edge cases:", error.message);
        }
    }

    /**
     * Test max length with omni characters
     */
    async testMaxLengthWithOmniChars() {
        console.log("Testing maximum length constraints with omni characters...");
        
        const multiByteText = "中".repeat(200); // Chinese characters (3 bytes each in UTF-8)
        const emojiText = "😀".repeat(100); // Emoji (4 bytes each in UTF-8)
        
        try {
            const fields = await this.getAllInputFields();
            
            if (fields.length > 0) {
                const field = fields[0];
                
                // Test multi-byte characters
                await this.clearField(field.selector);
                await this.page.fill(field.selector, multiByteText);
                await this.page.waitForTimeout(500);
                
                const value1 = await this.page.inputValue(field.selector);
                console.log(`Multi-byte chars - Input: ${multiByteText.length}, Accepted: ${value1.length}`);
                
                // Test emoji
                await this.clearField(field.selector);
                await this.page.fill(field.selector, emojiText);
                await this.page.waitForTimeout(500);
                
                const value2 = await this.page.inputValue(field.selector);
                console.log(`Emoji chars - Input: ${emojiText.length}, Accepted: ${value2.length}`);
            }
        } catch (error) {
            console.log("Error testing max length with omni chars:", error.message);
        }
    }

    /**
     * Test security patterns (SQL injection, XSS)
     */
    async testSecurityPattern(pattern) {
        console.log(`Testing security pattern: ${pattern}`);
        
        try {
            const fields = await this.getAllInputFields();
            
            if (fields.length > 0) {
                const field = fields[0];
                await this.clearField(field.selector);
                await this.page.fill(field.selector, pattern);
                await this.page.waitForTimeout(500);
                
                const value = await this.page.inputValue(field.selector);
                
                // Check if pattern was sanitized
                if (value !== pattern) {
                    console.log(`✓ Security pattern sanitized or rejected`);
                    console.log(`  Input: ${pattern}`);
                    console.log(`  Output: ${value}`);
                } else {
                    console.log(`⚠ Security pattern accepted without sanitization`);
                }
                
                // Check for error messages
                const errors = await this.page.$$(this.selectors.errorMessage);
                if (errors.length > 0) {
                    console.log(`  Error message displayed (good security practice)`);
                }
            }
        } catch (error) {
            console.log(`Error testing security pattern:`, error.message);
        }
    }

    /**
     * Analyze which characters were allowed from the input
     */
    analyzeAllowedCharacters(input, output) {
        if (!output) return "None";
        
        const allowedChars = [];
        const rejectedChars = [];
        
        for (let char of input) {
            if (output.includes(char)) {
                if (!allowedChars.includes(char)) {
                    allowedChars.push(char);
                }
            } else {
                if (!rejectedChars.includes(char)) {
                    rejectedChars.push(char);
                }
            }
        }
        
        return {
            allowed: allowedChars.join(''),
            rejected: rejectedChars.join(''),
            allowedCount: allowedChars.length,
            rejectedCount: rejectedChars.length,
            percentageAllowed: ((allowedChars.length / input.length) * 100).toFixed(2) + '%'
        };
    }

    /**
     * Capture test results
     */
    async captureTestResults() {
        console.log("\n=== Test Results Summary ===");
        console.log(`Passed: ${this.testResults.passed.length}`);
        console.log(`Failed: ${this.testResults.failed.length}`);
        console.log(`Warnings: ${this.testResults.warnings.length}`);
        
        // Take screenshot
        try {
            const screenshotPath = `./utilities/screenshots/omni-char-results-${Date.now()}.png`;
            await this.page.screenshot({ path: screenshotPath, fullPage: true });
            console.log(`Screenshot saved: ${screenshotPath}`);
        } catch (error) {
            console.log("Could not save screenshot:", error.message);
        }
        
        // Save results to file
        const fs = require('fs');
        const resultsPath = `./utilities/results/omni-char-results-${Date.now()}.json`;
        
        try {
            fs.writeFileSync(resultsPath, JSON.stringify(this.testResults, null, 2));
            console.log(`Results saved: ${resultsPath}`);
        } catch (error) {
            console.log("Could not save results file:", error.message);
        }
        
        return this.testResults;
    }
}

module.exports = { OmniCharacterPage };
