class DirectBooking {
    constructor(page, testdata, expect) {
        this.page = page
        this.testdata = testdata
        this.expect = expect
        //use nth(2) for book tab
        this.bookTab = "//*[@class='navbar-link-name']"
        this.requestPickUpCTA = "//button[contains(text(),'Start New Pickup')]"
        //  this.originAccount="(//ups-gff-linked-account-selector/div/p-autocomplete/div/input)"
        // this.destinationAccount="(//ups-gff-linked-account-selector/div/p-autocomplete/div/input)[2]"
        this.payorAccountCTAId = "//*[@automationdata_id='payorAccountId']"
        //select nth(0)
        //this.payorAccountSuggestion = "//li/span/b[contains(text(),'711400382')]"
        this.payorAccountDataFill = '//*[@automationdata_id="payorAccountId"]/div/input'
        //this.destinationAccount="//*[@id='sourceDestination']/div[2]/div[2]/ups-gff-source-type-selection/div/div/upsgff-source-account-selection/div[1]/div/ups-gff-linked-account-selector/div/p-autocomplete/div/input"
        this.prepaid = "//*[@automationdata_id='prepaidtermid']"
        this.accountScreenContinueCTA = '//button/span[contains(text()," Continue ")]'
        this.collect = "//*[@automationdata_id='collecttermid']"
        this.thirdparty = "//*[@automationdata_id='thirdpartytermid']"
        this.thirdpartyAccount = "//*[@automationdata_id='thirdparyaccountid']/div/input"
        this.commodity = "#comDesc"
        this.cargovalue = "//*[@automationdata_id='cargotextid']"
        this.quantity = "//*[@automationdata_id='palletsid']"
        this.weight = "//*[@automationdata_id='weightid']"
        this.length = "//*[@automationdata_id='lengthid']"
        this.width = "//*[@automationdata_id='widthid']"
        this.height = "//*[@automationdata_id='heightid']"
        this.noSpecialHandling = "//button[text()=' No Special Handling ']"
        this.generalcargo = "//*[@automationdata_id='generalcargoid']"
        this.submit = "//*[@automationdata_id='savetemplatebuttonid']"
        this.quoteResults = "(//h2)[1]"

        this.specialConsiderations = "//*[@automationdata_id='selecialconsiderationid']"
        this.hazardous = "//*[@name='isHazardous']"
        this.pickupResidentialYes = "//*[@automationdata_id='pickupresedentialyesid']"
        this.pickupResidentialNo = "//*[@automationdata_id='pickupresedentialnoid']"
        this.pickupResidentialIdk = "//*[@automationdata_id='pickupresedentialidontknowid']"

        this.deliveryResidentialYes = "//*[@automationdata_id='deliveryresedentialyesid']"
        this.deliveryResidentialNo = "//*[@automationdata_id='deliveryresedentialnoid']"
        this.deliveryResidentialIdk = "//*[@automationdata_id='deliveryresedentialidontknowid']"

        this.loadingDockYes = "//*[@inputid='yesDock1']"
        this.loadingDockNo = "//*[@inputid='noDock1']"
        this.loadingDockIdk = "//*[@inputid='iDontKnowDock1']"
        this.shipperCompany = "#companyName"
        this.shipperAddress = "#shipperStreetAddress"

        this.contactName = "#contactName"
        this.shipperCountryCode = "input#shippercountryCode"
        this.shipperPhone = "#phoneNumber"
        this.shipperEmail = "//*[@automationdata_id='shipperemailtextid']"
        this.broker = "//*[@automationdata_id='brokerid']"
        this.continueStep1 = "//*[@automationdata_id='buttoncontinuesteponeid']"
        this.consigneeCompany = "#companyName11"
        this.consigneeAddress = "//*[@automationdata_id='addressdeliveryid']"

        //this.contactName="#contactName"
        this.consigneeCountryCode = "input#consigneecountryCode"
        this.consigneePhone = "#phoneNumber"
        this.consigneeEmail = "//*[@automationdata_id='consigneeemailtextid']"

        this.tpContactName = "//*[@automationdata_id='thirdnametextid']/div/input"
        this.tpCountryCode = "#thirdpartycountryCode"
        this.tpPhone = "#phoneNumber"
        this.tpEmail = "//*[@automationdata_id='thirdemailtextid']"

        this.continueStep2 = "//*[@automationdata_id='buttoncontinuesteptwoid']"

        this.confirmCheckbox = "//*[@automationdata_id='approvechargescheckid']"
        this.submitBooking = "//*[@automationdata_id='buttonbookingsubmitid']"

        this.shipmentNumber = "//*[@class='booking-conf-card-item'])[1]"
        this.toCountry = "#toCountry"
        this.toCity = "//*[@id='consigneeDeliveryDoorAddress']"
        //use nth[1] for consignee
        this.deliverToConsignee = "//*[@automationdata_id='doorpickupcheckid']"
        this.continueRouteCTA = '//span[contains(text(),"Continue" )]'
        this.continueAddInfoCTA = '//span[contains(text(),"Continue" )]'
        this.serviceLevel = '//*[@automationdata_id="servicelevelid"]'
        //this.importBrokerage = '//*[@for="import"]'
        //select nth(0) 
       this.importBrokerage = '//*[@automationdata_id="brokeryesid"]'
        this.firsTimeBrokerage = '//*[@automationdata_id="borker0id"]'
        //use nth(0) automationdata_id="borker0id"
        this.skeletonLoader = '.skelton-loader-container'
        this.approveChargesCheckBox = '//*[@automationdata_id="approvechargescheckid"]'
        this.submitRequestPickupCTA = '//span[contains(text(),"Submit Pickup Request")]'
        //use nth(0) for shipment number and 4 for quote id 
        this.shipmentNumber = '.booking-conf-card-item'

    }

