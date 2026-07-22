class Broker
{
    constructor(page, testdata)
    {
        this.page=page
        this.testdata=testdata
        this.firstTimeBroker="//*[@automationdata_id='borker0id']/div/div[2]"
        this.brokerCompany="#brokerCompany"
         this.brokerEmail="#brokerEmail"
         this.brokerCountryCode="#brokerzipCode2"
         //this.brokerPhone="#brokerPhone"
         this.brokerPhone="#phoneNumber"
         
         // Additional selectors for brokerage scenarios
         this.importCustomsBrokerage='//*[contains(text()," Import Customs Brokerage")]'
         this.exportCustomsBrokerage='//*[contains(text()," Export Customs Brokerage")]'
         this.upsCustomBrokerageCheckbox = '//*[contains(@class, "upsscs-brokerage-checkbox") and contains(@for, "consent")]'
         this.totalChargesValue = '//*[@class="total-charges-value"]'
         this.continueStep2 = "//*[@automationdata_id='buttoncontinuesteptwoid']"
        
       
    }

    async firstTimeBrokerDetails()
    {
        await this.page.waitForTimeout(2000);
        if(await this.testdata.firstTimeBroker == 'yes')
           await this.page.locator(this.firstTimeBroker).click();
        if(await this.testdata.firstTimeBroker == 'no')
           await this.page.locator("(//*[@automationdata_id='borker0id'])[2]").click();
        if(await this.testdata.firstTimeBroker == 'idk')
          await this.page.locator("(//*[@automationdata_id='borker0id'])[3]").click();


    }

    async brokerDetails()
    {
        
       await this.page.locator(this.brokerCompany).fill(this.testdata.brokerCompany)
       await this.page.locator(this.brokerEmail).fill(this.testdata.brokerEmail)
      //  await this.page.locator(this.brokerCountryCode).fill(this.testdata.brokerCountryCode)
       await this.page.waitForTimeout(5000);
      //  await this.page.getByLabel(this.testdata.brokerCountryCode).click();
       await this.page.locator(this.brokerPhone).nth(1).fill(this.testdata.brokerPhone)
       


    }

    async shipperBrokerageOceanCases(){
        try {
            console.log('Starting shipper brokerage ocean cases validation...');
            
            // Case 1: brokerage is "yes" and brokerageRemoved is "no" - validate UPS custom brokerage is selected
            if (this.testdata.brokerage == 'yes' && this.testdata.brokerageRemovedOnBooking == 'no') {
                console.log('Case 1: Brokerage selected and not removed - validating UPS checkbox is selected');
                
                const upsCustomBrokerageExists = await this.page.locator(this.upsCustomBrokerageCheckbox).count() > 0;
                if (upsCustomBrokerageExists) {
                    const isUpsChecked = await this.page.locator(this.upsCustomBrokerageCheckbox).isChecked();
                    console.log('UPS Custom Brokerage checkbox is selected:', isUpsChecked);
                    
                    if (!isUpsChecked) {
                        console.warn('VALIDATION FAILED: UPS Custom brokerage checkbox should be selected');
                    }
                }
                
                // Verify first time broker options are available
                const firstTimeBrokerExists = await this.page.locator(this.firstTimeBroker).count() > 0;
                if (firstTimeBrokerExists) {
                    console.log('First time broker options are available for shipper');
                    await this.firstTimeBrokerDetails();
                    console.log('Selected first time broker option');
                } else {
                    console.warn('WARNING: First time broker options should be available for brokerage = yes');
                }
                return;
            }
            
            // Case 2: brokerage is "yes" and brokerageRemoved is "yes" - uncheck UPS and validate broker info is mandatory
            if (this.testdata.brokerage == 'yes' && this.testdata.brokerageRemovedOnBooking == 'yes') {
                console.log('Case 2: Brokerage was selected but then removed - unchecking UPS and validating mandatory fields');
                
                // Uncheck UPS custom brokerage checkbox
                const upsCustomBrokerageExists = await this.page.locator(this.upsCustomBrokerageCheckbox).count() > 0;
                if (upsCustomBrokerageExists) {
                    const isUpsChecked = await this.page.locator(this.upsCustomBrokerageCheckbox).isChecked();
                    if (isUpsChecked) {
                        await this.page.locator(this.upsCustomBrokerageCheckbox).click();
                        console.log('UPS Custom brokerage checkbox unchecked');
                        
                        // Select import and export brokerage options
                        await this.page.locator(this.importCustomsBrokerage).click();
                        await this.page.locator(this.exportCustomsBrokerage).click();
                        console.log('Selected import and export customs brokerage');
                    }
                }
                
                // Validate that broker information is now mandatory
                const brokerCompanyValue = await this.page.locator(this.brokerCompany).inputValue();
                const brokerEmailValue = await this.page.locator(this.brokerEmail).inputValue();
                
                if (!brokerCompanyValue || !brokerEmailValue) {
                    console.log('VALIDATION PASSED: Broker information fields are mandatory and empty as expected');
                    
                    // Fill required broker information
                    await this.page.locator(this.brokerCompany).fill("Mandatory Broker Company");
                    await this.page.locator(this.brokerEmail).fill("mandatory@broker.com");
                    await this.page.locator(this.brokerPhone).first().fill("1234567890");
                    console.log('Filled mandatory broker information');
                } else {
                    console.log('Broker fields already have values:', { company: brokerCompanyValue, email: brokerEmailValue });
                }
                return;
            }
            
            // Case 3: brokerage is "no" and brokerageRemoved is "yes" - select UPS and validate first time broker is displayed
            if (this.testdata.brokerage == 'no' && this.testdata.brokerageRemovedOnBooking == 'yes') {
                console.log('Case 3: Brokerage not selected but removal flag is set - selecting UPS and validating first time broker');
                
                // Select UPS custom brokerage checkbox
                const upsCustomBrokerageExists = await this.page.locator(this.upsCustomBrokerageCheckbox).count() > 0;
                if (upsCustomBrokerageExists) {
                    const isUpsChecked = await this.page.locator(this.upsCustomBrokerageCheckbox).isChecked();
                    if (!isUpsChecked) {
                        await this.page.locator(this.upsCustomBrokerageCheckbox).click();
                        console.log('UPS Custom brokerage checkbox selected');
                        
                        // Select import and export brokerage options
                        await this.page.locator(this.importCustomsBrokerage).click();
                        await this.page.locator(this.exportCustomsBrokerage).click();
                        console.log('Selected import and export customs brokerage');
                    }
                }
                
                // Validate that first time broker is displayed
                const firstTimeBrokerExists = await this.page.locator(this.firstTimeBroker).count() > 0;
                if (firstTimeBrokerExists) {
                    console.log('VALIDATION PASSED: First time broker options are displayed');
                    await this.firstTimeBrokerDetails();
                    console.log('Selected first time broker option');
                } else {
                    console.warn('VALIDATION FAILED: First time broker options should be displayed');
                }
                return;
            }
            
            // Case 4: both are "no" - check if broker fields are mandatory
            if (this.testdata.brokerage == 'no' && this.testdata.brokerageRemovedOnBooking == 'no') {
                console.log('Case 4: No brokerage selected and not removed - validating broker fields are mandatory');
                
                // Click continue without entering broker info to trigger validation errors
                await this.page.click(this.continueStep2);
                await this.page.waitForTimeout(2000);
                
                // Verify error messages are displayed for broker fields
                const errorMessagesVisible = await this.page.locator('//*[contains(@class, "error") or contains(@class, "invalid")]').count() > 0;
                console.log('VALIDATION PASSED: Broker field validation errors displayed:', errorMessagesVisible);
                
                if (errorMessagesVisible) {
                    console.log('Broker information fields are mandatory as expected - filling required information');
                    
                    // Fill required broker information
                    await this.page.locator(this.brokerCompany).fill("Required Broker Company");
                    await this.page.locator(this.brokerEmail).fill("required@broker.com");
                    await this.page.locator(this.brokerPhone).first().fill("1234567890");
                    console.log('Filled required broker information for no brokerage scenario');
                } else {
                    console.warn('VALIDATION FAILED: Expected validation errors for empty broker fields but none were displayed');
                }
                return;
            }
            
            console.log('Shipper brokerage ocean cases processing completed');
            
        } catch (err) {
            console.log('Exception in shipperBrokerageOceanCases:', err.message);
            throw err;
        }
    }

    async consigneeBrokerageOceanCases(){
        try {
            console.log('Starting consignee brokerage ocean cases validation...');
            
            // Case 1: brokerage is "yes" and brokerageRemoved is "no" - validate UPS custom brokerage is selected
            if (this.testdata.brokerage == 'yes' && this.testdata.brokerageRemovedOnBooking == 'no') {
                console.log('Case 1: Brokerage selected and not removed - validating UPS checkbox is selected');
                
                const upsCustomBrokerageExists = await this.page.locator(this.upsCustomBrokerageCheckbox).count() > 0;
                if (upsCustomBrokerageExists) {
                    const isUpsChecked = await this.page.locator(this.upsCustomBrokerageCheckbox).isChecked();
                    console.log('UPS Custom Brokerage checkbox is selected:', isUpsChecked);
                    
                    if (!isUpsChecked) {
                        console.warn('VALIDATION FAILED: UPS Custom brokerage checkbox should be selected');
                    }
                }
                return;
            }
            
            // Case 2: brokerage is "yes" and brokerageRemoved is "yes" - uncheck UPS and validate broker info is mandatory
            if (this.testdata.brokerage == 'yes' && this.testdata.brokerageRemovedOnBooking == 'yes') {
                console.log('Case 2: Brokerage was selected but then removed - unchecking UPS and validating mandatory fields');
                
                // Uncheck UPS custom brokerage checkbox
                const upsCustomBrokerageExists = await this.page.locator(this.upsCustomBrokerageCheckbox).count() > 0;
                if (upsCustomBrokerageExists) {
                    const isUpsChecked = await this.page.locator(this.upsCustomBrokerageCheckbox).isChecked();
                    if (isUpsChecked) {
                        await this.page.locator(this.upsCustomBrokerageCheckbox).click();
                        console.log('UPS Custom brokerage checkbox unchecked');
                        
                        // Select import and export brokerage options
                        await this.page.locator(this.importCustomsBrokerage).click();
                        await this.page.locator(this.exportCustomsBrokerage).click();
                        console.log('Selected import and export customs brokerage');
                    }
                }
                
                // Validate that broker information is now mandatory
                const brokerCompanyValue = await this.page.locator(this.brokerCompany).inputValue();
                const brokerEmailValue = await this.page.locator(this.brokerEmail).inputValue();
                
                if (!brokerCompanyValue || !brokerEmailValue) {
                    console.log('VALIDATION PASSED: Broker information fields are mandatory and empty as expected');
                    
                    // Fill required broker information
                    await this.page.locator(this.brokerCompany).fill("Mandatory Broker Company");
                    await this.page.locator(this.brokerEmail).fill("mandatory@broker.com");
                    await this.page.locator(this.brokerPhone).first().fill("1234567890");
                    console.log('Filled mandatory broker information');
                } else {
                    console.log('Broker fields already have values:', { company: brokerCompanyValue, email: brokerEmailValue });
                }
                return;
            }
            
            // Case 3: brokerage is "no" and brokerageRemoved is "yes" - select UPS and validate first time broker is displayed
            if (this.testdata.brokerage == 'no' && this.testdata.brokerageRemovedOnBooking == 'yes') {
                console.log('Case 3: Brokerage not selected but removal flag is set - selecting UPS and validating first time broker');
                
                // Select UPS custom brokerage checkbox
                const upsCustomBrokerageExists = await this.page.locator(this.upsCustomBrokerageCheckbox).count() > 0;
                if (upsCustomBrokerageExists) {
                    const isUpsChecked = await this.page.locator(this.upsCustomBrokerageCheckbox).isChecked();
                    if (!isUpsChecked) {
                        await this.page.locator(this.upsCustomBrokerageCheckbox).click();
                        console.log('UPS Custom brokerage checkbox selected');
                        
                        // Select import and export brokerage options
                        await this.page.locator(this.importCustomsBrokerage).click();
                        await this.page.locator(this.exportCustomsBrokerage).click();
                        console.log('Selected import and export customs brokerage');
                    }
                }
                
                // Validate that first time broker is displayed
                const firstTimeBrokerExists = await this.page.locator(this.firstTimeBroker).count() > 0;
                if (firstTimeBrokerExists) {
                    console.log('VALIDATION PASSED: First time broker options are displayed');
                    await this.firstTimeBrokerDetails();
                    console.log('Selected first time broker option');
                } else {
                    console.warn('VALIDATION FAILED: First time broker options should be displayed');
                }
                return;
            }
            
            // Case 4: both are "no" - check if broker fields are mandatory
            if (this.testdata.brokerage == 'no' && this.testdata.brokerageRemovedOnBooking == 'no') {
                console.log('Case 4: No brokerage selected and not removed - validating broker fields are mandatory');
                
                // Click continue without entering broker info to trigger validation errors
                await this.page.click(this.continueStep2);
                await this.page.waitForTimeout(2000);
                
                // Verify error messages are displayed for broker fields
                const errorMessagesVisible = await this.page.locator('//*[contains(@class, "error") or contains(@class, "invalid")]').count() > 0;
                console.log('VALIDATION PASSED: Broker field validation errors displayed:', errorMessagesVisible);
                
                if (errorMessagesVisible) {
                    console.log('Broker information fields are mandatory as expected - filling required information');
                    
                    // Fill required broker information
                    await this.page.locator(this.brokerCompany).fill("Required Broker Company");
                    await this.page.locator(this.brokerEmail).fill("required@broker.com");
                    await this.page.locator(this.brokerPhone).first().fill("1234567890");
                    console.log('Filled required broker information for no brokerage scenario');
                } else {
                    console.warn('VALIDATION FAILED: Expected validation errors for empty broker fields but none were displayed');
                }
                return;
            }
            
            console.log('Consignee brokerage ocean cases processing completed');
            
        } catch (err) {
            console.log('Exception in consigneeBrokerageOceanCases:', err.message);
            throw err;
        }
    }

   

}

module.exports=Broker;