const dimensionsTestData = JSON.parse(JSON.stringify(require('../utilities/test-data/dimensions.json')));

import { test, expect } from '@playwright/test';


class Quote {
    constructor(page, testdata) {
        this.page = page
        this.testdata = testdata
        this.quoteTab = "//*[@automationdata_id='quotemenuid']/parent::a"
        this.quoteTab = "//*[@automationdata_id='quotemenuid']/parent::a"
        this.guidedFlow = "//*[@data-pc-name='inputswitch']/div/input"
        this.fromCountry = "#fromCountry"
        this.fromCity = "(//input[@id='city'])[1]"
        this.toCountry = "#toCountry"
        this.toCity = "(//input[@id='city'])[2]"
        this.doorPickup = "(//*[@automationdata_id='doorpickupcheckid'])[1]/div/div[2]"
        this.deliverToConsignee = "(//*[@automationdata_id='doorpickupcheckid'])[2]/div/div[2]"
        this.listBox = "//ul[@role='listbox']/li[1]"
        this.linkedAccountOrigin = "//*[@automationdata_id='linkedaccountorignid']"
        this.linkedAccountDestination = "//*[@automationdata_id='linkedaccountdestinationid']"
        //  this.originAccount="(//ups-gff-linked-account-selector/div/p-autocomplete/div/input)"
        // this.destinationAccount="(//ups-gff-linked-account-selector/div/p-autocomplete/div/input)[2]"
        this.originAccount = "//*[@id='sourceDestination']/div[3]/div[1]/ups-gff-source-type-selection/div/div/upsgff-source-account-selection/div[1]/div/ups-gff-linked-account-selector/div/p-autocomplete/div/input"
        this.destinationAccount = "//*[@id='sourceDestination']/div[3]/div[2]/ups-gff-source-type-selection/div/div/upsgff-source-account-selection/div[1]/div/ups-gff-linked-account-selector/div/p-autocomplete/div/input"
        this.prepaid = "//*[@automationdata_id='prepaidtermid']"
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
        this.currency="//*[@id='currency']"
        this.noSpecialHandling = "//button[text()=' No Special Handling ']"
        this.generalCargo = "//*[@automationdata_id='generalcargoid']"
        this.submit = "//*[@automationdata_id='savetemplatebuttonid']"
        this.quoteResults = "//span[contains(text(),'Results ')]"
        this.fcl20ftstandarddrycontainer = "//*[@id='ContSize0_list']/li[2]"
        this.fcl40fthighcubecontainer = "//*[@id='ContSize0_list']/li[3]"
        this.fclcontainer = "//*[@id='ContSize0']"
        this.fclnoofcontainers = "//*[@automationdata_id='palletsid']"
        this.fclcommoditydropdown = "//*[@automationdata_id='commodityboxid']"
        this.specialConsiderations = "//*[@automationdata_id='selecialconsiderationid']"
        this.hazardous = "//*[@name='isHazardous']/parent::div/parent::div/parent::p-checkbox"
        this.tempControl="//*[@name='isTemperatureControlled']/parent::div/parent::div/parent::p-checkbox"
        this.shipmentTotalsToggle = "//*[@id='cargoDetails']/div[2]/form/div[3]/div/div[2]/div"
        this.totalQuantity = "#totalQuantity"
        this.totalWeight = "#totalWeight"
        this.totalVolume = "#totalVolume"
        this.stackableYes = "//*[@automationdata_id='stackableid']"
        this.stackableNo = "//*[@automationdata_id='nonstackableid']"
        this.stackableIDK = "//*[@automationdata_id='dontkonwstackableid']"
        this.tiltableYes = "//*[@automationdata_id='tiltableid']"
        this.tiltableNo = "(//*[@automationdata_id='nonstackableid'])[2]"
        this.tiltableIDK = "(//*[@automationdata_id='dontkonwstackableid'])[2]"
        this.forkliftYes = "//*[@automationdata_id='forkliftYesId']"
        this.forkliftNo = "//*[@automationdata_id='forkliftNoId']"
        this.forkliftIDK = "//*[@automationdata_id='forkliftDontknowId']"
        this.additionalFeesBanner = "//*[@id='cargoDetails']/div[2]/ups-gff-info-banner/div/div[2]/div/p"
        this.RestrictedBannerTitle = "//h2[normalize-space()='Restricted Commodity']"
        this.RestrictedBannertext = "//p[@class='note-text']"
        this.RestrictedBannerlassoLink = "//a[normalize-space()='customer support.']"
        this.RestrictedBannerupserLink = "//a[normalize-space()='Click here']"
   this.multilaneDoorCTA = '//addon-route-option'
        this.multilaneDoorModalPortSelection = '//*[@type="search" and @aria-label="Bill to Account"]'
        this.multilaneDoorModalDoneCTA = "//button[contains(text(),'Done')]"
        this.multilaneOriginPort = '//*[@for="nearbyRouteOptions1"]/parent::div'
        this.multilaneDestinationPort = '//*[@for="nearbyRouteOptions2"]/parent::div'
        this.multilaneFCLOriginPort = '//*[@for="nearbyRouteOptions1"]'
        this.multilaneFCLDestinationPort = '//*[@for="nearbyRouteOptions2"]'
        this.editShipmentCTA = "//*[contains(text(),'Edit')]"
        this.quotePageViaText = "//*[@class='booking-summary-heading-container']/following-sibling::div[3]"
        this.quoteChangeCTA = "//*[@class='booking-summary-heading-container']/following-sibling::div[3]"
        this.changePortViaText = "//addon-route-option/section/p"
        this.quotePageSavetemplateCTA = "//*[@automationdata_id='buttonsavetemplatestepfourid']"
        this.enterQuoteNameInputBox = "//*[@automationdata_id='templatenamemodalid']"
        this.savetemplateCTA = "//*[@automationdata_id='savetemplatemodalbuttonid']"
        this.quoteTabCTA = "//*[@automationdata_id='quotemenuid']"
        this.recentTemplatesCTA = "//*[contains(text(),' Recents / Templates ')]"
        this.SpecificAccountselect = "//div[text()=' Results ']//parent::li//following-sibling::li"
        this.prohibitedcommodityErrorDetails = "//div[@class='error-message']"
         this.TPSCheckBox = "(//div[@class='p-checkbox-box'])[2]"
        this.TPSCSS = "//p-radiobutton[@automationdata_id='tpsID']//div[@class='p-radiobutton-box']"
        this.TPSSSR = "//p-radiobutton[@automationdata_id='tpsID1']/div/div[@class='p-radiobutton-box p-highlight']/span[@class='p-radiobutton-icon']"
        this.TPSSSR_S = "//p-checkbox[@name='ssrS']/div/div[@class='p-checkbox-box']"
        this.TPSCSS_Disabled = "//*[contains(@class, 'ups-radio_disabled')  and @for='upsgff-group16_CSS' ]"
        this.TPSCSS_Disabled_Text = "//span[contains(text(),'Constant Surveillance Service (CSS) is not available due to un-serviceable locations selected for origin and/or destination.')]";
        this.TPS_Temp_Control_Disabled = "//*[contains(@class, 'ups-radio_disabled')  and @for='upsgff-isTemperatureControlled_false']"
        this.refreshButton="//button[contains(text(),'Refresh') or contains(text(),'refresh') or @aria-label='Refresh' or contains(@class,'refresh')]"
        

    }