    async selectBookTab() {
        await this.page.waitForSelector(this.bookTab)
        await this.page.locator(this.bookTab).nth(2).click({force:true});
    }
    async clickOnStartPickuprequest() {
        await this.page.locator(this.requestPickUpCTA).click();
    }
    async clickOnPayorAccount() {
        await this.page.locator(this.payorAccountCTAId).click()
        await this.page.locator(this.payorAccountDataFill).fill(this.testdata.fromAccount)
        await this.page.locator( "//li/span/b[contains(text(),'"+this.testdata.fromAccount+"')]").nth(0).click()
        //await this.page.locator(this.payorAccountSuggestion).nth(0).click()
     await this.page.locator("//*[contains(text(),('Payment Terms'))]").click()
       await this.page.waitForTimeout(10000);
        await this.page.locator(this.accountScreenContinueCTA).click()
        //Because of country is not getting populated issue
        await this.page.locator('//*[@class="p-steps-number"]').nth(0).click();
         await this.page.locator(this.accountScreenContinueCTA).click()

    }


    async selectPickupResidential() {
        

        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA') {
            await this.page.locator("//*[@automationdata_id=\'pickupresedential" + this.testdata.bookingStep1.resiAddress + "id\']").click()
            await this.page.locator("//*[@automationdata_id=\'pickupresedential" + this.testdata.bookingStep1.resiAddress + "id\']").click()

        }

    }
     async selectCargoReady()
    
