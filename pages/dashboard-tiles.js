
const tilesData = JSON.parse(JSON.stringify(require('../utilities/testdata/Dashboard-tiles.json')));
class Dashboard {
    constructor(page, expect) {
        this.expect = expect
        this.page = page
        this.usertype = 'Pricing'
        this.addTileCTA = ".upsscs-icon-plusCircle"
        this.addToDashboardCTA = ".add-txt"
        this.availableOnDBTabMessage = "//*[@automationdata_id='overviewtabid']"
        this.tab = "//a[@role='tab' and @aria-selected='false']"
        this.tabText = "//*[@class='p-tabview-title ng-star-inserted']"
        this.closeModalCTA = '.upsscs-icon-cross'
        this.myProfileSetupCTA = '//*[@automationdata_id="myprofilesetupid"]'
        this.myProfileSetupTile = '//*[@automationdata_id="profileUpdateSection"]'
        this.myProfileText = '//*[@class="my-profile-heading"]'
        this.getANewQuoteTile = '//*[@automationdata_id="getAQuoteNew"]'
        this.fromCountry = '#fromCountry'
        this.toCountry = '#toCountry'
        this.getANewQuoteCTA = "//button[@type='submit' and @aria-label='Get a New Quote']"
        this.getANewQuotePageText = '//*[@automationdata_id="quoteairid"]'
        this.trackAShipmentTile = "//*[@automationdata_id='trackShipment']"
        this.trackAShipmentEnterNumber = '//*[@automationdata_id="trackingNum"]'
        this.trackAShipmentCTA = "//button[@type='submit' and @aria-label='Track']"
        this.trackAShipmentText = '//*[@id="searchByLabel"]'
        this.settingUpForSuccessTile = '//*[@automationdata_id="settingUpForSuccess"]'
        this.myTemplatesTile = '//*[@automationdata_id="templatesTile"]'
        this.myTemplateText='//*[@id="saved-manage-template"]'

        this.documentManagerTile = '//*[@automationdata_id="myDocuments"]'
        this.mySavedQuotesTile = '//*[@automationdata_id="savedQuote"]'
        this.myShipmentsTile = '//*[@automationdata_id="shipments"]'
        this.newsAndMarketUpdatesTile = '//*[@automationdata_id="newsMarketUpdates"]'
        this.newsAndMarketText='//a[@type="button"]'
        this.pricingRequestTile='//*[@automationdata_id="requestsTile"]'
        this.pricingRequestCTA='//*[@automationdata_id="viewAllRequests"]'
        this.pricingRequestText='//*[contains(text(),"All Custom Quote Requests")]'
        this.requestPickupTile = '//*[@automationdata_id="requestPickup"]'
        this.requestAPickupCTA='//*[@aria-label="Request a Pickup"]'
        this.requestAPickupText='//*[@automationdata_id="payorAccountId"]'
        this.resourcesTile='//*[@automationdata_id="resourcesTile"]'
        this.settingUpForSuccessTile='//*[@automationdata_id="settingUpForSuccess"]'
        this.pricingAssignQuotesTile='//*[@automationdata_id="assignedQuotes"]'
        this.pricingAssignedQuotesText='//*[@aria-label="Quotes"]'
        
        //'//*[@]'
    }
    async validateTiles() {
        await this.navigateToDashboard()
        await this.addTilesOnDB()
    }


