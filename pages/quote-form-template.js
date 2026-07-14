const dimensionsTestData = JSON.parse(JSON.stringify(require('../utilities/testdata/Dimensions.json')));

class NewTemplate
{
    constructor(page, testdata)
    {
        this.page=page
        this.testdata=testdata

       
        this.airMode="//*[@value='air']"
        this.allMode="//*[@value='all']"
        this.lclMode="//*[@value='ocean lcl']"
        this.fclMode="//*[@value='ocean fcl']"
        this.enterLocationOrigin="//*[@id='sourceDestination']/div/div/div[1]/div/ups-gff-source-type-selection/div/div/div[1]/button/span"
        this.enterLocationDestination="//*[@id='sourceDestination']/div/div/div[3]/div/ups-gff-source-type-selection/div/div/div[1]/button/span"
        this.selectAccountOrigin="//*[@id='sourceDestination']/div/div/div[1]/div/ups-gff-source-type-selection/div/div/div[3]/button/span"
        this.selectAccountDestination="//*[@id='sourceDestination']/div/div/div[3]/div/ups-gff-source-type-selection/div/div/div[3]/button/span"
        this.recentTemplate="//*[contains(text(),'Recents / Templates')]"
        this.expandIcon="(//*[@data-pc-name='accordiontab'])"
       this.quoteTab = "//*[@automationdata_id='quotemenuid']/parent::a"
        this.guidedFlow="//*[@data-pc-name='inputswitch']/div/input"
        this.fromCountry="#fromCountry"
        this.fromCity="(//input[@id='city'])[1]"
        this.toCountry="#toCountry"
        this.toCity="(//input[@id='city'])[2]"  
        this.doorPickup="(//*[@automationdata_id='doorpickupcheckid'])[1]/div/div[2]"
        this.deliverToConsignee="(//*[@automationdata_id='doorpickupcheckid'])[2]/div/div[2]"
        this.listBox="//ul[@role='listbox']/li[1]"
         this.linkedAccountOrigin="//*[@automationdata_id='linkedaccountorignid']"
         this.linkedAccountDestination="//*[@automationdata_id='linkedaccountdestinationid']"
        //  this.originAccount="(//ups-gff-linked-account-selector/div/p-autocomplete/div/input)"
        // this.destinationAccount="(//ups-gff-linked-account-selector/div/p-autocomplete/div/input)[2]"
        this.originAccount="//*[@id='sourceDestination']/div[2]/div[1]/ups-gff-source-type-selection/div/div/upsgff-source-account-selection/div[1]/div/ups-gff-linked-account-selector/div/p-autocomplete/div/input"
        this.destinationAccount="//*[@id='sourceDestination']/div[2]/div[2]/ups-gff-source-type-selection/div/div/upsgff-source-account-selection/div[1]/div/ups-gff-linked-account-selector/div/p-autocomplete/div/input"
        this.prepaid="//*[@automationdata_id='prepaidtermid']"
        this.collect="//*[@automationdata_id='collecttermid']"
        this.thirdparty="//*[@automationdata_id='thirdpartytermid']"
         this.thirdpartyAccount="//*[@automationdata_id='thirdparyaccountid']/div/input"
        this.commodity="#comDesc"
        this.cargovalue="//*[@automationdata_id='cargotextid']"
        this.quantity="//*[@automationdata_id='palletsid']"
        this.weight="//*[@automationdata_id='weightid']"
        this.length="//*[@automationdata_id='lengthid']"
        this.width="//*[@automationdata_id='widthid']"
        this.height="//*[@automationdata_id='heightid']"
        this.noSpecialHandling="//button[text()=' No Special Handling ']"
        this.generalcargo="//*[@automationdata_id='generalcargoid']"
        this.submit="//*[@automationdata_id='savetemplatebuttonid']"
        this.quoteResults="(//h2)[1]"
        this.fcl20ftstandarddrycontainer="//*[@id='ContSize0_list']/li[2]"
        this.fcl40fthighcubecontainer="//*[@id='ContSize0_list']/li[3]"
        this.fclcontainer="//*[@id='ContSize0']"
        this.fclnoofcontainers="//*[@automationdata_id='palletsid']"
        this.fclcommoditydropdown="//*[@automationdata_id='commodityboxid']"
        this.specialConsiderations="//*[@automationdata_id='selecialconsiderationid']"
        this.hazardous="//*[@name='isHazardous']"
        this.addBookingInfo="//*[contains(text(),'Add Booking Info')]"

        this.servicePreference="//*[@id='CA']/div/span[2]"
        this.saveButton="//*[text()=' Save ']"

        this.brokerNo="//*[@automationdata_id='brokernoid']"
       
        

    }

    async toggleGuidedToNonGuided()
    {

        if(await this.page.locator(this.guidedFlow).isChecked())
            await this.page.locator('//*[@data-pc-name="inputswitch"]/span').click();
            
    }

    async selectQuote()
    {
        await this.page.click(this.quoteTab)
         await this.page.click(this.quoteTab)
    }

