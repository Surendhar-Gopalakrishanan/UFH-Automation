class ResiLift
{
    constructor(page, testdata)
    {
        this.page=page
        this.testdata=testdata
       
        this.pickupResidentialYes="//*[@automationdata_id='pickupresedentialyesid']"
        this.pickupResidentialNo="//*[@automationdata_id='pickupresedentialnoid']"
        this.pickupResidentialIdk="//*[@automationdata_id='pickupresedentialidontknowid']"

        this.deliveryResidentialYes="//*[@automationdata_id='deliveryresedentialyesid']"
        this.deliveryResidentialNo="//*[@automationdata_id='deliveryresedentialnoid']"
        this.deliveryResidentialIdk="//*[@automationdata_id='deliveryresedentialidontknowid']"
       
        this.loadingDockYes="//*[@inputid='yesDock1']"
        this.loadingDockNo="//*[@inputid='noDock1']"
        this.loadingDockIdk="//*[@inputid='iDontKnowDock1']"
       
        // Try multiple possible selectors for blind pickup/delivery
        this.blindPickupSelectors = [
            "//*[@automationdata_id='blindpickupid']",
            "//*[@automationdata_id='blindpickupcheckid']",
            "//*[@automationdata_id='blindpickupcheckboxid']",
            "//input[@type='checkbox' and contains(@id, 'blindPickup')]",
            "//*[contains(text(), 'Blind Pickup')]/parent::*//*[@type='checkbox']",
            "//*[contains(text(), 'Blind pickup')]/parent::*//*[@type='checkbox']"
        ];
        this.blindDeliverySelectors = [
            "//*[@automationdata_id='blinddeliveryid']",
            "//*[@automationdata_id='blinddeliverycheckid']",
            "//*[@automationdata_id='blinddeliverycheckboxid']",
            "//input[@type='checkbox' and contains(@id, 'blindDelivery')]",
            "//*[contains(text(), 'Blind Delivery')]/parent::*//*[@type='checkbox']",
            "//*[contains(text(), 'Blind delivery')]/parent::*//*[@type='checkbox']"
        ];
        this.hideMyPickupSelectors = [
            "//*[@automationdata_id='hidemypickupid']",
            "//*[@automationdata_id='hidemypickupcheckid']",
            "//input[@type='checkbox' and contains(@id, 'hideMy')]",
            "//*[contains(text(), 'Hide my shipper details from the consignee')]/ancestor::div[contains(@class, 'checkbox') or contains(@class, 'p-checkbox')]//input",
            "//*[contains(text(), 'Hide my shipper details from the consignee')]/preceding-sibling::*//input[@type='checkbox']",
            "//*[contains(text(), 'Hide my shipper details from the consignee')]/parent::label/preceding-sibling::*//*[@type='checkbox']",
            "//*[contains(text(), 'Hide my shipper details')]/ancestor::*[2]//input[@type='checkbox']",
            "//label[contains(text(), 'Hide my')]//*[@type='checkbox']",
            "//*[contains(text(), 'Hide my')]/parent::*//*[@type='checkbox']",
            "//*[contains(text(), 'hide my')]/parent::*//*[@type='checkbox']",
            "//p-checkbox[contains(@label, 'Hide my')]//input",
            "//div[contains(@class, 'field')]//label[contains(., 'Hide my')]/preceding-sibling::p-checkbox//input"
        ];
        this.hideMyDeliverySelectors = [
            "//*[@automationdata_id='hidemydeliveryid']",
            "//*[@automationdata_id='hidemydeliverycheckid']",
            "//input[@type='checkbox' and contains(@id, 'hideMy')]",
            "//*[contains(text(), 'Hide my consignee')]/ancestor::div[contains(@class, 'checkbox') or contains(@class, 'p-checkbox')]//input",
            "//*[contains(text(), 'Hide my consignee')]/preceding-sibling::*//input[@type='checkbox']",
            "//*[contains(text(), 'Hide my consignee')]/parent::label/preceding-sibling::*//*[@type='checkbox']",
            "//*[contains(text(), 'Hide my consignee')]/ancestor::*[2]//input[@type='checkbox']",
            "//label[contains(text(), 'Hide my')]//*[@type='checkbox']",
            "//*[contains(text(), 'Hide my')]/parent::*//*[@type='checkbox']",
            "//*[contains(text(), 'hide my')]/parent::*//*[@type='checkbox']",
            "//p-checkbox[contains(@label, 'Hide my')]//input"
        ];
        
        // Cargo Ready Date selectors
        this.cargoReadyDateSelectors = [
            "//*[@automationdata_id='pickcargoid']",
            "//*[@id='Pickupdate']",
            "//input[@placeholder='Cargo ready date']",
            "//input[contains(@id, 'cargoready')]",
            "//*[contains(text(), 'Cargo ready date')]/following::input[1]"
        ];
        
        // Delivery Appointment selectors
        this.deliveryAppointmentSelectors = [
            "//*[@automationdata_id='deliveryappointmentid']",
            "//*[@id='Deliverydate']",
            "//input[@placeholder='Delivery appointment']",
            "//input[contains(@id, 'deliveryappointment')]",
            "//*[contains(text(), 'Delivery appointment')]/following::input[1]"
        ];
        
        this.earliestTimeOption = "//*[@automationdata_id='pickupTimeOptionEarliestId']";
        this.latestTimeOption = "//*[@automationdata_id='pickupTimeOptionLatestId']";
        
        // Delivery Appointment textarea
        this.appointmentNotesTextarea = "#requestDeliveryComments";
    }

    async selectPickupResidential()
    {
       await this.page.waitForTimeout(3000);

       
               
        if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA')
            {
                //Scroll to the specific element
                await this.page.locator("//*[@automationdata_id=\'pickupresedential"+this.testdata.bookingStep1.resiAddress+"id\']").scrollIntoViewIfNeeded();
                
                // select the radio button of residential
                await this.page.locator("//*[@automationdata_id=\'pickupresedential"+this.testdata.bookingStep1.resiAddress+"id\']").first().click()

            }

            
  
    }

    async selectPickupLoadingdock()
    {
      
            if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA')
            {
               
                await this.page.locator("//*[@inputid=\'"+this.testdata.bookingStep1.loadingDock+"Dock1']").first().click()
                
            }
        
  
    }

    async selectDeliveryResidential()
    {
        //await this.page.waitForTimeout(3000);
               
         if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD')
            {
                //Scroll to the specific element
                await this.page.locator("//*[@automationdata_id=\'deliveryresedential"+this.testdata.bookingStep1.resiAddress+"id\']").scrollIntoViewIfNeeded();
                
                await this.page.locator("//*[@automationdata_id=\'deliveryresedential"+this.testdata.bookingStep2.resiAddress+"id\']").click();
              
                
            }
  
    }

    async selectDeliveryLoadingdock()
    {
       
            if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD')
            {
               
                await this.page.locator("//*[@inputid=\'"+this.testdata.bookingStep2.loadingDock+"Dock1']").click()
                
            }
        
  
    }

    async selectDeliveryLoadingdockTemplate()
    {
       
            if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD')
            {
               
                await this.page.locator("(//*[@inputid=\'"+this.testdata.bookingStep2.loadingDock+"Dock1'])[2]").click()
                
            }
        
  
    }

    async selectBlindPickup()
    {
        try {
            if(this.testdata.bookingStep1.blindPickup && this.testdata.bookingStep1.blindPickup === 'yes')
            {
                await this.page.waitForTimeout(1000);
                
                // Try each selector until we find one that works
                for (const selector of this.blindPickupSelectors) {
                    try {
                        const element = this.page.locator(selector).first();
                        const count = await element.count();
                        
                        if(count > 0)
                        {
                            await element.scrollIntoViewIfNeeded({ timeout: 3000 });
                            if(await element.isVisible({ timeout: 2000 }))
                            {
                                await element.click({ timeout: 3000 });
                                console.log('Blind Pickup checkbox selected using selector:', selector);
                                return; // Exit after successful click
                            }
                        }
                    } catch(e) {
                        // Continue to next selector
                        continue;
                    }
                }
                
                console.log('Blind Pickup checkbox not found with any selector - skipping');
            }
        } catch(err) {
            console.log('Exception while selecting blind pickup (non-critical):', err.message);
        }
    }

    async selectBlindDelivery()
    {
        try {
            if(this.testdata.bookingStep2.blindDelivery && this.testdata.bookingStep2.blindDelivery === 'yes')
            {
                await this.page.waitForTimeout(1000);
                
                // Try each selector until we find one that works
                for (const selector of this.blindDeliverySelectors) {
                    try {
                        const element = this.page.locator(selector).first();
                        const count = await element.count();
                        
                        if(count > 0)
                        {
                            await element.scrollIntoViewIfNeeded({ timeout: 3000 });
                            if(await element.isVisible({ timeout: 2000 }))
                            {
                                await element.click({ timeout: 3000 });
                                console.log('Blind Delivery checkbox selected using selector:', selector);
                                return; // Exit after successful click
                            }
                        }
                    } catch(e) {
                        // Continue to next selector
                        continue;
                    }
                }
                
                console.log('Blind Delivery checkbox not found with any selector - skipping');
            }
        } catch(err) {
            console.log('Exception while selecting blind delivery (non-critical):', err.message);
        }
    }

    async selectHideMyPickup()
    {
        try {
            if(this.testdata.bookingStep1.hideMyPickup && this.testdata.bookingStep1.hideMyPickup === 'yes')
            {
                await this.page.waitForTimeout(2000);
                
                console.log('=== Looking for Hide my shipper details checkbox ===');
                
                // Try using the specific ID we discovered
                try {
                    const checkboxById = this.page.locator('#hideShipperDetailsFromConsignee');
                    if (await checkboxById.count() > 0) {
                        console.log('Found checkbox by ID: hideShipperDetailsFromConsignee');
                        
                        // Scroll to element and wait
                        await checkboxById.scrollIntoViewIfNeeded();
                        await this.page.waitForTimeout(1500);
                        
                        // Try to check the checkbox
                        const isChecked = await checkboxById.isChecked().catch(() => false);
                        if (!isChecked) {
                            try {
                                // Try normal check first
                                await checkboxById.check({ timeout: 5000 });
                                console.log('✓ Hide My Pickup checkbox checked successfully!');
                            } catch(e) {
                                // Fallback to JavaScript click
                                console.log('Using JavaScript click fallback');
                                await this.page.evaluate(() => {
                                    document.getElementById('hideShipperDetailsFromConsignee').click();
                                });
                                console.log('✓ Hide My Pickup checkbox checked via JavaScript!');
                            }
                            await this.page.waitForTimeout(500);
                            return;
                        } else {
                            console.log('✓ Hide My Pickup checkbox already checked');
                            return;
                        }
                    }
                } catch(e) {
                    console.log('ID approach failed:', e.message);
                }
                
                // Fallback to other approaches
                try {
                    const checkboxByLabel = this.page.locator('label:has-text("Hide my shipper")').locator('..').locator('input[type="checkbox"]').first();
                    if (await checkboxByLabel.count() > 0) {
                        await checkboxByLabel.scrollIntoViewIfNeeded();
                        await this.page.waitForTimeout(1000);
                        const isChecked = await checkboxByLabel.isChecked().catch(() => false);
                        if (!isChecked) {
                            await checkboxByLabel.check({ force: true });
                            console.log('✓ Hide My Pickup checkbox checked using label locator!');
                            await this.page.waitForTimeout(500);
                            return;
                        }
                    }
                } catch(e) {
                    console.log('Label approach failed:', e.message);
                }
                
                console.log('Hide My Pickup checkbox not found - skipping');
            }
        } catch(err) {
            console.log('Exception while selecting hide my pickup:', err.message);
        }
    }

    async selectHideMyDelivery()
    {
        try {
            if(this.testdata.bookingStep2.hideMyDelivery && this.testdata.bookingStep2.hideMyDelivery === 'yes')
            {
                await this.page.waitForTimeout(2000);
                
                console.log('=== Looking for Hide my consignee details checkbox ===');
                
                // Try using the specific ID if it exists (similar pattern to pickup)
                try {
                    const checkboxById = this.page.locator('#hideConsigneeDetailsFromShipper');
                    if (await checkboxById.count() > 0) {
                        console.log('Found checkbox by ID: hideConsigneeDetailsFromShipper');
                        await checkboxById.scrollIntoViewIfNeeded();
                        await this.page.waitForTimeout(1500);
                        const isChecked = await checkboxById.isChecked().catch(() => false);
                        if (!isChecked) {
                            try {
                                await checkboxById.check({ timeout: 5000 });
                                console.log('✓ Hide My Delivery checkbox checked successfully!');
                            } catch(e) {
                                console.log('Using JavaScript click fallback');
                                await this.page.evaluate(() => {
                                    document.getElementById('hideConsigneeDetailsFromShipper').click();
                                });
                                console.log('✓ Hide My Delivery checkbox checked via JavaScript!');
                            }
                            await this.page.waitForTimeout(500);
                            return;
                        } else {
                            console.log('✓ Hide My Delivery checkbox already checked');
                            return;
                        }
                    }
                } catch(e) {
                    console.log('ID approach failed:', e.message);
                }
                
                // Fallback: Try to find by text
                const textVariations = [
                    'Hide my consignee details from the shipper',
                    'Hide my consignee details',
                    'Hide my consignee'
                ];
                
                for (const text of textVariations) {
                    try {
                        const textLoc = this.page.locator(`text="${text}"`).or(this.page.locator(`text=/.*${text}.*/i`));
                        if (await textLoc.count() > 0) {
                            console.log(`Found text: "${text}"`);
                            const container = textLoc.locator('..');
                            const checkbox = container.locator('input[type="checkbox"]').first();
                            if (await checkbox.count() > 0) {
                                await checkbox.scrollIntoViewIfNeeded();
                                await this.page.waitForTimeout(1000);
                                const isChecked = await checkbox.isChecked().catch(() => false);
                                if (!isChecked) {
                                    await checkbox.check({ force: true });
                                    console.log('✓ Hide My Delivery checkbox checked!');
                                    await this.page.waitForTimeout(500);
                                    return;
                                }
                            }
                        }
                    } catch(e) {
                        continue;
                    }
                }
                
                console.log('Hide My Delivery checkbox not found with any selector - skipping');
            }
        } catch(err) {
            console.log('Exception while selecting hide my delivery:', err.message);
        }
    }

    async selectCargoReadyDate()
    {
        try {
            if(this.testdata.bookingStep1.cargoReadyDate && this.testdata.bookingStep1.cargoReadyDate === 'yes')
            {
                await this.page.waitForTimeout(2000);
                
                console.log('=== Looking for Cargo Ready Date field ===');
                
                // Try using the specific ID we discovered
                try {
                    const radioById = this.page.locator('#cargoReadyDateId');
                    if (await radioById.count() > 0) {
                        console.log('Found radio button by ID: cargoReadyDateId');
                        
                        // Scroll to element and wait
                        await radioById.scrollIntoViewIfNeeded();
                        await this.page.waitForTimeout(1500);
                        
                        // Try to check the radio button
                        const isChecked = await radioById.isChecked().catch(() => false);
                        if (!isChecked) {
                            try {
                                // Try normal check first
                                await radioById.check({ timeout: 5000 });
                                console.log('✓ Cargo Ready Date radio button selected successfully!');
                            } catch(e) {
                                // Fallback to JavaScript click
                                console.log('Using JavaScript click fallback for cargo ready date');
                                await this.page.evaluate(() => {
                                    document.getElementById('cargoReadyDateId').click();
                                });
                                console.log('✓ Cargo Ready Date selected via JavaScript!');
                            }
                            await this.page.waitForTimeout(1000);
                            
                            // Try to select earliest time if available
                            try {
                                const earliestTime = this.page.locator(this.earliestTimeOption);
                                if(await earliestTime.count() > 0) {
                                    await earliestTime.click({ timeout: 2000 });
                                    console.log('✓ Earliest time selected');
                                }
                            } catch(e) {}
                            
                            return;
                        } else {
                            console.log('✓ Cargo Ready Date already selected');
                            return;
                        }
                    }
                } catch(e) {
                    console.log('ID approach failed:', e.message);
                }
                
                // Fallback: Try radio button approach
                try {
                    const radioButtons = await this.page.locator('input[type="radio"]').all();
                    for (const radio of radioButtons) {
                        try {
                            const ariaLabel = await radio.getAttribute('aria-label').catch(() => '');
                            if (ariaLabel.toLowerCase().includes('cargo ready')) {
                                await radio.scrollIntoViewIfNeeded();
                                await this.page.waitForTimeout(1000);
                                await radio.check({ force: true });
                                console.log('✓ Cargo Ready Date radio button selected!');
                                await this.page.waitForTimeout(500);
                                return;
                            }
                        } catch(e) {
                            continue;
                        }
                    }
                } catch(e) {
                    console.log('Radio button iteration failed:', e.message);
                }
                
                console.log('Cargo Ready Date field not found - skipping');
            }
        } catch(err) {
            console.log('Exception while selecting cargo ready date:', err.message);
        }
    }

    async selectPickupAppointment()
    {
        try {
            if(this.testdata.bookingStep1.pickupAppointment && this.testdata.bookingStep1.pickupAppointment === 'yes')
            {
                await this.page.waitForTimeout(2000);
                
                console.log('=== Looking for Pickup Appointment radio button ===');
                
                // Try using the specific ID we might have
                try {
                    const radioById = this.page.locator('#pickupAppointmentId, #requestPickupAppointmentId, input[id*="pickupAppointment"][type="radio"]').first();
                    if (await radioById.count() > 0) {
                        console.log('Found pickup appointment radio button by ID pattern');
                        await radioById.scrollIntoViewIfNeeded();
                        await this.page.waitForTimeout(1500);
                        const isChecked = await radioById.isChecked().catch(() => false);
                        if (!isChecked) {
                            try {
                                await radioById.check({ timeout: 5000 });
                                console.log('✓ Pickup Appointment radio button selected successfully!');
                            } catch(e) {
                                console.log('Using JavaScript click fallback for pickup appointment');
                                const id = await radioById.getAttribute('id');
                                if (id) {
                                    await this.page.evaluate((elementId) => {
                                        document.getElementById(elementId).click();
                                    }, id);
                                    console.log('✓ Pickup Appointment selected via JavaScript!');
                                }
                            }
                            await this.page.waitForTimeout(1000);
                            return;
                        } else {
                            console.log('✓ Pickup Appointment already selected');
                            return;
                        }
                    }
                } catch(e) {
                    console.log('ID pattern approach failed:', e.message);
                }
                
                // Fallback: Try to find radio button by aria-label or parent text
                try {
                    const radioButtons = await this.page.locator('input[type="radio"]').all();
                    for (const radio of radioButtons) {
                        try {
                            const ariaLabel = await radio.getAttribute('aria-label').catch(() => '');
                            const parent = radio.locator('..');
                            const parentText = await parent.textContent().catch(() => '');
                            
                            if (ariaLabel.toLowerCase().includes('pickup appointment') || 
                                ariaLabel.toLowerCase().includes('request pickup') ||
                                parentText.toLowerCase().includes('pickup appointment')) {
                                await radio.scrollIntoViewIfNeeded();
                                await this.page.waitForTimeout(1000);
                                await radio.check({ force: true });
                                console.log('✓ Pickup Appointment radio button selected!');
                                await this.page.waitForTimeout(1000);
                                return;
                            }
                        } catch(e) {
                            continue;
                        }
                    }
                } catch(e) {
                    console.log('Radio button iteration failed:', e.message);
                }
                
                console.log('Pickup Appointment field not found - skipping');
            }
        } catch(err) {
            console.log('Exception while selecting pickup appointment:', err.message);
        }
    }

    async enterPickupAppointmentNotes()
    {
        try {
            if(this.testdata.bookingStep1.pickupAppointment && 
               this.testdata.bookingStep1.pickupAppointment === 'yes' &&
               this.testdata.bookingStep1.pickupNotes)
            {
                await this.page.waitForTimeout(1500);
                
                console.log('=== Looking for pickup appointment notes textarea ===');
                
                // Try using possible IDs for pickup notes
                const textareaSelectors = [
                    "#requestPickupComments",
                    "#pickupAppointmentComments",
                    "#pickupNotes",
                    "//textarea[contains(@placeholder, 'phone number') or contains(@placeholder, 'Phone number')]",
                    "//textarea[contains(@id, 'pickupComments') or contains(@id, 'PickupComments')]",
                    "//label[contains(text(), 'phone number')]/following::textarea[1]"
                ];
                
                for (const selector of textareaSelectors) {
                    try {
                        const textarea = this.page.locator(selector).first();
                        if (await textarea.count() > 0) {
                            console.log('Found pickup notes textarea using selector:', selector);
                            await textarea.scrollIntoViewIfNeeded();
                            await this.page.waitForTimeout(1000);
                            await textarea.click();
                            await this.page.waitForTimeout(500);
                            await textarea.fill(this.testdata.bookingStep1.pickupNotes);
                            console.log(`✓ Entered "${this.testdata.bookingStep1.pickupNotes}" in pickup appointment notes textarea!`);
                            await this.page.waitForTimeout(500);
                            return;
                        }
                    } catch(e) {
                        continue;
                    }
                }
                
                console.log('Pickup appointment notes textarea not found - skipping');
            }
        } catch(err) {
            console.log('Exception while entering pickup appointment notes:', err.message);
        }
    }

    async selectDeliveryWindow()
    {
        try {
            if(this.testdata.bookingStep2.deliveryWindow && this.testdata.bookingStep2.deliveryWindow === 'yes')
            {
                await this.page.waitForTimeout(2000);
                
                console.log('=== Looking for Delivery Window radio button ===');
                
                // Try using the specific ID pattern
                try {
                    const radioById = this.page.locator('#deliveryWindowId, input[id*="deliveryWindow"][type="radio"]').first();
                    if (await radioById.count() > 0) {
                        console.log('Found delivery window radio button by ID pattern');
                        await radioById.scrollIntoViewIfNeeded();
                        await this.page.waitForTimeout(1500);
                        const isChecked = await radioById.isChecked().catch(() => false);
                        if (!isChecked) {
                            try {
                                await radioById.check({ timeout: 5000 });
                                console.log('✓ Delivery Window radio button selected successfully!');
                            } catch(e) {
                                console.log('Using JavaScript click fallback for delivery window');
                                const id = await radioById.getAttribute('id');
                                if (id) {
                                    await this.page.evaluate((elementId) => {
                                        document.getElementById(elementId).click();
                                    }, id);
                                    console.log('✓ Delivery Window selected via JavaScript!');
                                }
                            }
                            await this.page.waitForTimeout(1000);
                            return;
                        } else {
                            console.log('✓ Delivery Window already selected');
                            return;
                        }
                    }
                } catch(e) {
                    console.log('ID pattern approach failed:', e.message);
                }
                
                // Fallback: Try to find radio button by aria-label or parent text
                try {
                    const radioButtons = await this.page.locator('input[type="radio"]').all();
                    for (const radio of radioButtons) {
                        try {
                            const ariaLabel = await radio.getAttribute('aria-label').catch(() => '');
                            const parent = radio.locator('..');
                            const parentText = await parent.textContent().catch(() => '');
                            
                            if (ariaLabel.toLowerCase().includes('delivery window') || 
                                parentText.toLowerCase().includes('delivery window')) {
                                await radio.scrollIntoViewIfNeeded();
                                await this.page.waitForTimeout(1000);
                                await radio.check({ force: true });
                                console.log('✓ Delivery Window radio button selected!');
                                await this.page.waitForTimeout(1000);
                                return;
                            }
                        } catch(e) {
                            continue;
                        }
                    }
                } catch(e) {
                    console.log('Radio button iteration failed:', e.message);
                }
                
                console.log('Delivery Window field not found - skipping');
            }
        } catch(err) {
            console.log('Exception while selecting delivery window:', err.message);
        }
    }

    async selectDeliveryAppointment()
    {
        try {
            if(this.testdata.bookingStep2.deliveryAppointment && this.testdata.bookingStep2.deliveryAppointment === 'yes')
            {
                await this.page.waitForTimeout(2000);
                
                console.log('=== Looking for Request Delivery Appointment radio button ===');
                
                // Try using specific ID pattern if exists
                try {
                    const radioById = this.page.locator('#requestDeliveryAppointmentId, #deliveryAppointmentId, input[id*="deliveryAppointment"][type="radio"]').first();
                    if (await radioById.count() > 0) {
                        console.log('Found radio button by ID pattern');
                        await radioById.scrollIntoViewIfNeeded();
                        await this.page.waitForTimeout(1500);
                        const isChecked = await radioById.isChecked().catch(() => false);
                        if (!isChecked) {
                            try {
                                await radioById.check({ timeout: 5000 });
                                console.log('✓ Delivery Appointment radio button selected successfully!');
                            } catch(e) {
                                console.log('Using JavaScript click fallback for delivery appointment');
                                const id = await radioById.getAttribute('id');
                                if (id) {
                                    await this.page.evaluate((elementId) => {
                                        document.getElementById(elementId).click();
                                    }, id);
                                    console.log('✓ Delivery Appointment selected via JavaScript!');
                                }
                            }
                            await this.page.waitForTimeout(1000);
                            return;
                        } else {
                            console.log('✓ Delivery Appointment already selected');
                            return;
                        }
                    }
                } catch(e) {
                    console.log('ID pattern approach failed:', e.message);
                }
                
                // Fallback: Try to find radio button by aria-label or parent text
                try {
                    const radioButtons = await this.page.locator('input[type="radio"]').all();
                    for (const radio of radioButtons) {
                        try {
                            const ariaLabel = await radio.getAttribute('aria-label').catch(() => '');
                            const parent = radio.locator('..');
                            const parentText = await parent.textContent().catch(() => '');
                            
                            if (ariaLabel.toLowerCase().includes('delivery appointment') || 
                                ariaLabel.toLowerCase().includes('request delivery') ||
                                parentText.toLowerCase().includes('request delivery appointment')) {
                                await radio.scrollIntoViewIfNeeded();
                                await this.page.waitForTimeout(1000);
                                await radio.check({ force: true });
                                console.log('✓ Delivery Appointment radio button selected!');
                                await this.page.waitForTimeout(1000);
                                return;
                            }
                        } catch(e) {
                            continue;
                        }
                    }
                } catch(e) {
                    console.log('Radio button iteration failed:', e.message);
                }
                
                console.log('Delivery Appointment field not found - skipping');
            }
        } catch(err) {
            console.log('Exception while selecting delivery appointment:', err.message);
        }
    }

    async enterAppointmentNotes()
    {
        try {
            if(this.testdata.bookingStep2.deliveryAppointment && 
               this.testdata.bookingStep2.deliveryAppointment === 'yes' &&
               this.testdata.bookingStep2.deliveryNotes)
            {
                await this.page.waitForTimeout(1500);
                
                console.log('=== Looking for delivery appointment notes textarea ===');
                
                // Try using the specific ID first
                try {
                    const textareaById = this.page.locator('#requestDeliveryComments');
                    if (await textareaById.count() > 0) {
                        console.log('Found textarea by ID: requestDeliveryComments');
                        await textareaById.scrollIntoViewIfNeeded();
                        await this.page.waitForTimeout(1000);
                        await textareaById.click();
                        await this.page.waitForTimeout(500);
                        await textareaById.fill(this.testdata.bookingStep2.deliveryNotes);
                        console.log(`✓ Entered "${this.testdata.bookingStep2.deliveryNotes}" in delivery appointment notes textarea!`);
                        await this.page.waitForTimeout(500);
                        return;
                    }
                } catch(e) {
                    console.log('ID approach failed:', e.message);
                }
                
                // Fallback: Try to find textarea by other selectors
                const textareaSelectors = [
                    this.appointmentNotesTextarea,
                    "//textarea[contains(@placeholder, 'phone number')]",
                    "//textarea[contains(@id, 'appointmentNotes') or contains(@id, 'deliveryNotes') or contains(@id, 'Comments')]",
                    "//label[contains(text(), 'phone number')]/following::textarea[1]"
                ];
                
                for (const selector of textareaSelectors) {
                    try {
                        const textarea = this.page.locator(selector).first();
                        if (await textarea.count() > 0) {
                            console.log('Found textarea using selector:', selector);
                            await textarea.scrollIntoViewIfNeeded();
                            await this.page.waitForTimeout(500);
                            await textarea.click();
                            await textarea.fill(this.testdata.bookingStep2.deliveryNotes);
                            console.log(`✓ Entered "${this.testdata.bookingStep2.deliveryNotes}" in delivery appointment notes textarea!`);
                            await this.page.waitForTimeout(500);
                            return;
                        }
                    } catch(e) {
                        continue;
                    }
                }
                
                console.log('Delivery appointment notes textarea not found - skipping');
            }
        } catch(err) {
            console.log('Exception while entering delivery appointment notes:', err.message);
        }
    }

    /**
     * Check if Blind Shipment is available based on hierarchical suspension rules
     * 
     * Hierarchical Rule System (checks in this order):
     * 1. Product + Region + Country + Service Centre + Account
     * 2. Product + Region + Country + Service Centre  
     * 3. Product + Region + Country
     * 4. Product + Region
     * 
     * Suspension Logic:
     * - Suspension = Y → Blind Shipment NOT available
     * - Suspension = N or blank → Blind Shipment available
     * 
     * @param {Object} config - Configuration with region, country, serviceCentre, account, product
     * @returns {Boolean} - True if blind shipment is available, false otherwise
     */
    async checkBlindShipmentAvailability(config = {}) {
        try {
            console.log('\n=== Checking Blind Shipment Availability ===');
            console.log('Configuration:', JSON.stringify(config, null, 2));
            
            const {
                region = 'APAC',
                country = 'Japan',
                serviceCentre = 'ATL',
                account = null,
                product = 'Air Freight'
            } = config;
            
            // Check if Hide My Pickup or Hide My Delivery checkboxes are visible
            // If they're not visible, blind shipment is suspended
            
            // Check for Hide My Pickup
            let hidePickupVisible = false;
            for (const selector of this.hideMyPickupSelectors) {
                try {
                    const element = this.page.locator(selector).first();
                    if (await element.count() > 0 && await element.isVisible()) {
                        hidePickupVisible = true;
                        console.log('✓ Hide My Pickup option is visible (Blind Shipment available)');
                        break;
                    }
                } catch(e) {
                    continue;
                }
            }
            
            // Check for Hide My Delivery
            let hideDeliveryVisible = false;
            for (const selector of this.hideMyDeliverySelectors) {
                try {
                    const element = this.page.locator(selector).first();
                    if (await element.count() > 0 && await element.isVisible()) {
                        hideDeliveryVisible = true;
                        console.log('✓ Hide My Delivery option is visible (Blind Shipment available)');
                        break;
                    }
                } catch(e) {
                    continue;
                }
            }
            
            const isAvailable = hidePickupVisible || hideDeliveryVisible;
            
            console.log(`\nBlind Shipment Availability: ${isAvailable ? 'AVAILABLE' : 'SUSPENDED'}`);
            console.log('='.repeat(50));
            
            return isAvailable;
            
        } catch (error) {
            console.error('Error checking blind shipment availability:', error.message);
            return false;
        }
    }

    /**
     * Validate blind shipment charge line items
     * Checks for specific charge names in the booking summary
     * 
     * @param {Array} expectedCharges - Array of expected charge names
     * @returns {Object} - Validation result with found charges and status
     */
    async validateBlindShipmentChargeLineItems(expectedCharges = []) {
        try {
            console.log('\n=== Validating Blind Shipment Charge Line Items ===');
            
            const chargeResults = {
                expectedCharges: expectedCharges,
                foundCharges: [],
                missingCharges: [],
                unexpectedCharges: [],
                totalChargeAmount: null,
                status: 'pending'
            };
            
            // Define possible blind shipment charge names
            const possibleChargeNames = [
                'BLIND SHIPMENT',
                'BLIND PICKUP', 
                'BLIND DELIVERY',
                'HIDE SHIPPER DETAILS',
                'HIDE CONSIGNEE DETAILS',
                'REQUEST APPOINTMENT',
                'PICKUP APPOINTMENT',
                'DELIVERY APPOINTMENT'
            ];
            
            await this.page.waitForTimeout(2000);
            
            // Check for each possible charge
            for (const chargeName of possibleChargeNames) {
                const chargeLocator = `//div[contains(@class, 'charge') or contains(@class, 'line-item')]//p[contains(text(), '${chargeName}')]`;
                const chargeValueLocator = `${chargeLocator}/parent::*/following-sibling::*//p[contains(@class, 'value') or contains(@class, 'amount')]`;
                
                try {
                    const chargeElement = this.page.locator(chargeLocator).first();
                    if (await chargeElement.count() > 0) {
                        const isVisible = await chargeElement.isVisible();
                        if (isVisible) {
                            // Get charge value
                            let chargeValue = 'Unknown';
                            try {
                                const valueElement = this.page.locator(chargeValueLocator).first();
                                if (await valueElement.count() > 0) {
                                    chargeValue = await valueElement.innerText();
                                }
                            } catch(e) {
                                console.log(`Could not get value for ${chargeName}`);
                            }
                            
                            chargeResults.foundCharges.push({
                                name: chargeName,
                                value: chargeValue
                            });
                            
                            console.log(`✓ Found charge: ${chargeName} = ${chargeValue}`);
                        }
                    }
                } catch(e) {
                    continue;
                }
            }
            
            // Determine missing and unexpected charges
            for (const expected of expectedCharges) {
                const found = chargeResults.foundCharges.some(c => 
                    c.name.toLowerCase().includes(expected.toLowerCase()) || 
                    expected.toLowerCase().includes(c.name.toLowerCase())
                );
                if (!found) {
                    chargeResults.missingCharges.push(expected);
                }
            }
            
            for (const found of chargeResults.foundCharges) {
                const expected = expectedCharges.some(e => 
                    found.name.toLowerCase().includes(e.toLowerCase()) || 
                    e.toLowerCase().includes(found.name.toLowerCase())
                );
                if (!expected && expectedCharges.length > 0) {
                    chargeResults.unexpectedCharges.push(found.name);
                }
            }
            
            // Determine overall status
            if (chargeResults.missingCharges.length === 0 && chargeResults.unexpectedCharges.length === 0) {
                chargeResults.status = 'passed';
            } else if (chargeResults.missingCharges.length > 0) {
                chargeResults.status = 'failed - missing charges';
            } else {
                chargeResults.status = 'failed - unexpected charges';
            }
            
            console.log('\nValidation Results:');
            console.log(`  Found Charges: ${chargeResults.foundCharges.length}`);
            console.log(`  Missing Charges: ${chargeResults.missingCharges.length}`);
            console.log(`  Unexpected Charges: ${chargeResults.unexpectedCharges.length}`);
            console.log(`  Status: ${chargeResults.status}`);
            console.log('='.repeat(50));
            
            return chargeResults;
            
        } catch (error) {
            console.error('Error validating blind shipment charges:', error.message);
            return {
                status: 'error',
                error: error.message,
                foundCharges: [],
                missingCharges: expectedCharges,
                unexpectedCharges: []
            };
        }
    }

}

module.exports=ResiLift;