    async toggleGuidedToNonGuided() {

        if (await this.page.locator(this.guidedFlow).isChecked())
            await this.page.locator('//*[@data-pc-name="inputswitch"]/span').click();

    }

    async selectQuote() {
        try {
            // Handle refresh button if it appears before accessing quote tab
            await this.handleRefreshButton();
            await this.page.waitForTimeout(2000);
            await this.page.click(this.quoteTab);
        } catch(err) {
            console.log('Error selecting quote tab:', err.message);
            // Try one reload if click fails
            await this.page.reload({ waitUntil: 'networkidle' });
            await this.handleRefreshButton();
            await this.page.click(this.quoteTab);
        }
    }

    async selectMode(mode) {


        await this.page.locator("//*[@automationdata_id='quote" + mode + "id']").click()
        await this.page.waitForSelector(this.fromCountry)

    }

    async selectOrigin() {

        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA') {

            const value = await this.page.locator(this.doorPickup).getAttribute('data-p-highlight')
            if (`${value}` == 'false')
                await this.page.locator(this.doorPickup).click()

            if ((this.testdata.account.includes('shipper') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
                await this.selectOriginAccount(this.testdata.fromAccount)
            else
                await this.selectOriginCity(this.testdata.fromCountry, this.testdata.fromCity)

        }

        if (this.testdata.movementType == 'ATA' || this.testdata.movementType == 'ATD') {

            const value = await this.page.locator(this.doorPickup).getAttribute('data-p-highlight')
            if (`${value}` == 'true')
                await this.page.locator(this.doorPickup).click()

            if ((this.testdata.account.includes('shipper') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
                await this.selectOriginAccount(this.testdata.fromAccount)
            else
                await this.selectOriginPort(this.testdata.fromCountry, this.testdata.fromPort)
        }

    }

    async selectDestination() {
        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD') {

            const value = await this.page.locator(this.deliverToConsignee).getAttribute('data-p-highlight')
            if (`${value}` == 'false')
                await this.page.locator(this.deliverToConsignee).click()

            if ((this.testdata.account.includes('consignee') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
                await this.selectDestinationAccount(this.testdata.toAccount)
            else
                await this.selectDestCity(this.testdata.toCountry, this.testdata.toCity)

        }

        if (this.testdata.movementType == 'ATA' || this.testdata.movementType == 'DTA') {

            const value = await this.page.locator(this.deliverToConsignee).getAttribute('data-p-highlight')
            if (`${value}` == 'true')
                await this.page.locator(this.deliverToConsignee).click()

            if ((this.testdata.account.includes('consignee') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
                await this.selectDestinationAccount(this.testdata.toAccount)
            else
                await this.selectDestPort(this.testdata.toCountry, this.testdata.toPort)
        }

    }
    async selectMultilaneOrigin() {

        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA') {

            const value = await this.page.locator(this.doorPickup).getAttribute('data-p-highlight')
            if (`${value}` == 'false')
                await this.page.locator(this.doorPickup).click()

            if ((this.testdata.account.includes('shipper') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
                await this.selectOriginAccount(this.testdata.fromAccount)
            else
                await this.selectOriginCity(this.testdata.fromCountry, this.testdata.fromCity)
            await this.selectDoorMultilaneCheckbox()

        }

        if (this.testdata.movementType == 'ATA' || this.testdata.movementType == 'ATD') {

            const value = await this.page.locator(this.doorPickup).getAttribute('data-p-highlight')
            if (`${value}` == 'true')
                await this.page.locator(this.doorPickup).click()

            if ((this.testdata.account.includes('shipper') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
                await this.selectOriginAccount(this.testdata.fromAccount)
            else
                await this.selectOriginPort(this.testdata.fromCountry, this.testdata.fromPort)
            await this.selectPortMultilaneCheckbox()
        }

    }

    async selectMultilaneDestination() {
        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD') {

            const value = await this.page.locator(this.deliverToConsignee).getAttribute('data-p-highlight')
            if (`${value}` == 'false')
                await this.page.locator(this.deliverToConsignee).click()

            if ((this.testdata.account.includes('consignee') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
                await this.selectDestinationAccount(this.testdata.toAccount)
            else
                await this.selectDestCity(this.testdata.toCountry, this.testdata.toCity)
            await this.selectDoorMultilaneCheckbox()

        }

        if (this.testdata.movementType == 'ATA' || this.testdata.movementType == 'DTA') {

            const value = await this.page.locator(this.deliverToConsignee).getAttribute('data-p-highlight')
            if (`${value}` == 'true')
                await this.page.locator(this.deliverToConsignee).click()

            if ((this.testdata.account.includes('consignee') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
                await this.selectDestinationAccount(this.testdata.toAccount)
            else
                await this.selectDestPort(this.testdata.toCountry, this.testdata.toPort)
            await this.selectPortMultilaneCheckbox()
        }

    }

    async selectOriginCity(country, city) {
        await this.page.fill(this.fromCountry, country);
        await this.page.getByLabel(country).click();
        await this.page.fill(this.fromCity, city);
        await this.page.getByLabel(city).first().click()
    }

    async selectDestCity(country, city) {
        await this.page.fill(this.toCountry, country);
        await this.page.getByLabel(country).click();
        await this.page.fill(this.toCity, city);
        await this.page.getByLabel(city).first().click();
    }

    async selectOriginPort(country, port) {
        await this.page.fill(this.fromCountry, country);
        await this.page.getByLabel(country).click();
        await this.page.fill(this.fromCity, port);
        // await this.page.waitForSelector(this.listBox);
        await this.page.waitForTimeout(2000)
        await this.page.locator(this.fromCity).press('ArrowDown');
        //await this.page.locator(this.fromCity).press('Enter');
        //await this.page.waitForTimeout(2000)


    }

    async selectDestPort(country, port) {
        await this.page.fill(this.toCountry, country);
        await this.page.getByLabel(country).click();
        await this.page.fill(this.toCity, port);
        // await this.page.waitForSelector(this.listBox);
        //await this.page.pause()
        await this.page.waitForTimeout(2000)
        await this.page.locator(this.toCity).press('ArrowDown');
        //await this.page.locator(this.toCity).press('Enter');
        //await this.page.waitForTimeout(2000)

    }

    async selectOriginAccount(account) {
        await this.page.locator(this.linkedAccountOrigin).click()
        await this.page.fill(this.originAccount, account);
        // await this.page.waitForSelector(this.listBox);
        await this.page.waitForTimeout(2000)
        

        await this.page.locator(`//li[contains(@class,"p-autocomplete-item")][.//*[contains(text(), "${account}")]]`).first().click();
       
        //await this.page.locator('#account_1').getByText(account).click();
        // await this.page.locator(this.originAccount).press('ArrowDown');
        // await this.page.waitForTimeout(2000)
        // await this.page.locator(this.originAccount).press('Enter');

    }

    async selectDestinationAccount(account) {
        await this.page.locator(this.linkedAccountDestination).click()
        await this.page.fill(this.destinationAccount, account);
        // await this.page.waitForSelector(this.listBox);
        await this.page.waitForTimeout(2000)
        await this.page.locator(`//li[contains(@class, "p-autocomplete-item")][.//*[contains(text(), '${account}')]]`).first().click();
         //await this.page.locator('#account_1').getByText(account).click();
        // await this.page.locator(this.destinationAccount).press('ArrowDown');
        // await this.page.waitForTimeout(2000)
        // await this.page.locator(this.destinationAccount).press('Enter');

    }


    async selectIncoterm() {
        if (this.testdata.incoterm == 'prepaid')
            this.page.locator(this.prepaid).click()
        if (this.testdata.incoterm == 'collect')
            this.page.locator(this.collect).click()
        if (this.testdata.incoterm == 'thirdparty') {
            this.page.locator(this.thirdparty).click()
            this.page.fill(this.thirdpartyAccount, this.testdata.accountTP)
            await this.page.waitForTimeout(2000)
            await this.page.locator(this.thirdpartyAccount).press('ArrowDown');
            await this.page.waitForTimeout(2000)
            await this.page.locator(this.thirdpartyAccount).press('Enter');
        }


    }

    async provideCargoDetails() {
if(this.testdata.mode=='fcl'){
    await this.provideFCLCargoDetails()
}
else{
await this.page.locator(this.commodity).waitFor({ state: 'visible' });
        await this.page.waitForTimeout(5000);
        //await this.page.locator(this.commodity).click();
        await this.page.fill(this.commodity, this.testdata.commodityDesc);
        await this.page.waitForTimeout(5000);
        await this.page.getByLabel(this.testdata.commodityDesc).first().waitFor({ state: 'visible' });
        await this.page.getByLabel(this.testdata.commodityDesc).first().click();
}
        await this.page.fill(this.cargovalue, this.testdata.cargoValue);
        if (this.testdata.dimensions == 'cargoDetails') {
            await this.page.fill(this.quantity, dimensionsTestData.cargoDetails.quantity);
            await this.page.fill(this.weight, dimensionsTestData.cargoDetails.weightPerPiece);
            await this.page.fill(this.length, dimensionsTestData.cargoDetails.length);
            await this.page.fill(this.width, dimensionsTestData.cargoDetails.width);
            await this.page.fill(this.height, dimensionsTestData.cargoDetails.height);
        }
        if (this.testdata.dimensions == 'shipmentTotals') {


            await this.page.locator(this.shipmentTotalsToggle).click()
            await this.page.fill(this.totalQuantity, dimensionsTestData.shipmentTotals.quantity);
            await this.page.fill(this.totalWeight, dimensionsTestData.shipmentTotals.weight);
            await this.page.fill(this.totalVolume, dimensionsTestData.shipmentTotals.volume);

        }

        await this.provideStackableTiltableForklift()
    }

    async provideCargoDetailsForCustomQuotes() {


        await this.page.waitForTimeout(5000);
        //await this.page.commodity.click();
        await this.page.fill(this.commodity, this.testdata.commodityDesc);
        await this.page.waitForTimeout(5000);
        await this.page.getByLabel(this.testdata.commodityDesc).first().click();
        await this.page.fill(this.cargovalue, this.testdata.cargoValue);
        await this.page.fill(this.quantity, this.testdata.cargoDetails.quantity);
        await this.page.fill(this.weight, this.testdata.cargoDetails.weightPerPiece);
        await this.page.fill(this.length, this.testdata.cargoDetails.length);
        await this.page.fill(this.width, this.testdata.cargoDetails.width);
        await this.page.fill(this.height, this.testdata.cargoDetails.height);
        await this.page.locator(this.currency).first().click();
         //await this.page.fill(this.currency, 'USD');
        await this.page.waitForTimeout(5000);
        await this.page.getByLabel('USD').first().click();


    }

    async provideFCLCargoDetails() {
        await this.page.waitForTimeout(5000);
        await this.page.getByLabel('Commodity').click();
       
        await this.page.fill(this.commodity, this.testdata.commodityDesc);
        await this.page.waitForTimeout(5000);
        await this.page.getByLabel(this.testdata.commodityDesc).click();
        await this.page.fill(this.cargovalue, this.testdata.cargoValue);
        await this.page.waitForTimeout(5000);
        await this.page.click(this.fclcontainer);
        await this.page.fill(this.fclcontainer,' ');
        await this.page.fill(this.fclcontainer,'20 ft Standard Dry');
        await this.page.click(this.fcl20ftstandarddrycontainer);
        await this.page.fill(this.fclnoofcontainers, this.testdata.quantity)
    }


    async provideStackableTiltableForklift() {

        if (dimensionsTestData.stackable == 'yes')
            await this.page.locator(this.stackableYes).click();
        if (dimensionsTestData.stackable == 'no')
            await this.page.locator(this.stackableNo).click();
        if (dimensionsTestData.stackable == 'idk')
            await this.page.locator(this.stackableIDK).click();

        if (dimensionsTestData.tiltable == 'yes')
            await this.page.locator(this.tiltableYes).click();
        if (dimensionsTestData.tiltable == 'no')
            await this.page.locator(this.tiltableNo).click();
        if (dimensionsTestData.tiltable == 'idk')
            await this.page.locator(this.tiltableIDK).click();

        if (dimensionsTestData.forklift == 'yes')
            await this.page.locator(this.forkliftYes).click();
        if (dimensionsTestData.forklift == 'no')
            await this.page.locator(this.forkliftNo).click();
        if (dimensionsTestData.forklift == 'idk')
            await this.page.locator(this.forkliftIDK).click();

    }


    async selectGeneralCargoandSubmit() {

        await this.page.click(this.generalCargo);
       

        await this.page.click(this.submit);
        await this.page.getByLabel(this.quoteResults).isVisible()
    }

    async selectSpecialConsHazardous() {

        await this.page.click(this.specialConsiderations);
        await this.page.waitForTimeout(2000)
        //await this.page.click(this.hazardous);

         if (await this.page.locator(this.noSpecialHandling).isVisible())
            await this.page.locator(this.noSpecialHandling).click()
``

        await this.page.click(this.submit);
        await this.page.getByLabel(this.quoteResults).isVisible()
    }

    async selectSpecialConsTempControl() {

        await this.page.click(this.specialConsiderations);
        await this.page.waitForTimeout(2000)
        await this.page.click(this.hazardous);
        await this.page.locator(this.tempControl).click();

        if (await this.testdata.tempControlType == 'Active')
            await this.page.locator('label').filter({ hasText: 'Active , Heated and' }).locator('p-radiobutton div').nth(2).click();
        if (await this.testdata.tempControlType == 'Passive')
            await this.page.locator('label').filter({ hasText: 'Passive (Common) , Packaging' }).locator('p-radiobutton div').nth(2).click();



        await this.page.click(this.submit);
        await this.page.getByLabel(this.quoteResults).isVisible()
    }


    async verifyAdditionalFeesBanner() {

        if ((this.testdata.productType == 'North American Air Freight') && (dimensionsTestData.stackable == 'no' || dimensionsTestData.stackable == 'idk'
            || dimensionsTestData.tiltable == 'idk' || dimensionsTestData.tiltable == 'no')) {

            await expect(this.page.locator(this.additionalFeesBanner)).isVisible()
        }
    }

    async createQuote() {
       // await this.page.locator("div#onetrust-close-btn-container").click();
        await this.selectQuote()
        await this.toggleGuidedToNonGuided()
        await this.selectMode(this.testdata.mode)
        //await this.page.pause()
        await this.selectOrigin()
        await this.selectDestination()
        await this.selectIncoterm()
        if (this.testdata.mode == 'fcl') {
            await this.provideFCLCargoDetails()
        }
        else {
            await this.provideCargoDetails()
        }

        await this.selectGeneralCargoandSubmit()
       // await this.page.pause()
    }


    async createRerateQuote() {

        await this.selectOrigin()
        await this.selectDestination()
        await this.selectIncoterm()
        if (this.testdata.mode == 'fcl') {
            await this.provideFCLCargoDetails()
        }
        else {
            await this.provideCargoDetails()
        }

        await this.selectGeneralCargoandSubmit()

    }
    async createCustomQuote() {
        await this.selectQuote()
        await this.toggleGuidedToNonGuided()
        await this.selectMode(this.testdata.mode)
        await this.selectOrigin()
        await this.selectDestination()
        await this.selectIncoterm()
        
        if (this.testdata.mode == 'fcl') {
            await this.provideFCLCargoDetails()
        }
        else {
            await this.provideCargoDetailsForCustomQuotes()
        }

        if(this.testdata.nonConfReason == "Hazardous Goods" || this.testdata.nonConfReason == "Lithium Batteries")
        {

            await this.selectSpecialConsHazardous()
        }
        else if(this.testdata.nonConfReason=='Temperature Control')
        {

            await this.selectSpecialConsTempControl()
        }
        else
            await this.selectGeneralCargoandSubmit()

    }

    async restrictedCommmodityBasedCreateCustomQuote(usertype, context) {
        await this.selectQuote()
        await this.toggleGuidedToNonGuided()
        await this.selectMode(this.testdata.mode)
        await this.selectOrigin()
        await this.selectDestination()
        await this.selectIncoterm()
        if (this.testdata.mode == 'fcl') {
            await this.provideFCLCargoDetails();
            await this.validateRestrictedBanner(usertype, context);
        }
        else {
            await this.provideCargoDetails();
            await this.validateRestrictedBanner(usertype, context);
        }
        await this.page.click(this.submit);
        await this.page.getByLabel(this.quoteResults).isVisible();

    }

    async validateRestrictedBanner(usertype, context) {
        var Restrictedtext;
        var urllink;
        var link;
        if (usertype == 'lasso') {
            urllink = 'https://ups-help.freshdesk.com/support/tickets/new?ticket_form=restricted_commodity_approval_request';
            link = await this.page.locator(this.RestrictedBannerlassoLink);
            Restrictedtext = "You can still continue but a UPS rep will need to provide a custom quote. To avoid this in the future and get instant rates for restricted commodities, request approval for your account by contacting customer support.";

        }
        else if (usertype == 'upser') {
            urllink = 'https://forms.office.com/pages/responsepage.aspx?id=TQ5S56DVjUien5Sfqufc6NCWbZYKWHZCmTyT61Ydb-1URjQzUkVFVDdCTzFMOFI5TVU1Q1NIUEVCUy4u';
            link = await this.page.locator(this.RestrictedBannerupserLink);
            Restrictedtext = "The account you are quoting does not have an active approval for this commodity. Click here to request approval."
        };
        await expect(this.page.locator(this.RestrictedBannertext)).toContainText(Restrictedtext);
        await expect(this.page.locator(this.RestrictedBannerTitle)).toContainText('Restricted Commodity');
        const newpage = await Promise.all(
            [
                context.waitForEvent('page'),
                link.press('Meta+Enter'),
            ]);
        const newTab = newpage[0];
        await expect(newTab.url()).toContain(urllink);
        newTab.close();
    }
    async createMultilaneQuote() {
        await this.selectQuote()
        await this.toggleGuidedToNonGuided()
        await this.selectMode(this.testdata.mode)
        await this.selectOrigin()
        await this.selectDestination()
        await this.selectMultilaneOrigin(this.testdata.originPort)
        await this.selectMultilaneDestination(this.testdata.destinationPort)
        await this.selectIncoterm()
        if (this.testdata.mode == 'fcl') {
            await this.provideFCLCargoDetails()
        }
        else {
            await this.provideCargoDetails()
        }

        await this.selectGeneralCargoandSubmit()
        await this.page.waitForTimeout(20000);

    }
    async selectMultilaneOrigin(port) {
        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA') {
            await this.page.locator(this.multilaneDoorCTA).first().click()
            await this.page.fill(this.multilaneDoorModalPortSelection, port);
            await this.page.getByLabel(port).first().click();
            await this.page.waitForTimeout(10000)
            await this.page.locator(this.multilaneDoorModalDoneCTA).click({force: true })
        }
        if (this.testdata.movementType == 'ATA' || this.testdata.movementType == 'ATD') {
            if (this.testdata.productType == 'LCL') {
                await this.page.locator(this.multilaneOriginPort).click({ force: true })
            }
            else {
                await this.page.locator(this.multilaneFCLOriginPort).click({ force: true })
            }

        }
    }
    async selectMultilaneDestination(desport) {
        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD') {
            await this.page.locator(this.multilaneDoorCTA).nth(1).click()
            await this.page.fill(this.multilaneDoorModalPortSelection, desport);
            await this.page.getByLabel(desport).first().click();
            await this.page.waitForTimeout(10000)
            await this.page.locator(this.multilaneDoorModalDoneCTA).click({ force: true })
        }
        if (this.testdata.movementType == 'ATA' || this.testdata.movementType == 'DTA') {
            if (this.testdata.productType == 'LCL') {
                await this.page.locator(this.multilaneDestinationPort).click()
            }
            else {
                await this.page.locator(this.multilaneFCLDestinationPort).click({ force: true })
            }
        }
    }
    async validateViaText() {
        try{
        await this.page.locator(this.editShipmentCTA).nth(0).click();
        await expect(this.page.locator(this.quotePageViaText).nth(0)).toContainText(`(via ${this.testdata.originPort})`)
        await expect(this.page.locator(this.quotePageViaText).nth(1)).toContainText(`(via ${this.testdata.destinationPort})`)
        await this.page.locator(this.quotePageSavetemplateCTA).click()
        const templatename = await this.getRandomName(this.testdata.originPort, this.testdata.productType, 15)
        //const templateName= await this.page.locator("//*[@automationdata_id='templatenamemodalid']").innerText()
        await this.page.locator(this.enterQuoteNameInputBox).fill(`${templatename}`)
        console.log(`this is the template name ${templatename}`)
        await this.page.locator(this.savetemplateCTA).click()
        await this.page.locator(this.quoteTab).click()
        await this.page.locator(this.quoteTab).click()
        await this.page.locator( this.recentTemplatesCTA).click()
        await expect(this.page.locator("//*[contains(text(),'" + `${templatename}` + "')]/parent::div/parent::td/following-sibling::td[2]")).toContainText(`(via ${this.testdata.originPort})`)
        await expect(this.page.locator("//*[contains(text(),'" + `${templatename}` + "')]/parent::div/parent::td/following-sibling::td[3]")).toContainText(`(via ${this.testdata.destinationPort})`)
    }catch(error)
    {
        console.log('error occured in validate via text')
    }
finally{
    await this.page.close();
}}
    async changePort()
    {
        try{
        await this.page.locator(this.editShipmentCTA).nth(0).click();
        await this.page.locator("//*[@class='booking-summary-edit-button']").nth(0).click();
        await this.page.locator("//addon-route-option/section/button").click()
        await this.page.fill(this.multilaneDoorModalPortSelection, this.testdata.changeOriginPort);
            await this.page.getByLabel(this.testdata.changeOriginPort).first().click();
            
            await this.page.locator(this.multilaneDoorModalDoneCTA).click({ force: true })
        await this.page.locator("//*[@class='upsgff-primary-cta mx-auto']").click({force: true})
        await this.page.waitForTimeout(20000)
        await expect(this.page.locator(this.changePortViaText)).toContainText(`(${this.testdata.changeOriginPort})`)
        //await expect(this.page.locator(this.quotePageViaText).nth(1)).toContainText(`(via ${this.testdata.destinationPort})`)
        }
        catch(error)
        {
            console.log(error)
        }
        finally{
            await this.page.close();
        }
        
    }
    async getRandomName(originPort, productType, length) {

        const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let result = '';

        while (result.length < length) {
            const randomIndex = Math.floor(Math.random() * chars.length);
            const char = chars.charAt(randomIndex);

            if (!result.includes(char)) {
                result += char;
            }
        }
        const finalResult = result + originPort + productType
        return finalResult;



    }
    async requestCustomQuote()
    {
        await this.page.locator('//*[@automationdata_id="sendrequestid"]').first().click()
    }
    async verifyPermissions(permissions){
    if (permissions.addressBook) {
        await expect(this.addressBookButton).toBeEnabled();
      } else {
        await expect(this.addressBookButton).toBeDisabled();
      }
    
      if (permissions.account) {
        await expect(this.linkAccountField).toBeVisible();
      } else {
        await expect(this.linkAccountField).toBeHidden();
      }
    }

    
    async validateCommodityErrorDetails(CommodityType,isValidAccountNumber) {
        await this.selectQuote()
        await this.toggleGuidedToNonGuided()
        await this.selectMode(this.testdata.mode)
        // await this.selectOrigin()
        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA') {

            const value = await this.page.locator(this.doorPickup).getAttribute('data-p-highlight')
            if (`${value}` == 'false')
                await this.page.locator(this.doorPickup).click()

            if ((this.testdata.account.includes('shipper') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
               { 
                await this.page.locator(this.linkedAccountOrigin).click()
                await this.page.fill(this.originAccount, this.testdata.fromAccount);
                await this.page.waitForTimeout(2000)
                await this.page.locator(this.SpecificAccountselect).click();
               }

            else
                await this.selectOriginCity(this.testdata.fromCountry, this.testdata.fromCity)

        }

        if (this.testdata.movementType == 'ATA' || this.testdata.movementType == 'ATD') {

            const value = await this.page.locator(this.doorPickup).getAttribute('data-p-highlight')
            if (`${value}` == 'true')
                await this.page.locator(this.doorPickup).click()

            if ((this.testdata.account.includes('shipper') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
            {
                await this.page.locator(this.linkedAccountOrigin).click()
                await this.page.fill(this.originAccount, this.testdata.fromAccount);
                await this.page.waitForTimeout(2000)
                await this.page.locator(this.SpecificAccountselect).click();
            }
            else
                await this.selectOriginPort(this.testdata.fromCountry, this.testdata.fromPort)
        }

        await this.page.waitForTimeout(5000);
        // await this.selectDestination()

        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD') {

            const value = await this.page.locator(this.deliverToConsignee).getAttribute('data-p-highlight')
            if (`${value}` == 'false')
                await this.page.locator(this.deliverToConsignee).click()

            if ((this.testdata.account.includes('consignee') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
               { 
                await this.page.locator(this.linkedAccountDestination).click()
                await this.page.fill(this.destinationAccount, this.testdata.toAccount);
                await this.page.waitForTimeout(2000)
                await this.page.locator(this.SpecificAccountselect).click();
                }
            else
                await this.selectDestCity(this.testdata.toCountry, this.testdata.toCity)

        }

        if (this.testdata.movementType == 'ATA' || this.testdata.movementType == 'DTA') {

            const value = await this.page.locator(this.deliverToConsignee).getAttribute('data-p-highlight')
            if (`${value}` == 'true')
                await this.page.locator(this.deliverToConsignee).click()

            if ((this.testdata.account.includes('consignee') || this.testdata.account.includes('both') || this.testdata.account.includes('all')))
               { await this.page.locator(this.linkedAccountDestination).click()
                await this.page.fill(this.destinationAccount, this.testdata.toAccount);
                await this.page.waitForTimeout(2000)
                await this.page.locator(this.SpecificAccountselect).click(); }
            else
                await this.selectDestPort(this.testdata.toCountry, this.testdata.toPort)
        }
        await this.selectIncoterm()
        if(isValidAccountNumber==true){
            await this.provideCargoDetails();
            await this.selectGeneralCargoandSubmit()
        }     
       else if(CommodityType=="Prohibited" && isValidAccountNumber==false){
         await this.page.locator(this.commodity).waitFor({ state: 'visible' });
        await this.page.waitForTimeout(5000);
        await this.page.fill(this.commodity, this.testdata.commodityDesc);
        await this.page.waitForTimeout(5000);
        
        await this.page.getByLabel(this.testdata.commodityDesc).first().click();
        await this.page.locator(this.prohibitedcommodityErrorDetails).waitFor({ state: 'visible' });
        const PbErrorText = "We're sorry, but the commodity you selected is currently prohibited, but we're bringing in new services every day, so check back with us soon to see if the commodity restriction is lifted.";
        await expect(this.page.locator(this.prohibitedcommodityErrorDetails)).toContainText(PbErrorText);
        } else if(CommodityType=="Hazardous" && isValidAccountNumber==false){
            await this.provideCargoDetailsForCustomQuotes()
            await this.selectSpecialConsHazardous()
        }
       
       

    }

     async createCustomQuoteforTPS() {
        await this.selectQuote()
        await this.toggleGuidedToNonGuided()
        await this.selectMode(this.testdata.mode)
        await this.selectOrigin()
        await this.selectDestination()
        await this.selectIncoterm()
        await this.provideCargoDetailsForCustomQuotes()
        await this.page.waitForTimeout(2000);
        await this.page.click(this.specialConsiderations);
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.TPSCheckBox)).toBeVisible();
        await this.page.locator(this.TPSCheckBox).click();

        if(this.testdata.IsTpsCssSupportedLocation=="no"){
            if(this.testdata.case=='TPS-CSS_Disabled'){
          await expect(this.page.locator(this.TPSCSS_Disabled)).toBeVisible();
          await expect(this.page.locator(this.TPSCSS_Disabled_Text)).toBeVisible();
          console.log("CSS in disabled mode");
            }else if(this.testdata.case=='TPS_Temp_disabled'){
          await expect(this.page.locator(this.TPS_Temp_Control_Disabled)).toBeVisible();
          console.log("Temperature control in disabled mode");
            }
        } else if(this.testdata.IsTpsCssSupportedLocation=="yes"){
        if(this.testdata.nonConfReason == " Transportation Protective Service: CSS")
        {
            await this.page.locator(this.TPSCSS).click();
        }
        else if(this.testdata.nonConfReason==' Transportation Protective Service: SSR')
        {
             await this.page.locator('label').filter({ hasText: 'Signature Security Record' }).locator('p-radiobutton div').nth(2);
            await this.page.locator('label').filter({ hasText: 'Signature Security Record' }).locator('p-radiobutton div').nth(2).click();
        }
        else if(this.testdata.nonConfReason==' Transportation Protective Service: SSR-S')
        {
            await this.page.locator('label').filter({ hasText: 'Signature Security Record' }).locator('p-radiobutton div').nth(2);
            await this.page.locator('label').filter({ hasText: 'Signature Security Record' }).locator('p-radiobutton div').nth(2).click();
            // await this.page.locator(this.TPSSSR_S).click();
            await this.page.waitForTimeout(2000); 
           await this.page.locator('div').filter({ hasText: /^Signature Security Record Service-Saturday \(SSR-S\)Learn More about option$/ }).locator('div').nth(2).click();

        }
         await this.page.click(this.submit);
        await this.page.getByLabel(this.quoteResults).isVisible();
        }
        
       
        

    }

    async handleRefreshButton() {
        try {
            let maxAttempts = 10;
            let attempt = 0;
            
            while (attempt < maxAttempts) {
                await this.page.waitForTimeout(2000);
                
                // Check if refresh button is visible
                const refreshBtn = this.page.locator(this.refreshButton).first();
                const isVisible = await refreshBtn.isVisible().catch(() => false);
                
                if (isVisible) {
                    console.log(`Clicking refresh button on quote page - Attempt ${attempt + 1}`);
                    await refreshBtn.click();
                    attempt++;
                    await this.page.waitForTimeout(3000);
                } else {
                    console.log('Application loaded successfully, no refresh button found');
                    break;
                }
            }
        } catch (err) {
            console.log('No refresh button found or error:', err.message);
        }
    }
}

module.exports = Quote;