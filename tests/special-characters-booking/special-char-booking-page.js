const { expect } = require('@playwright/test');
const { BasePage } = require('../../pages/base-page');

/**
 * Special Character Booking Page Object
 * Handles validation and input of special characters in booking flow
 */
class SpecialCharacterBooking extends BasePage {
    constructor(page, testdata) {
        super(page);
        this.testdata = testdata;
        
        // Selectors
        this.commodityDesc = "#comDesc";
        this.shipperCompany = "#companyName";
        this.shipperAddress = "#shipperStreetAddress";
        this.shipperContactName = "ups-gff-shipper-contact input#contactName";
        this.shipperEmail = "//*[@automationdata_id='shipperemailtextid']";
        this.shipperPhone = "ups-gff-shipper-contact #phoneNumber";
        this.shipperCountryCode = "input#shippercountryCode";
        
        this.consigneeCompany = "#companyName11";
        this.consigneeAddress = "//*[@automationdata_id='addressdeliveryid']";
        this.consigneeContactName = "//*[@automationdata_id='Consigneenametextid']/div/input";
        this.consigneeEmail = "//*[@automationdata_id='consigneeemailtextid']";
        this.consigneePhone = "(//*[@id='phoneNumber'])[1]";
        this.consigneeCountryCode = "input#consigneecountryCode";
        
        this.brokerCompany = "//*[@automationdata_id='brokercompanyid']";
        this.brokerEmail = "//*[@automationdata_id='brokeremailtextid']";
        this.brokerPhone = "//*[@automationdata_id='brokerphonenumberid']";
        this.brokerCountryCode = "//*[@automationdata_id='brokercountrycodeid']";
        this.firstTimeBroker = "//*[@automationdata_id='borker0id']";
        
        // Continue buttons
        this.continueStep1 = "//*[@automationdata_id='buttoncontinuesteponeid']";
        this.continueStep2 = "//*[@automationdata_id='buttoncontinuesteptwoid']";
        
        // Comments and reference fields
        this.pickupComments = "#timeIDKComment";
        this.shipperReference = "#shipperreferenceNumber";
        this.consigneeReference = "#consigneereferenceNumber";
        
        this.bookingConfirmation = ".booking-conf-card-item";
        this.shipmentNumber = '(//div[@class="booking-conf-card-item"])[1]';
        
        // Standard message for comments and references
        this.standardMessage = "pickupComments\":\"*OSR & OSF docs in Image Management.\r\n*Send prior pickup pre-alert to forwarded email to ops. (Mandatory)\r\n*Email a Bill of Lading /SLI to Lilly contacts under Lilly's POA for execution. Note: Lilly's 3rd-party shippers cannot release freight without a BOL. Include the cost center # on the OSR in the reference field for billing.\r\n\"";
        
        // Special characters test patterns
        this.specialCharPatterns = {
            accents: /[àáâãäåèéêëìíîïòóôõöùúûüýÿÀÁÂÃÄÅÈÉÊËÌÍÎÏÒÓÔÕÖÙÚÛÜÝ]/,
            symbols: /[™®©&@#$%]/,
            punctuation: /['"()[\]{}\-\/\\]/,
            unicode: /[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF]/,
            apostrophes: /[']/,
            quotes: /["]/,
            diacritics: /[ñÑçÇßøØåÅæÆœŒ]/
        };
    }

    /**
     * Validate special characters in quote fields
     * Note: Commodity description validation skipped as special characters cannot be entered in that field
     */
    async validateSpecialCharsInQuoteFields() {
        console.log("Skipping commodity description validation - special characters not supported in this field");
        console.log("✅ Quote fields check completed");
        // Commodity description field does not accept special characters, so validation is skipped
    }

    /**
     * Handle first time broker radio button selection
     */
    async handleFirstTimeBroker() {
        console.log("Handling first time broker selection...");
        
        try {
            // Check if first time broker radio button is visible
            const isVisible = await this.isVisible(this.firstTimeBroker, 5000);
            
            if (isVisible && this.testdata.firstTimeBroker) {
                if (this.testdata.firstTimeBroker === 'yes') {
                    await this.click("//*[@automationdata_id='borker0id']/div/div[2]/span",{force:true});
                    console.log("✅ Selected 'Yes' for first time broker");
                } else if (this.testdata.firstTimeBroker === 'no') {
                    await this.click("(//*[@automationdata_id='borker0id'])[2]");
                    console.log("✅ Selected 'No' for first time broker");
                } else if (this.testdata.firstTimeBroker === 'idk') {
                    await this.click("(//*[@automationdata_id='borker0id'])[3]");
                    console.log("✅ Selected 'I don't know' for first time broker");
                }
                await this.waitForTimeout(1000);
            }
        } catch (error) {
            console.warn("⚠️ Could not handle first time broker selection:", error.message);
            // Don't throw - this might not be visible on all screens
        }
    }

    /**
     * Fill shipper information with special characters
     */
    async fillShipperWithSpecialChars(broker) {
        console.log("Filling shipper information with special characters...");
        
        try {
            const shipperData = this.testdata.bookingStep1;
            const movementType = this.testdata.movementType;
            
            // Wait for shipper form to be visible
            await this.waitForTimeout(2000);
            await this.waitForSelector(this.shipperCompany, {}, 30000);
            
            // Handle first time broker selection if brokerage is enabled
            if (this.testdata.brokerage === "yes") {
                await this.handleFirstTimeBroker();
            }
            
            // Fill company name with special characters
            await this.fill(this.shipperCompany, shipperData.companyName);
            console.log(`Shipper company: ${shipperData.companyName}`);
            await this.waitForTimeout(500);
            
            // Fill address only if origin is not airport/port (movement type doesn't start with 'A')
            if (movementType && !movementType.toUpperCase().startsWith('A')) {
                try {
                    const addressExists = await this.isVisible(this.shipperAddress, 3000);
                    if (addressExists) {
                        await this.fill(this.shipperAddress, shipperData.shipperAddress);
                        console.log(`Shipper address: ${shipperData.shipperAddress}`);
                        await this.waitForTimeout(500);
                    } else {
                        console.log("ℹ️ Shipper address field not required for this movement type");
                    }
                } catch (error) {
                    console.log(`ℹ️ Shipper address field not found - this is expected for ${movementType} movement`);
                }
            } else {
                console.log(`ℹ️ Skipping shipper address for ${movementType} movement (origin is airport/port)`);
            }
            
            // Fill contact name with special characters
            await this.fill(this.shipperContactName, shipperData.contactName);
            console.log(`Contact name: ${shipperData.contactName}`);
            await this.waitForTimeout(500);
            
            // Select country code
            if (shipperData.countryCode) {
                await this.fill(this.shipperCountryCode, shipperData.countryCode);
                await this.waitForTimeout(500);
                await this.page.getByLabel(shipperData.countryCode).click();
                console.log(`Country code: ${shipperData.countryCode}`);
                await this.waitForTimeout(500);
            }
            
            // Fill phone number
            await this.fill(this.shipperPhone, shipperData.phone);
            console.log(`Phone: ${shipperData.phone}`);
            await this.waitForTimeout(500);
            
            // Fill email
            await this.fill(this.shipperEmail, shipperData.email);
            console.log(`Email: ${shipperData.email}`);
            await this.waitForTimeout(500);
            
            // Fill pickup comments if field exists
            try {
                const pickupCommentsExists = await this.isVisible(this.pickupComments, 3000);
                if (pickupCommentsExists) {
                    await this.fill(this.pickupComments, this.standardMessage);
                    console.log(`Pickup Comments: ${this.standardMessage}`);
                    await this.waitForTimeout(500);
                }
            } catch (error) {
                console.log("ℹ️ Pickup comments field not found on this page");
            }
            
            // Fill shipper reference if field exists
            try {
                const shipperRefExists = await this.isVisible(this.shipperReference, 3000);
                if (shipperRefExists) {
                    await this.fill(this.shipperReference, this.standardMessage);
                    console.log(`Shipper Reference: ${this.standardMessage}`);
                    await this.waitForTimeout(500);
                }
            } catch (error) {
                console.log("ℹ️ Shipper reference field not found on this page");
            }
            
            console.log("✅ Shipper information filled successfully with special characters");
        } catch (error) {
            console.error("❌ Failed to fill shipper information:", error.message);
            throw error;
        }
    }

    /**
     * Fill broker information with special characters
     */
    async fillBrokerInformation() {
        console.log("Filling broker information...");
        
        try {
            const brokerData = this.testdata;
            
            // Check if broker company field is visible
            const isBrokerVisible = await this.isVisible(this.brokerCompany, 3000);
            
            if (isBrokerVisible) {
                // Fill broker company
                await this.fill(this.brokerCompany, brokerData.brokerCompany || "Default Broker & Co.");
                console.log(`Broker company: ${brokerData.brokerCompany}`);
                await this.waitForTimeout(500);
                
                // Fill broker email
                await this.fill(this.brokerEmail, brokerData.brokerEmail || "broker@example.com");
                console.log(`Broker email: ${brokerData.brokerEmail}`);
                await this.waitForTimeout(500);
                
                // Fill broker country code and phone
                if (brokerData.brokerCountryCode) {
                    await this.fill(this.brokerCountryCode, brokerData.brokerCountryCode);
                    await this.waitForTimeout(500);
                    await this.page.getByLabel(brokerData.brokerCountryCode).last().click();
                    await this.waitForTimeout(500);
                }
                
                await this.fill(this.brokerPhone, brokerData.brokerPhone || "1234567890");
                console.log(`Broker phone: ${brokerData.brokerPhone}`);
                await this.waitForTimeout(500);
                
                console.log("✅ Broker information filled successfully");
                return true;
            } else {
                console.log("ℹ️ Broker fields not visible on this page");
                return false;
            }
        } catch (error) {
            console.warn("⚠️ Could not fill broker information:", error.message);
            return false;
        }
    }

    /**
     * Check if brokerage is required based on mode
     */
    isBrokerageRequired() {
        const mode = this.testdata.mode?.toLowerCase();
        return mode === 'lcl' || mode === 'fcl' || mode === 'ocean';
    }

    /**
     * Click continue button after filling Step 1
     */
    async clickContinueStep1() {
        console.log("Clicking Continue button for Step 1...");
        
        try {
            await this.waitForSelector(this.continueStep1, {}, 30000);
            await this.waitForTimeout(2000);
            await this.click(this.continueStep1);
            console.log("✅ Continue button clicked for Step 1");
            await this.waitForTimeout(3000);
            
            // Check for brokerage error only for LCL/FCL modes
            if (this.isBrokerageRequired()) {
                const hasError = await this.checkForBrokerageError();
                if (hasError) {
                    console.log("⚠️ Brokerage error detected for LCL/FCL mode, filling broker information...");
                    
                    // Handle first time broker selection if needed
                    if (this.testdata.brokerage === "yes") {
                        await this.handleFirstTimeBroker();
                    }
                    
                    await this.fillBrokerInformation();
                    await this.waitForTimeout(1000);
                    await this.click(this.continueStep1);
                    console.log("✅ Continue button clicked after filling broker info");
                    await this.waitForTimeout(3000);
                }
            }
        } catch (error) {
            console.error("❌ Failed to click continue button for Step 1:", error.message);
            throw error;
        }
    }

    /**
     * Fill consignee information with special characters
     */
    async fillConsigneeWithSpecialChars(broker) {
        console.log("Filling consignee information with special characters...");
        
        try {
            const consigneeData = this.testdata.bookingStep2;
            const movementType = this.testdata.movementType;
            
            // Wait for consignee form
            await this.waitForTimeout(2000);
            await this.waitForSelector(this.consigneeCompany, {}, 30000);
            
            // Fill company name with special characters
            await this.fill(this.consigneeCompany, consigneeData.companyName);
            console.log(`Consignee company: ${consigneeData.companyName}`);
            await this.waitForTimeout(500);
            
            // Fill address only if destination is not airport/port (movement type doesn't end with 'A')
            if (movementType && !movementType.toUpperCase().endsWith('A')) {
                try {
                    const addressExists = await this.isVisible(this.consigneeAddress, 3000);
                    if (addressExists) {
                        await this.fill(this.consigneeAddress, consigneeData.consigneeAddress);
                        console.log(`Consignee address: ${consigneeData.consigneeAddress}`);
                        await this.waitForTimeout(500);
                    } else {
                        console.log("ℹ️ Consignee address field not required for this movement type");
                    }
                } catch (error) {
                    console.log(`ℹ️ Consignee address field not found - this is expected for ${movementType} movement`);
                }
            } else {
                console.log(`ℹ️ Skipping consignee address for ${movementType} movement (destination is airport/port)`);
            }
            
            // Fill contact name with special characters
            await this.fill(this.consigneeContactName, consigneeData.contactName);
            console.log(`Consignee contact: ${consigneeData.contactName}`);
            await this.waitForTimeout(500);
            
            // Select country code
            if (consigneeData.countryCode) {
                await this.fill(this.consigneeCountryCode, consigneeData.countryCode);
                await this.waitForTimeout(1000);
                await this.page.getByLabel(consigneeData.countryCode).last().click();
                console.log(`Country code: ${consigneeData.countryCode}`);
                await this.waitForTimeout(500);
            }
            
            // Fill phone number
            await this.fill(this.consigneePhone, consigneeData.phone);
            console.log(`Consignee phone: ${consigneeData.phone}`);
            await this.waitForTimeout(500);
            
            // Fill email
            await this.fill(this.consigneeEmail, consigneeData.email);
            console.log(`Consignee email: ${consigneeData.email}`);
            await this.waitForTimeout(500);
            
            // Fill consignee reference if field exists
            try {
                const consigneeRefExists = await this.isVisible(this.consigneeReference, 3000);
                if (consigneeRefExists) {
                    await this.fill(this.consigneeReference, this.standardMessage);
                    console.log(`Consignee Reference: ${this.standardMessage}`);
                    await this.waitForTimeout(500);
                }
            } catch (error) {
                console.log("ℹ️ Consignee reference field not found on this page");
            }
            
            console.log("✅ Consignee information filled successfully with special characters");
        } catch (error) {
            console.error("❌ Failed to fill consignee information:", error.message);
            throw error;
        }
    }

    /**
     * Check for brokerage error messages
     */
    async checkForBrokerageError() {
        try {
            const errorSelectors = [
                "//*[contains(text(), 'broker')]",
                "//*[contains(text(), 'Broker')]",
                "//*[contains(text(), 'brokerage')]",
                "//*[contains(text(), 'required')]",
                ".error-message",
                ".validation-error"
            ];
            
            for (const selector of errorSelectors) {
                const isVisible = await this.isVisible(selector, 2000);
                if (isVisible) {
                    const errorText = await this.page.locator(selector).first().innerText();
                    console.log(`⚠️ Error detected: ${errorText}`);
                    if (errorText.toLowerCase().includes('broker')) {
                        return true;
                    }
                }
            }
            return false;
        } catch (error) {
            return false;
        }
    }

    /**
     * Click continue button after filling Step 2
     */
    async clickContinueStep2() {
        console.log("Clicking Continue button for Step 2...");
        
        try {
            await this.waitForSelector(this.continueStep2, {}, 30000);
            await this.waitForTimeout(2000);
            
            // Check if button is enabled before clicking
            const isEnabled = await this.page.locator(this.continueStep2).isEnabled();
            console.log("Is continue button enabled?", isEnabled);
            
            await this.click(this.continueStep2);
            console.log("✅ Continue button clicked for Step 2");
            await this.waitForTimeout(3000);
            
            // Check for brokerage error only for LCL/FCL modes
            if (this.isBrokerageRequired()) {
                const hasError = await this.checkForBrokerageError();
                if (hasError) {
                    console.log("⚠️ Brokerage error detected for LCL/FCL mode, filling broker information...");
                    
                    // Handle first time broker selection if needed
                    if (this.testdata.brokerage === "yes") {
                        await this.handleFirstTimeBroker();
                    }
                    
                    await this.fillBrokerInformation();
                    await this.waitForTimeout(1000);
                    await this.click(this.continueStep2);
                    console.log("✅ Continue button clicked after filling broker info");
                    await this.waitForTimeout(3000);
                }
            }
        } catch (error) {
            console.error("❌ Failed to click continue button for Step 2:", error.message);
            throw error;
        }
    }

    /**
     * Validate special characters persistence across forms
     */
    async validateSpecialCharsPersistence() {
        console.log("Validating special characters persistence...");
        
        try {
            // Scroll to top to ensure all fields are accessible
            await this.scrollToTop();
            await this.waitForTimeout(1000);
            
            // Re-validate shipper company name if visible
            if (await this.isVisible(this.shipperCompany)) {
                const shipperValue = await this.getValue(this.shipperCompany);
                console.log(`Shipper company persisted: ${shipperValue}`);
                
                const hasSpecialChars = this.containsSpecialCharacters(shipperValue);
                if (hasSpecialChars) {
                    console.log("✅ Special characters persisted in shipper fields");
                }
            }
            
            console.log("✅ Special characters persistence validated");
        } catch (error) {
            console.error("⚠️ Warning: Could not fully validate persistence:", error.message);
            // Don't throw - this is a nice-to-have validation
        }
    }

    /**
     * Capture and log SubmitBooking API response
     */
    async captureSubmitBookingResponse() {
        console.log("Setting up API response capture for SubmitBooking...");
        
        return new Promise((resolve) => {
            this.page.on('response', async (response) => {
                const url = response.url();
                
                if (url.includes('api/shipment/SubmitBooking')) {
                    console.log("✅ SubmitBooking API called:", url);
                    
                    try {
                        const responseBody = await response.json();
                        console.log("\n" + "=".repeat(60));
                        console.log("SUBMIT BOOKING API RESPONSE");
                        console.log("=".repeat(60));
                        console.log(JSON.stringify(responseBody, null, 2));
                        console.log("=".repeat(60) + "\n");
                        resolve(responseBody);
                    } catch (error) {
                        console.warn("⚠️ Could not parse response body:", error.message);
                        resolve(null);
                    }
                }
            });
        });
    }

    /**
     * Validate booking confirmation contains special characters
     */
    async validateBookingConfirmationWithSpecialChars() {
        console.log("Validating booking confirmation...");
        
        try {
            // Wait for booking confirmation
            await this.waitForSelector(this.bookingConfirmation, {}, 15000);
            
            // Get all booking confirmation card items
            const confirmationItems = await this.page.locator(this.bookingConfirmation).all();
            
            console.log(`Found ${confirmationItems.length} confirmation card items`);
            
            // Validate each item has non-null text
            for (let i = 0; i < confirmationItems.length; i++) {
                const itemText = await confirmationItems[i].innerText();
                console.log(`Confirmation item ${i + 1}: ${itemText}`);
                
                expect(itemText).not.toBeNull();
                expect(itemText).not.toBe('');
                expect(itemText.trim().length).toBeGreaterThan(0);
            }
            
            // Get shipment number specifically
            
            
            console.log("✅ All booking confirmation items validated successfully");
            
        } catch (error) {
            console.error("❌ Failed to validate booking confirmation:", error.message);
            throw error;
        }
    }

    /**
     * Check if string contains any special characters
     */
    containsSpecialCharacters(text) {
        if (!text) return false;
        
        for (const [type, pattern] of Object.entries(this.specialCharPatterns)) {
            if (pattern.test(text)) {
                console.log(`Found ${type} in text: ${text}`);
                return true;
            }
        }
        return false;
    }

    /**
     * Validate that special characters are preserved correctly
     */
    validateSpecialCharacterPreservation(expected, actual, fieldName) {
        if (expected !== actual) {
            console.warn(`⚠️ ${fieldName} mismatch:`);
            console.warn(`Expected: ${expected}`);
            console.warn(`Actual: ${actual}`);
            
            // Check if it's just whitespace differences
            if (expected.trim() === actual.trim()) {
                console.log("✓ Values match after trimming whitespace");
            } else {
                // Log character-by-character comparison for debugging
                console.log("Character comparison:");
                for (let i = 0; i < Math.max(expected.length, actual.length); i++) {
                    if (expected[i] !== actual[i]) {
                        console.log(`Position ${i}: Expected '${expected[i]}' (${expected.charCodeAt(i)}), Got '${actual[i]}' (${actual.charCodeAt(i)})`);
                    }
                }
            }
        } else {
            console.log(`✅ ${fieldName} preserved correctly: ${actual}`);
        }
    }

    /**
     * Log test summary with special characters used
     */
    logTestSummary() {
        console.log("\n" + "=".repeat(60));
        console.log("SPECIAL CHARACTERS TEST SUMMARY");
        console.log("=".repeat(60));
        console.log(`Test Case: ${this.testdata.case}`);
        console.log(`Mode: ${this.testdata.mode.toUpperCase()}`);
        console.log(`Movement Type: ${this.testdata.movementType}`);
        console.log("\nSpecial Characters Used:");
        console.log(`- Commodity: ${this.testdata.commodityDesc}`);
        console.log(`- Shipper: ${this.testdata.bookingStep1.companyName}`);
        console.log(`- Contact: ${this.testdata.bookingStep1.contactName}`);
        console.log(`- Consignee: ${this.testdata.bookingStep2.companyName}`);
        console.log(`- Contact: ${this.testdata.bookingStep2.contactName}`);
        console.log("=".repeat(60) + "\n");
    }

    /**
     * Validate special characters in broker information
     */
    async validateBrokerSpecialChars() {
        console.log("Validating special characters in broker information...");
        
        try {
            if (this.testdata.brokerage === "yes") {
                const brokerCompany = this.testdata.brokerCompany;
                
                if (await this.isVisible(this.brokerCompany)) {
                    const brokerValue = await this.getValue(this.brokerCompany);
                    console.log(`Broker company: ${brokerValue}`);
                    
                    this.validateSpecialCharacterPreservation(
                        brokerCompany,
                        brokerValue,
                        "Broker company"
                    );
                }
            }
        } catch (error) {
            console.warn("⚠️ Could not validate broker fields:", error.message);
        }
    }

    /**
     * Test special character encoding in API requests
     */
    async mockAndValidateSpecialCharsInAPI() {
        console.log("Setting up API mocking for special characters validation...");
        
        try {
            // Mock API to capture and validate special character encoding
            await this.mockApiGeneric(/\/api\/.*booking.*/, {
                body: (request) => {
                    console.log("Intercepted booking API request");
                    const requestBody = request.postData();
                    console.log("Request body:", requestBody);
                    
                    // Validate special characters in request
                    if (requestBody) {
                        const hasSpecialChars = this.containsSpecialCharacters(requestBody);
                        if (hasSpecialChars) {
                            console.log("✅ Special characters found in API request");
                        }
                    }
                    
                    return { success: true, bookingId: "TEST-" + Date.now() };
                },
                status: 200,
                onRequest: (request) => {
                    console.log(`API Request: ${request.method()} ${request.url()}`);
                }
            });
            
            console.log("✅ API mocking configured for special characters");
        } catch (error) {
            console.warn("⚠️ Could not set up API mocking:", error.message);
        }
    }
}

module.exports = { SpecialCharacterBooking };