    async navigateToDashboard() {

        // await this.page.waitForTimeout(900000);
        await this.page.getByRole('link', { name: 'Dashboard' }).click();

    }
    async addTilesOnDB() {    //await this.page.waitForTimeout(900000);
        await this.expect(this.page.locator(this.addTileCTA)).toBeVisible();
        await this.page.locator(this.addTileCTA).click();
        await this.page.waitForTimeout(10000)
        const numberOfAvailableTiles = await this.page.locator(this.addToDashboardCTA).count()
        console.log(numberOfAvailableTiles)
        if (numberOfAvailableTiles > 0) {
            for (let count = numberOfAvailableTiles - 1; count >= 0; count--) {
                await this.page.locator(this.addToDashboardCTA).nth(count).click()

                await this.page.waitForSelector('circle', { state: 'hidden' });
            }
        }
        //const noTileAvaialblemessage = 'All available tiles are already being displayed on your dashboard.'
        //const locatorText=page.locator("//*[@automationdata_id='overviewtabid']").nth(1)
        const actualNoTileAavailableMessage = await this.page.locator(this.availableOnDBTabMessage).nth(1).innerText()
        console.log(actualNoTileAavailableMessage)
        await this.page.locator(this.tab).nth(1).click();
        const actualTileOnDashboardMessage = await this.page.locator(this.tabText).nth(3).innerText()
        console.log(actualTileOnDashboardMessage)
        if (this.usertype == 'Lasso') {
            const expDashboardTileCount = tilesData.Lasso
            console.log(expDashboardTileCount)
            if (actualTileOnDashboardMessage.includes(expDashboardTileCount)) {
                console.log('it is valid that tile count is ' + expDashboardTileCount)
                await this.closeModal();
                await this.scrollAllTiles();
                await this.dashboardClickEachTile(this.usertype)

            }
        }
        else if (this.usertype == 'Pricing') {
            const expDashboardTileCountPricing = tilesData.Pricing
            console.log(expDashboardTileCountPricing)
            if (actualTileOnDashboardMessage.includes(expDashboardTileCountPricing)) {
                console.log('it is valid that tile count is ' + expDashboardTileCountPricing)
                await this.closeModal();
                await this.scrollAllTiles();
                await this.dashboardClickEachTile(this.usertype)
            }
        }
        else if (this.usertype == 'Sales') {
            const expDashboardTileCount = tilesData.sales
            console.log(expDashboardTileCount)
            if (actualTileOnDashboardMessage.includes(expDashboardTileCount)) {
                console.log('it is valid that tile count is ' + expDashboardTileCount)
                await this.closeModal();
                await this.scrollAllTiles();
                await this.dashboardClickEachTile(this.usertype)
            }
        }
        else {
            console.log('in last block')
        }
    }
    async closeModal() {
        await this.page.locator(this.closeModalCTA).click()
    }
    async dashboardClickEachTile(usertype) {
        if (usertype == 'Lasso') {
            await this.verifyMyProfileSetupTile()
            await this.navigateToDashboard()
            await this.verifyGetANewQuoteTile()
            await this.navigateToDashboard()
            await this.verifyTrackAShipmentTile()
            await this.navigateToDashboard()
            await this.verifyMySavedQuotesTile()
            await this.navigateToDashboard()
            await this.verifyMyShipmentsTile()
            await this.navigateToDashboard()
            await this.verifyRequestPickupTile()
            await this.navigateToDashboard()
            await this.verifyMyTemplatesTile()
            await this.navigateToDashboard()
            await this.verifyDocumentsManagerTile()
            await this.verifyResourcesTile()
            await this.verifySettingUpForSuccessTile()
            await this.verifyNewsAndMarketUpdatesTile()

        }
        else if (usertype == 'Pricing') {
           // await this.verifyMyProfileSetupTile()
            //await this.navigateToDashboard()
            await this.verifyGetANewQuoteTile()
            await this.navigateToDashboard()
           // await this.verifyTrackAShipmentTile()
            //await this.navigateToDashboard()
            await this.verifyMySavedQuotesTile()
            await this.navigateToDashboard()
            await this.verifyMyShipmentsTile()
            await this.navigateToDashboard()
            await this.verifyRequestPickupTile()
            await this.navigateToDashboard()
            await this.verifyMyTemplatesTile()
            await this.navigateToDashboard()
            await this.verifyDocumentsManagerTile()
            await this.verifyPricingRequestTile()
            await this.navigateToDashboard()
            await this.pricingAssignQuotesTile()
            await this.navigateToDashboard()
            await this.verifyResourcesTile()
           
            await this.verifyNewsAndMarketUpdatesTile()



        }
        else if (usertype == 'Sales') {
//await this.verifyMyProfileSetupTile()
          //  await this.navigateToDashboard()
            await this.verifyGetANewQuoteTile()
            await this.navigateToDashboard()
            await this.verifyTrackAShipmentTile()
            await this.navigateToDashboard()
            await this.verifyMySavedQuotesTile()
            await this.navigateToDashboard()
            await this.verifyMyShipmentsTile()
            await this.navigateToDashboard()
            await this.verifyRequestPickupTile()
            await this.navigateToDashboard()
            await this.verifyMyTemplatesTile()
            await this.navigateToDashboard()
            await this.verifyDocumentsManagerTile()
            await this.verifyResourcesTile()
            await this.verifySettingUpForSuccessTile()
            await this.verifyNewsAndMarketUpdatesTile()

        }
        else {
            console.log(usertype)
        }
    }