    async navigateToNewTemplateForm()
    {

        await this.page.locator(this.recentTemplate).click()
  await this.page.getByText('Manage Templates').click();
  await this.page.getByRole('button', { name: 'Create New Template' }).click();
    }

    async selectMode(mode)
    {

//*[@value='air']"

await this.page.locator("(//*[@data-pc-name='accordiontab']/div/a)[1]").click()
await this.page.waitForSelector("//*[@id='"+mode+"']/p-radiobutton")
        await this.page.locator("//*[@id='"+mode+"']/p-radiobutton").click()
        
       
        //await this.page.waitForSelector(this.fromCountry)



    }

    async selectOrigin()
    {
        await this.page.locator("(//*[@data-pc-name='accordiontab']/div/a)[2]").click()
        
        if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA')
        {

            await this.page.locator(this.enterLocationOrigin).click()
            // const value=await this.page.locator(this.doorPickup).getAttribute('data-p-highlight')
            // if(`${value}`=='false')
            //     await this.page.locator(this.doorPickup).click()
                
            // if( (this.testdata.account.includes('shipper') || this.testdata.account.includes('both')) )
            //     await this.selectOriginAccount(this.testdata.fromAccount)
            // else
            await this.selectOriginCity(this.testdata.fromCountry,this.testdata.fromCity)
            
        }

        if(this.testdata.movementType == 'ATA' || this.testdata.movementType == 'ATD')
            {
                await this.page.locator(this.enterLocationOrigin).click()
                // const value=await this.page.locator(this.doorPickup).getAttribute('data-p-highlight')
                // if(`${value}`=='true')
                //     await this.page.locator(this.doorPickup).click()
                    
                // if((this.testdata.account.includes('shipper') || this.testdata.account.includes('both')))
                //     await this.selectOriginAccount(this.testdata.fromAccount)
                // else
                await this.selectOriginPort(this.testdata.fromCountry,this.testdata.fromPort)
            }

    }

    async selectDestination()
    {
        if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD')
            {
    
                await this.page.locator(this.enterLocationDestination).click()
                // const value=await this.page.locator(this.deliverToConsignee).getAttribute('data-p-highlight')
                // if(`${value}`=='false')
                // await this.page.locator(this.deliverToConsignee).click()
                    
                // if((this.testdata.account.includes('consignee') || this.testdata.account.includes('both')))
                //     await this.selectDestinationAccount(this.testdata.toAccount)
                // else
                await this.selectDestCity(this.testdata.toCountry,this.testdata.toCity)
                
            }
    
            if(this.testdata.movementType == 'ATA' || this.testdata.movementType == 'DTA')
                {
                    await this.page.locator(this.enterLocationDestination).click()
                    // const value=await this.page.locator(this.deliverToConsignee).getAttribute('data-p-highlight')
                    // if(`${value}`=='true')
                    //     await this.page.locator(this.deliverToConsignee).click()
                    
                    // if((this.testdata.account.includes('consignee') || this.testdata.account.includes('both')))
                    //     await this.selectDestinationAccount(this.testdata.toAccount)
                    // else
                    await this.selectDestPort(this.testdata.toCountry,this.testdata.toPort)
                }

              
    }

    async selectOriginCity(country, city)
    {
        await this.page.fill(this.fromCountry,country);
        await this.page.getByLabel(country).click();
        await this.page.fill(this.fromCity,city);
        await this.page.getByLabel(city).first().click()
    }

    async selectDestCity(country, city)
    {
        await this.page.fill(this.toCountry,country);
        await this.page.getByLabel(country).click();
        await this.page.fill(this.toCity,city);
        await this.page.getByLabel(city).first().click();
    }

    async selectOriginPort(country, port)
    {
        await this.page.fill(this.fromCountry,country);
        await this.page.getByLabel(country).click();
        await this.page.fill(this.fromCity,port);
       // await this.page.waitForSelector(this.listBox);
        await this.page.waitForTimeout(2000)
        await this.page.locator(this.fromCity).press('ArrowDown');
        await this.page.waitForTimeout(2000)
       
       
    }

    async selectDestPort(country, port)
    {
        await this.page.fill(this.toCountry,country);
        await this.page.getByLabel(country).click();
        await this.page.fill(this.toCity,port);
       // await this.page.waitForSelector(this.listBox);
       await this.page.waitForTimeout(2000)
        await this.page.locator(this.toCity).press('ArrowDown');
        await this.page.waitForTimeout(2000)
      
    }

    async selectOriginAccount(account)
    {
        await this.page.locator(this.linkedAccountOrigin).click()
        await this.page.fill(this.originAccount,account);
        // await this.page.waitForSelector(this.listBox);
        await this.page.waitForTimeout(2000)
         await this.page.locator(this.originAccount).press('ArrowDown');
         await this.page.waitForTimeout(2000)
         await this.page.locator(this.originAccount).press('Enter');

    }