{
    
    await this.page.locator('//*[@automationdata_id="cargoReadyDateId"]').click()
}
async cargoDeliveryDate()
{
    await this.page.locator('//*[@automationdata_id="deliveryWindowId"]').click()
}
    async selectPickupLoadingdock() {
      
        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA') {

            await this.page.locator("//*[@inputid=\'" + this.testdata.bookingStep1.loadingDock + "Dock1']").nth(0).click()

        }


    }

    async selectDeliveryResidential() {
        //await this.page.waitForTimeout(3000);
      

        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD') {
            await this.page.locator("//*[@automationdata_id=\'deliveryresedential" + this.testdata.bookingStep2.resiAddress + "id\']").click()
            //await this.page.locator("//*[@automationdata_id=\'pickupresedential"+this.testdata.bookingStep1.resiAddress+"id\']").click()

        }

    }
    async fillRouteScreenShipperInfo() {


      

        await this.page.fill(this.contactName, this.testdata.bookingStep1.contactName)

        await this.page.fill(this.shipperCountryCode, this.testdata.bookingStep1.countryCode);
        await this.page.waitForTimeout(5000);
        await this.page.getByLabel(this.testdata.bookingStep1.countryCode).click();
        await this.page.locator(this.shipperPhone).nth(0).fill(this.testdata.bookingStep1.phone)
        //await this.page.fill(this.shipperPhone, this.testdata.bookingStep1.phone)
        await this.page.fill(this.shipperEmail, this.testdata.bookingStep1.email);


    }
    async selectOriginDestinationTime()
    {
        await this.page.locator('//*[@automationdata_id="pickupTimeOptionEarliestId"]').click();
        await this.page.locator('//ul[@role="listbox"]/p-dropdownitem').nth(1).click();
        //automationdata_id="pickupTimeOptionLatestId"
await this.page.locator('//*[@automationdata_id="pickupTimeOptionLatestId"]').click();
        await this.page.locator('//ul[@role="listbox"]/p-dropdownitem').nth(1).click();
    }
    async fillRouteDeliveryInformation() {

        await this.page.fill(this.toCountry, this.testdata.toCountry);
        await this.page.getByLabel(this.testdata.toCountry).click();
        await this.page.locator(this.consigneeCompany).fill(this.testdata.bookingStep2.companyName)
        await this.page.locator(this.consigneeAddress).fill(this.testdata.bookingStep2.consigneeAddress)
        await this.page.fill(this.toCity, this.testdata.toCity);
        await this.page.getByLabel(this.testdata.toCity).first().click();
    }




    async fillRouteDeliveryContactInformation() {

        await this.page.locator(this.contactName).nth(1).fill(this.testdata.bookingStep2.contactName)
        await this.page.fill(this.consigneeCountryCode, this.testdata.bookingStep2.countryCode);
        await this.page.waitForTimeout(5000);
        await this.page.getByLabel(this.testdata.bookingStep2.countryCode).click();
        await this.page.locator(this.consigneePhone).nth(1).fill(this.testdata.bookingStep2.phone)
        //await this.page.fill(this.consigneePhone, this.testdata.bookingStep2.phone)
        await this.page.fill(this.consigneeEmail, this.testdata.bookingStep2.email)

    }

    async selectDeliveryLoadingdock() {
       

        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD') {

            await this.page.locator("//*[@inputid=\'" + this.testdata.bookingStep2.loadingDock + "Dock1']").nth(1).click()

        }


    }
    async clickOnRouteContinue() {
        await this.page.locator(this.continueRouteCTA).click()
    }
    async validateServiceLevelDropdownOptions()
{
    //const referenceArrayNAAF=['Three Day Guaranteed','Second Day Non-Guaranteed','Second Day Guaranteed','Three Day Non-Guaranteed','Next Day Guaranteed','Next Day Non-Guaranteed']
    await this.page.locator(this.serviceLevel).click()
    if(this.testdata.type=='IAF')
    {
            // Define the array to compare against
    const referenceArray = ['Air Freight Consolidated', 'Air Freight Premium', 'Air Freight Direct'];
    // Get all list items
const listItems=await this.page.locator('//*[@id="serviceLevel_list"]/p-dropdownitem/li')
// Extract `aria-label` from each list item
const ariaLabels = await listItems.evaluateAll(items =>
    items.map(item => item.getAttribute('aria-label'))
);

// Iterate through `ariaLabels` and compare with `referenceArray`
ariaLabels.forEach((label, index) => {
    if (referenceArray.includes(label)) {
        console.log(`Match found for: ${label}`);
    } else {
        console.log(`No match for: ${label}`);
    }
});

// Optionally, you can add assertions
referenceArray.forEach(refLabel => {
    this.expect(ariaLabels).toContain(refLabel);
});

    }
    else if(this.testdata.type=='NAAF')
    {
        const referenceArrayNAAF=['Three Day Guaranteed','Second Day Non-Guaranteed','Second Day Guaranteed','Three Day Non-Guaranteed','Next Day Guaranteed','Next Day Non-Guaranteed']
       
            
                    // Define the array to compare against
            
            // Get all list items
        const listItems=await this.page.locator('//*[@id="serviceLevel_list"]/p-dropdownitem/li')
        // Extract `aria-label` from each list item
        const ariaLabels = await listItems.evaluateAll(items =>
            items.map(item => item.getAttribute('aria-label'))
        );
        
        // Iterate through `ariaLabels` and compare with `referenceArray`
        ariaLabels.forEach((label, index) => {
            if (referenceArrayNAAF.includes(label)) {
                console.log(`Match found for: ${label}`);
            } else {
                console.log(`No match for: ${label}`);
            }
        });
         }
    else if(this.testdata.case=='Ground')
    {
        const referenceArrayNAAF=['Expedited Ground','Expedited Air','Air Freight Consolidated', 'Air Freight Premium', 'Air Freight Direct']
       
            
                    // Define the array to compare against
            
            // Get all list items
        const listItems=await this.page.locator('//*[@id="serviceLevel_list"]/p-dropdownitem/li')
        // Extract `aria-label` from each list item
        const ariaLabels = await listItems.evaluateAll(items =>
            items.map(item => item.getAttribute('aria-label'))
        );
        
        // Iterate through `ariaLabels` and compare with `referenceArray`
        ariaLabels.forEach((label, index) => {
            if (referenceArrayNAAF.includes(label)) {
                console.log(`Match found for: ${label}`);
            } else {
                console.log(`No match for: ${label}`);
            }
        });
        
        // Optionally, you can add assertions
       // referenceArrayNAAF.forEach(refLabel => {
        //    this.expect(ariaLabels)(refLabel);
       // });
        
            

}
//await this.page.getByLabel(this.testdata.serviceLevel).nth(0).click();
}

    async selectServiceLevelAddInfo() {
        
        
const items = this.page.locator('#serviceLevel_list p-dropdownitem li');
const count = await items.count();
for (let i = 0; i < count; i++) {
const item = items.nth(i);
const label = (await item.getAttribute('aria-label')) ?? (await item.textContent());
if (label && label.trim() === this.testdata.serviceLevel) { await item.click(); break; }
}
        
    }
    async selectBrokerageAddInfo() {
        if (this.testdata.type == 'NAAF') {
            await this.page.locator(this.importBrokerage).click({force:true});
            await this.page.locator(this.firsTimeBrokerage).nth(0).click({force:true});
        }
        else{
            
            await this.page.locator(this.importBrokerage).click({force:true});
            await this.page.locator(this.firsTimeBrokerage).nth(0).click({force:true});
        }
        }

    
    async provideCargoDetailsAddInfo() {

        await this.page.waitForTimeout(5000);
        //await this.page.commodity.click();
        await this.page.fill(this.commodity, this.testdata.commodityDesc);
        await this.page.waitForTimeout(5000);
        await this.page.getByLabel(this.testdata.commodityDesc).first().click();
        await this.page.fill(this.cargovalue, this.testdata.cargoValue);
        await this.page.fill(this.quantity, this.testdata.quantity);
        await this.page.fill(this.weight, this.testdata.weightPerPiece);
        await this.page.fill(this.length, this.testdata.length);
        await this.page.fill(this.width, this.testdata.width);
        await this.page.fill(this.height, this.testdata.height);
    }
    async selectGeneralCargoandSubmitAddInfo() {

        await this.page.click(this.generalcargo);
        if (await this.page.locator(this.noSpecialHandling).isVisible())
            await this.page.locator(this.noSpecialHandling).click()


        await this.page.click(this.continueAddInfoCTA);

    }
    async validateSkeletonLoaderReview() {
        this.page.waitForTimeout(9000);
        await this.expect(this.page.locator(this.skeletonLoader)).toBeVisible()
    }


    async selectCheckBoxAndSubmitRequestPickUpCTAReview() {
        await this.page.locator(this.approveChargesCheckBox).click()
        await this.page.locator(this.submitRequestPickupCTA).click()
    }
    async saveShipmentNumberAndQuoteIDBookingConfirmation() {
        const quoteId = await this.page.locator(this.shipmentNumber).nth(4).textContent()
        console.log(quoteId)
        const shipmentId = await this.page.locator(this.shipmentNumber).nth(0).textContent()
        console.log(shipmentId)
        //await expect(this.page.locator("").textContent().contains(shipmentId))
    }

    async waitForValue()
    {
        const valueOfCountry=await this.page.locator("//*[contains(@name,('sourceFromCountry'))]")
         
  const attributeName = 'value'; // Replace with the attribute you're checking

  let attributeValue = await valueOfCountry.getAttribute(attributeName);
  console.log(attributeValue)
;
  let attempts = 0;
  const maxAttempts = 10;
  const delayMs = 500; // Milliseconds to wait between attempts

  while (attributeValue === null && attempts < maxAttempts) {
    try {
      attributeValue = await valueOfCountry.getAttribute(attributeName);
    } catch (error) {
      // Handle cases where the element might not be present yet
      console.log(`Element not found or attribute not present yet. Attempt ${attempts + 1}`);
    }
    if (attributeValue === null) {
      await this.page.waitForTimeout(delayMs);
      attempts++;
    }
  }
    }
    async requestPickup() {
        await this.selectBookTab();
        await this.clickOnStartPickuprequest();
       
        await this.clickOnPayorAccount();
        await this.page.waitForTimeout(10000);
        await this.waitForValue();
       await this.selectCargoReady();        await this.selectPickupResidential();
        await this.selectPickupLoadingdock();
        await this.fillRouteScreenShipperInfo();
        await this.fillRouteDeliveryInformation();
        await this.selectDeliveryLoadingdock();
        await this.cargoDeliveryDate();
        await this.selectDeliveryResidential();
        await this.fillRouteDeliveryContactInformation();
        await this.clickOnRouteContinue();
        await this.validateServiceLevelDropdownOptions();
        await this.selectServiceLevelAddInfo();
        await this.selectBrokerageAddInfo();
        await this.provideCargoDetailsAddInfo();
        await this.selectGeneralCargoandSubmitAddInfo();
        await this.validateSkeletonLoaderReview();
        await this.selectCheckBoxAndSubmitRequestPickUpCTAReview();
        await this.saveShipmentNumberAndQuoteIDBookingConfirmation();
await this.page.close();


    }


}

module.exports = DirectBooking;