    async verifyMyProfileSetupTile() {
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.myProfileSetupTile)).toBeVisible()
        await this.page.locator(this.myProfileSetupCTA).click()
        await this.expect(this.page.locator(this.myProfileText)).toBeVisible()

    }
    async verifyGetANewQuoteTile() {
        await this.expect(this.page.locator(this.getANewQuoteTile)).toBeVisible()
        await this.page.getByLabel('Overview').getByLabel('fromCountry').click()
       // await this.page.getByLabel('Overview').fill(tilesData.Origin);
        //await this.page.locator(this.fromCountry).click()
        await this.page.locator(this.fromCountry).fill(tilesData.Origin);
        await this.page.getByText(tilesData.Origin).click();
        await this.page.locator(this.toCountry).click()
        await this.page.locator(this.toCountry).fill(tilesData.Destination);
        await this.page.getByText(tilesData.Destination).click();
        await this.page.locator(this.getANewQuoteCTA).click();
        await this.expect(this.page.locator(this.getANewQuotePageText)).toBeVisible()
    }
    async verifyTrackAShipmentTile() {
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.trackAShipmentTile)).toBeVisible()
        await this.page.locator(this.trackAShipmentEnterNumber).click()
        await this.page.locator(this.trackAShipmentEnterNumber).fill(tilesData.TrackingNumber)
        await this.page.locator(this.trackAShipmentCTA).click()
        await this.expect(this.page.locator(this.trackAShipmentText)).toBeVisible()

    }
    async verifyMySavedQuotesTile() {
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.mySavedQuotesTile)).toBeVisible()
        await this.page.getByText('View All Saved Quotes').click();
        await this.expect(this.page.getByText('All Saved Quotes')).toBeVisible();

    }
    async verifyMyShipmentsTile() {
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.myShipmentsTile)).toBeVisible()
        await this.page.getByText('View All Shipments').click();
        await this.expect(this.page.getByText('All Shipments')).toBeVisible();

    }
    async verifyRequestPickupTile()
    {
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.requestPickupTile)).toBeVisible()
        await this.page.locator(this.requestAPickupCTA).click()
        await this.expect(this.page.locator(this.requestAPickupText)).toBeVisible();
    }
    async verifyMyTemplatesTile()
    {
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.myTemplatesTile)).toBeVisible()
        await this.page.getByText('Manage My Templates').click();
        await this.expect(this.page.locator(this.myTemplateText)).toBeVisible();
    }
    async verifyDocumentsManagerTile()
    {
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.documentManagerTile)).toBeVisible()
        
    }
    async verifyResourcesTile()
    {
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.resourcesTile)).toBeVisible()
        
    }
    async verifyNewsAndMarketUpdatesTile()
    {
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.newsAndMarketUpdatesTile)).toBeVisible()
        await this.page.locator(this.newsAndMarketCTA).click()
        await this.expect(this.page.locator(this.newsAndMarketText)).toBeVisible()
    }
    async verifySettingUpForSuccessTile()
    {
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.settingUpForSuccessTile)).toBeVisible()
        
    }
    async verifyPricingRequestTile()
    {
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.pricingRequestTile)).toBeVisible()
        await this.page.locator(this.pricingRequestCTA).click()
        await this.expect(this.page.locator(this.pricingRequestText)).toBeVisible()
    }
    async verifyPricingAssignedQuotesTile()
    {
        //View All Assigned Quotes
        await this.page.waitForTimeout(5000)
        await this.expect(this.page.locator(this.pricingAssignQuotesTile)).toBeVisible()
        await this.page.getByText('View All Assigned Quotes').click();
        await this.expect(this.page.locator(this.pricingAssignedQuotesText)).toBeVisible();
    }
    async scrollAllTiles()
    {
        let scrollCount = 0;

        const maxScrolls = 10; // Adjust as needed
        
        while (scrollCount < maxScrolls) {
        
            await page.mouse.wheel(0, 1000);
        
            scrollCount++;}
    }

}

module.exports = Dashboard;