    async selectDestinationAccount(account)
    {
        await this.page.locator(this.linkedAccountDestination).click()
        await this.page.fill(this.destinationAccount,account);
        // await this.page.waitForSelector(this.listBox);
        await this.page.waitForTimeout(2000)
         await this.page.locator(this.destinationAccount).press('ArrowDown');
         await this.page.waitForTimeout(2000)
         await this.page.locator(this.destinationAccount).press('Enter');

    }
    

    async selectIncoterm()
    {

        await this.page.locator("(//*[@data-pc-name='accordiontab']/div/a)[3]").click()
        if(this.testdata.incoterm == 'prepaid')
            this.page.locator(this.prepaid).click()
        if(this.testdata.incoterm == 'collect')
            this.page.locator(this.collect).click()
        if(this.testdata.incoterm == 'thirdparty')
        {
            this.page.locator(this.thirdparty).click()
            this.page.fill(this.thirdpartyAccount,this.testdata.accountTP)
            await this.page.waitForTimeout(2000)
         await this.page.locator(this.thirdpartyAccount).press('ArrowDown');
         await this.page.waitForTimeout(2000)
         await this.page.locator(this.thirdpartyAccount).press('Enter');
        }

        
    }

    async provideCargoDetails()
    {

        await this.page.locator("(//*[@data-pc-name='accordiontab']/div/a)[4]").click()
        await this.page.waitForTimeout(3000);
        await this.page.waitForTimeout(5000);
        //await this.page.commodity.click();
        await this.page.fill(this.commodity, this.testdata.commodityDesc);
        await this.page.waitForTimeout(5000);
        await this.page.getByLabel(this.testdata.commodityDesc).first().click();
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

       
    }

    async provideFCLCargoDetails()
    {
       await this.page.getByLabel('Commodity').click();
        await this.page.fill(this.commodity,this.testdata.commodityDesc);
        await this.page.waitForTimeout(5000);
        await this.page.getByLabel(this.testdata.commodityDesc).click();
        await this.page.fill(this.cargovalue,this.testdata.cargoValue);
        await this.page.click(this.fclcontainer);
        await this.page.click(this.fcl20ftstandarddrycontainer);
        await this.page.fill(this.fclnoofcontainers,this.testdata.quantity)
    }
 



    async selectGeneralCargoandSubmit()
    {
        await this.page.locator("(//*[@data-pc-name='accordiontab']/div/a)[5]").click()

        await this.page.click(this.generalcargo);
        if(await this.page.locator(this.noSpecialHandling).isVisible())
            await this.page.locator(this.noSpecialHandling).click()

    
        // await this.page.click(this.submit);
        // await this.page.getByLabel(this.quoteResults).isVisible()


       // await this.page.pause();

       
    }


    async selectSpecialConsHazardous()
    {

        await this.page.click(this.specialConsiderations);
        await this.page.waitForTimeout(2000)
        //await this.page.click(this.hazardous);
       
        await this.page.click(this.submit);
        await this.page.getByLabel(this.quoteResults).isVisible()
    }

    

    async createTemplate()
    {
        await this.selectQuote()
        await this.toggleGuidedToNonGuided()
        await this.navigateToNewTemplateForm()
        await  this.selectMode(this.testdata.mode)
        await this.selectOrigin()
        await this.selectDestination()
        await this.selectIncoterm()
        if(this.testdata.mode == 'fcl')
        {
            await this.provideFCLCargoDetails()
        }
        else
        {
        await this.provideCargoDetails()
        }
        await this.selectGeneralCargoandSubmit()

    }

    async addBookingInfoForTemplate()
    {

        await this.clickAddBookingInfo()
    }

   


    async addBrokerAndInsuranceInfo(broker)
    {

        if(this.testdata.brokerage=='no')
        {

            await this.page.locator(this.brokerNo).click()
            await broker.brokerDetails()
        }
            
    }

    async selectServicePreference()
    {

        await this.page.locator(this.servicePreference).click();
    }

    async clickAddBookingInfo()
    {
        await this.page.locator(this.addBookingInfo).click()
       
    }

    async clickSave()
    {
        await this.page.locator(this.saveButton).click();
    }

    async addBookingDetails(bookingForm,resilift,broker)
    {

        await this.clickAddBookingInfo()
        await this.page.locator("(//*[@data-pc-name='accordiontab']/div/a)[6]").click()
        await bookingForm.shipperCompanyDetails()
        await bookingForm.shipperContactDetails()
        await resilift.selectPickupResidential();
        await resilift.selectPickupLoadingdock();
        await this.page.locator("(//*[@data-pc-name='accordiontab']/div/a)[7]").click()
        await bookingForm.consigneeCompanyDetails()
        await bookingForm.consigneeContactDetails()
        await resilift.selectDeliveryResidential();
        await resilift.selectDeliveryLoadingdockTemplate();
        await this.page.locator("(//*[@data-pc-name='accordiontab']/div/a)[8]").click()
        await this.addBrokerAndInsuranceInfo(broker)
        await this.page.locator("(//*[@data-pc-name='accordiontab']/div/a)[9]").click()
        await this.selectServicePreference();
        await this.clickSave();

        await this.page.pause();


    }
}

module.exports=NewTemplate;