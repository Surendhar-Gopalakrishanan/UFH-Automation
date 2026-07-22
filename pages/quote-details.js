const { log } = require('../utilities/configs/logger');
const fs = require('fs');
const path = require('path');
const readWriteFile=require("../utilities/configs/read-write-json")
const dimensionsTestData = JSON.parse(JSON.stringify(require('../utilities/test-data/dimensions.json')));
const { test, expect } = require('@playwright/test');

class QuoteDetails
{
    constructor(page, testdata)
    {
        this.page=page
        this.testdata=testdata
         this.openQuoteDetails="//*[contains(text(),'Quote Details')]"
         this.openDetails="//*[@automationdata_id='cta-view-details-id']" //17
         this.dots = "//*[@automationdata_id='cta-3dots-id']" //18
         this.openDetailsOfConsolidatedRateCard="//*[contains(text(),'UPS Air Freight Consolidated')]/parent::div/parent::div/parent::div/parent::div/following-sibling::div/div[2]/div/div[4]/button"
        this.closeQuoteDetails="//span[@class='upsscs-icon-cross']"
        this.quoteId="//*[contains(text(),'Quote ID')]"
        this.quoteIdForConsolidatedRateCard="//*[contains(text(),'UPS Air Freight Consolidated')]/parent::div/parent::div/parent::div/following-sibling::div/div[1]/p[1]"
        this.from="//*[normalize-space(text())='From']/parent::dt/following-sibling::dd[1]/p"
        this.to="//*[normalize-space(text())='To']/parent::dt/following-sibling::dd[1]/p"
        this.productType="//*[normalize-space(text())='Product Type']/parent::dt/following-sibling::dd[1]/p"
        this.movementType="//*[normalize-space(text())='Movement Type']/parent::dt/following-sibling::dd[1]/p"
        this.quoteService="//*[normalize-space(text())='Quote Service (NVOCC + FF)']/parent::dt/following-sibling::dd[1]/p"
        this.service="//*[normalize-space(text())='Service']/parent::dt/following-sibling::dd[1]/p"
        this.transitTime="//*[normalize-space(text())='Est. Transit Time']/parent::dt/following-sibling::dd[1]/p"
        this.estTimeonVessel="//*[contains(text(),'Est. Time on Vessel ')]/parent::dt/following-sibling::dd[1]/p"
        this.paymentTerms="//*[normalize-space(text())='Payment Terms']/parent::dt/following-sibling::dd[1]/p"
        this.cargoValue="//*[normalize-space(text())='Cargo Value']/parent::dt/following-sibling::dd[1]/p"
        this.addOns="//*[normalize-space(text())='Add-Ons']/parent::dt/following-sibling::dd[1]/p"
        this.insuredCargoValue="//*[normalize-space(text())='Insured Cargo Value']/parent::dt/following-sibling::dd[1]/p"
        this.shipperAccountNumber="//*[normalize-space(text())='Shipper Account Number']/parent::dt/following-sibling::dd[1]/p"
        this.consigneeAccountNumber="//*[normalize-space(text())='Consignee Account Number']/parent::dt/following-sibling::dd[1]/p"
        this.cargoDetails="//p[contains(text(),'Cargo Details')]"
        this.cargoDetailsWeight="//p[contains(text(),'Cargo Details')]/parent::div/descendant::p[@class='value']"
        this.lblShipperCharges="//p[contains(text(),'By Shipper')]"
        this.lblShipperChargesAmountModal= "//p[contains(text(),'By Shipper')]/parent::div/descendant::p[@class='value']"
        this.btnOpenShipperChargesAccordianModal= "//p[contains(text(),'Charges Paid By Shipper')]/ancestor::a[@role='button']/child::span[contains(@class,'upsscs-icon-chevronDown')]"
        this.btnOpenConsigneeChargesAccordianModal= "//p[contains(text(),'Charges Paid By Consignee')]/ancestor::a[@role='button']/child::span[contains(@class,'upsscs-icon-chevronDown')]"
	    this.btnOpen3RDPartyChargesAccordianModal= "(//span[contains(@class,'upsscs-icon-plusCircle')])[4]"
	    this.lblConsigneeChargesModal= "//p[contains(text(),'By Consignee')]"
	    this.lblConsigneeChargesAmountModal= "//p[contains(text(),'By Consignee')]/parent::div/descendant::p[@class='value']"
	    this.lbl3RDPartyChargesModal= "//p[contains(text(),'By Third Party')]"
        this.lbl3RDPartyChargesAmountModal= "//p[contains(text(),'By Third Party')]/parent::div/descendant::p[@class='value']"
	    this.lblTotalEstimationChargesModal= "//p[contains(text(),'Total Estimated')]"
        this.lblTotalEstimationChargesAmountModal= "//p[contains(text(),'Total Estimated')]/parent::div/descendant::p[@class='value']"
        this.nonConfirmingCargoChargeLineItem="//div[@role='region']/descendant::p[contains(text(),'NON CONFORMING CARGO')]"
        this.tbdCharge="//div[@role='region']/descendant::p[contains(text(),'NON CONFORMING CARGO')]/parent::dt/following-sibling::dd/p/span"
        this.nonConfirmingCharge="//div[@role='region']/descendant::p[contains(text(),'NON-CONFORMING CARGO')]/parent::dt/following-sibling::dd/p/span"
        this.quoteDetailsInfoIcon="//button[@automationdata_id='modalquotedetailid']"
        this.estChargeableWeight="//p[contains(text(),' Est. Chargeable Weight')]/parent::dt/following-sibling::dd/p"
        
    }


    async openQuoteModal() {
		try {
            await this.page.waitForTimeout(5000);
            await this.page.locator(this.openQuoteDetails).first().click()
			
		} catch (Exception) {
			console.log("Caught an exception while opening Quote Modal." + Exception);
		}

	}

    async openDetailsModal() {
		try {
            await this.page.waitForTimeout(5000);
            await this.page.locator(this.dots).first().click();
            await this.page.locator(this.openDetails).click()
            
           //  await this.page.locator(this.openDetailsOfConsolidatedRateCard).click()
			
		} catch (Exception) {
			console.log("Caught an exception while opening Quote Modal." + Exception);
		}

	}


    async openQuoteModalInfoIcon() {
		try {
          console.log("in quote modal info booking form")
           // await this.page.waitForTimeout(2000);
           // await this.page.locator(this.quoteDetailsInfoIcon).waitFor({ state: 'visible' });
            // await this.page.locator(this.quoteDetailsInfoIcon).click();
           // await this.page.waitForTimeout(5000);
           //await this.page.locator("//button[@automationdata_id='modalquotedetailid']").click();
           await this.page.locator("//button[@automationdata_id='modalquotedetailid']").click({ force: true });
           
			
		} catch (error) {
			console.log("Caught an exception while opening Quote Modal Info icon." + error);
		}

	}

	async closeQuoteModal() {
		try {
			
            await this.page.locator(this.closeQuoteDetails).click();

		} catch (error) {                                                                                            
			console.log("Caught an exception while closing Quote Modal." + error);
		}
    }

    async openDetailsOfConsolidatedRateCard()
    {
        
        try {
			 await this.page.waitForTimeout(5000);
            await this.page.locator(this.openDetailsOfConsolidatedRateCard).click()
		} catch (Exception) {
			console.log("Caught an exception while opening details of consolidates rate card." + Exception);
		}
    }

    async expandChargesSection()
    {
        if(this.testdata.incoterm == 'prepaid')
            await this.page.locator(this.btnOpenShipperChargesAccordianModal).click()
        if(this.testdata.incoterm == 'Collect')
            await this.page.locator(this.btnOpenConsigneeChargesAccordianModal).click()

    }

    async validateQuoteDetails()
    {

   try {
    const movementType = this.testdata.movementType;
    const mode = this.testdata.mode?.toLowerCase(); // safe and case-insensitive
    const fromLocator = this.page.locator(this.from).first();
    const toLocator = this.page.locator(this.to).first();

    console.log("datata:", JSON.stringify(this.testdata) , "---" , fromLocator);
    console.log("screen from:", await fromLocator.textContent(), "data:", this.testdata.fromCity);

    const movementMap = {
        DTD: { from: this.testdata.fromCity, to: this.testdata.toCity },
        DTA: { from: this.testdata.fromCity, to: this.testdata.toPort },
        ATD: { from: this.testdata.fromPort, to: this.testdata.toCity },
        ATA: { from: this.testdata.fromPort, to: this.testdata.toPort },
    };

    if (movementType && movementMap[movementType]) {
        const { from, to } = movementMap[movementType];
        await expect(fromLocator).toContainText(new RegExp(from, 'i'));
        await expect(toLocator).toContainText(new RegExp(to, 'i'));
    }

    await expect(this.page.locator(this.productType)).toContainText(new RegExp(this.testdata.productType, 'i'));

    console.log("movement type:", movementType, "type:", this.fetchMovementType());

    const movementTextMapAir = {
        DTD: 'Door-to-Door',
        DTA: 'Door-to-Airport',
        ATD: 'Airport-to-Door',
        ATA: 'Airport-to-Airport',
    };

    const movementTextMapOcean = {
        DTD: 'Door-to-Door',
        DTA: 'Door-to-Port',
        ATD: 'Port-to-Door',
        ATA: 'Port-to-Port',
    };

    if (mode === 'air' && movementTextMapAir[movementType]) {
        await expect(this.page.locator(this.movementType)).toContainText(movementTextMapAir[movementType]);
    } else if (movementTextMapOcean[movementType]) {
        await expect(this.page.locator(this.quoteService)).toContainText(movementTextMapOcean[movementType]);
    }

    // Uncomment and adapt if needed:
    /*
    if (this.testdata.insurance === 'yes') {
        await expect(this.page.locator(this.insuredCargoValue)).toContainText(this.testdata.cargoValue);
    } */

    const account = this.testdata.account?.toLowerCase();
    if (['shipper', 'both', 'all'].includes(account)) {
        await expect(this.page.locator(this.shipperAccountNumber)).toContainText(this.testdata.fromAccount);
    }
    if (['consignee', 'both', 'all'].includes(account)) {
        await expect(this.page.locator(this.consigneeAccountNumber)).toContainText(this.testdata.toAccount);
    }
    
} catch (err) {
    console.error('Error while validating quote details on Rate Card screen:', err);
}
}


    async saveQuoteDetailsToFile()
    {

        try{
        const jsonHandler= new readWriteFile()
    
        const fileName = `${this.testdata.case}_${this.testdata.movementType}`;
       
        const dataToSave = 
          {
            quoteId: await this.page.locator(this.quoteId).first().innerText(),
            origin: await this.page.locator(this.from).first().innerText(),
            destination : await this.page.locator(this.to).first().innerText(),
            productType : await this.page.locator(this.productType).innerText(),
            movementType : await this.fetchMovementType(),
            service : await this.page.locator(this.service).innerText(),
            transitTime : await this.fetchTransitTime(),
            paymentTerms : await this.page.locator(this.paymentTerms).innerText(),
            cargoValue : await this.page.locator(this.cargoValue).innerText(),
           // addOns : await this.page.locator(this.addOns).first().innerText(),
           insuredCargoValue : await this.fetchInsuredCargoValue(),
            shipperAccountNumber : await this.fetchShipperAccountNumber(),
            consigneeAccountNumber : await this.fetchConsigneeAccountNumber(),
            estChargeableWeight : await this.fetchConsigneeAccountNumber(),
            shipperCharges : await this.page.locator(this.lblShipperChargesAmountModal).innerText(),
            consigneeCharges : await this.page.locator(this.lblConsigneeChargesAmountModal).innerText(),
            totalEstimatedCharges : await this.page.locator(this.lblTotalEstimationChargesAmountModal).innerText(),

          }
       

      await jsonHandler.writeJSONFile(fileName,dataToSave)
        }

        catch (err) {
    console.error('Issue while saving quote details to json file:', err);
  }
    }


  

    async validateAirQuoteDetailsOnBookingPages()
    {
        
        
        const jsonHandler= new readWriteFile()
    
        const fileName = `${this.testdata.case}_${this.testdata.movementType}`;
        const data=await jsonHandler.readJSONFile(fileName)
        await this.openQuoteModalInfoIcon()
        const modalWait = this.page.locator("//h2[text()=' Quote Details']");
        await modalWait.waitFor({ state: 'visible', timeout: 10000 });
        await this.page.screenshot({ path: 'quoetdetails.png' })
         console.log("data : "+ (await this.page.locator(this.from).first().textContent()).replace(/,/g, '')+"-----"+ RegExp(data.origin.replace(/,/g, ''), 'i'))
        await expect((await this.page.locator(this.from).first().textContent()).replace(/,/g, '')).toMatch(new RegExp(data.origin.replace(/,/g, ''), 'i'));
        await expect(
        (await this.page.locator(this.to).first().textContent()).replace(/,/g, '')
        ).toMatch(
        new RegExp(
            data.destination.replace(/,/g, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
            'i'
        )
        );
        //await expect((await this.page.locator(this.to).first().textContent()).replace(/,/g, '')).toMatch(new RegExp(data.destination.replace(/,/g, ''), 'i'));
        //await expect(this.page.locator(this.productType).first()).toContainText(new RegExp(data.productType,'i'));
        await expect(this.page.locator(this.movementType).first()).toContainText(new RegExp(data.movementType,'i'));
        await expect(this.page.locator(this.service).first()).toContainText(new RegExp(data.service,'i'));
        await expect(this.page.locator(this.transitTime).first()).toContainText(new RegExp(data.transitTime,'i'));
        await expect(this.page.locator(this.paymentTerms).first()).toContainText(new RegExp(data.paymentTerms,'i'));
        await expect(this.page.locator(this.cargoValue).first()).toContainText(new RegExp(data.cargoValue,'i'));
        //await expect(this.page.locator(this.addOns).first()).toContainText(new RegExp(data.addOns,'i'));
         const account = this.testdata.account?.toLowerCase();   
        if (['shipper', 'both', 'all'].includes(account)) {
       await expect(this.page.locator(this.shipperAccountNumber).first()).toContainText(new RegExp(data.shipperAccountNumber,'i'));
         }
         if (['consignee', 'both', 'all'].includes(account)) {
        await expect(this.page.locator(this.consigneeAccountNumber).first()).toContainText(new RegExp(data.consigneeAccountNumber,'i'));
             }
        //await expect(this.page.locator(this.consigneeAccountNumber).first()).toContainText(new RegExp(data.consigneeAccountNumber,'i'));
        //await expect(this.page.locator(this.shipperCharges).first()).toContainText(new RegExp(data.shipperCharges,'i'));
        //await expect(this.page.locator(this.consigneeCharges).first()).toContainText(new RegExp(data.consigneeCharges,'i'));
        //await expect(this.page.locator(this.totalEstimatedCharges).first()).toContainText(new RegExp(data.totalEstimatedCharges,'i'));

        await this.closeQuoteModal()

       
    }

    async validateLCLQuoteDetailsOnBookingPages()
    {
            
        const jsonHandler= new readWriteFile()
    
        const fileName = `${this.testdata.case}_${this.testdata.movementType}`;
        const data=await jsonHandler.readJSONFile(fileName)
        await this.openQuoteModalInfoIcon()
        await this.page.screenshot({ path: 'quoetdetails.png' })
         console.log("data : "+ (await this.page.locator(this.from).first().textContent()).replace(/,/g, '')+"-----"+ RegExp(data.origin.replace(/,/g, ''), 'i'))
        await expect((await this.page.locator(this.from).first().textContent()).replace(/,/g, '')).toMatch(new RegExp(
            data.origin.replace(/,/g, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
            'i'
        ));
        await expect(
        (await this.page.locator(this.to).first().textContent()).replace(/,/g, '')
        ).toMatch(
        new RegExp(
            data.destination.replace(/,/g, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
            'i'
        )
        );
        //await expect((await this.page.locator(this.to).first().textContent()).replace(/,/g, '')).toMatch(new RegExp(data.destination.replace(/,/g, ''), 'i'));
        //await expect(this.page.locator(this.productType).first()).toContainText(new RegExp(data.productType,'i'));
        await expect(this.page.locator(this.quoteService).first()).toContainText(new RegExp(data.movementType,'i'));
        await expect(this.page.locator(this.service).first()).toContainText(new RegExp(data.service,'i'));
        await expect(this.page.locator(this.estTimeonVessel).first()).toContainText(new RegExp(data.transitTime,'i'));
        await expect(this.page.locator(this.paymentTerms).first()).toContainText(new RegExp(data.paymentTerms,'i'));
        await expect(this.page.locator(this.cargoValue).first()).toContainText(new RegExp(data.cargoValue,'i'));
        //await expect(this.page.locator(this.addOns).first()).toContainText(new RegExp(data.addOns,'i'));
         const account = this.testdata.account?.toLowerCase();   
        if (['shipper', 'both', 'all'].includes(account)) {
       await expect(this.page.locator(this.shipperAccountNumber).first()).toContainText(new RegExp(data.shipperAccountNumber,'i'));
         }
         if (['consignee', 'both', 'all'].includes(account)) {
        await expect(this.page.locator(this.consigneeAccountNumber).first()).toContainText(new RegExp(data.consigneeAccountNumber,'i'));
             }
        //await expect(this.page.locator(this.consigneeAccountNumber).first()).toContainText(new RegExp(data.consigneeAccountNumber,'i'));
        //await expect(this.page.locator(this.shipperCharges).first()).toContainText(new RegExp(data.shipperCharges,'i'));
        //await expect(this.page.locator(this.consigneeCharges).first()).toContainText(new RegExp(data.consigneeCharges,'i'));
        //await expect(this.page.locator(this.totalEstimatedCharges).first()).toContainText(new RegExp(data.totalEstimatedCharges,'i'));

        await this.closeQuoteModal()

       
    }

    async validateFCLQuoteDetailsOnBookingPages()
    {
             const jsonHandler= new readWriteFile()
    
        const fileName = `${this.testdata.case}_${this.testdata.movementType}`;
        const data=await jsonHandler.readJSONFile(fileName)
        await this.openQuoteModalInfoIcon()
        await this.page.screenshot({ path: 'quoetdetails.png' })
         console.log("data : "+ (await this.page.locator(this.from).first().textContent()).replace(/,/g, '')+"-----"+ RegExp(data.origin.replace(/,/g, ''), 'i'))
        await expect((await this.page.locator(this.from).first().textContent()).replace(/,/g, '')).toMatch(
        new RegExp(
            data.origin.replace(/,/g, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
            'i'
        ));
        await expect(
        (await this.page.locator(this.to).first().textContent()).replace(/,/g, '')
        ).toMatch(
        new RegExp(
            data.destination.replace(/,/g, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
            'i'
        )
        );
        //await expect((await this.page.locator(this.to).first().textContent()).replace(/,/g, '')).toMatch(new RegExp(data.destination.replace(/,/g, ''), 'i'));
        //await expect(this.page.locator(this.productType).first()).toContainText(new RegExp(data.productType,'i'));
        await expect(this.page.locator(this.quoteService).first()).toContainText(new RegExp(data.movementType,'i'));
        await expect(this.page.locator(this.service).first()).toContainText(new RegExp(data.service,'i'));
        await expect(this.page.locator(this.estTimeonVessel).first()).toContainText(new RegExp(data.transitTime,'i'));
        await expect(this.page.locator(this.paymentTerms).first()).toContainText(new RegExp(data.paymentTerms,'i'));
        await expect(this.page.locator(this.cargoValue).first()).toContainText(new RegExp(data.cargoValue,'i'));
        //await expect(this.page.locator(this.addOns).first()).toContainText(new RegExp(data.addOns,'i'));
         const account = this.testdata.account?.toLowerCase();   
        if (['shipper', 'both', 'all'].includes(account)) {
       await expect(this.page.locator(this.shipperAccountNumber).first()).toContainText(new RegExp(data.shipperAccountNumber,'i'));
         }
         if (['consignee', 'both', 'all'].includes(account)) {
        await expect(this.page.locator(this.consigneeAccountNumber).first()).toContainText(new RegExp(data.consigneeAccountNumber,'i'));
             }
        //await expect(this.page.locator(this.consigneeAccountNumber).first()).toContainText(new RegExp(data.consigneeAccountNumber,'i'));
        //await expect(this.page.locator(this.shipperCharges).first()).toContainText(new RegExp(data.shipperCharges,'i'));
        //await expect(this.page.locator(this.consigneeCharges).first()).toContainText(new RegExp(data.consigneeCharges,'i'));
        //await expect(this.page.locator(this.totalEstimatedCharges).first()).toContainText(new RegExp(data.totalEstimatedCharges,'i'));

        await this.closeQuoteModal()


       
    }


    async fetchMovementType()
    {

        if(this.testdata.mode == 'air')
            return await this.page.locator(this.movementType).innerText()
        else
        return await this.page.locator(this.quoteService).innerText()
    }

    async fetchTransitTime()
    {

        if(this.testdata.mode == 'air')
            return await this.page.locator(this.transitTime).innerText()
        else
        return await this.page.locator(this.estTimeonVessel).innerText()
    }
   
    async fetchInsuredCargoValue()
    {

        if(!this.testdata.productType == 'North American Air Freight')
           return await this.page.locator(this.insuredCargoValue).innerText()
    }

    async fetchCargoDetails()
    {
        if(!this.testdata.productType == 'FCL')
           return  await this.page.locator(this.cargoDetailsWeight).first().innerText()

    }

    async fetchChargeableWeight()
    {

        return await this.page.locator(this.estChargeableWeight).innerText()
    }

    async fetchShipperCharges()
    {
        return await this.page.locator(this.lblShipperChargesAmountModal).innerText()
    }

    async fetchConsigneeCharges()
    {
        return await this.page.locator(this.lblConsigneeChargesAmountModal).innerText()
    }

    async fetchTPCharges()
    {
        return await this.page.locator(this.lbl3RDPartyChargesAmountModal).innerText()
    }

    async fetchTotalCharges()
    {
        return await this.page.locator(this.lblTotalEstimationChargesAmountModal).innerText()
    }
    
    async fetchShipperAccountNumber()
    {

        const account = this.testdata.account?.toLowerCase();
        if (['shipper', 'both', 'all'].includes(account)) {
        return await this.page.locator(this.shipperAccountNumber).innerText();
    }
    
    }

    async fetchConsigneeAccountNumber()
    {
         const account = this.testdata.account?.toLowerCase();
        if (['consignee', 'both', 'all'].includes(account)) {
        return await this.page.locator(this.consigneeAccountNumber).innerText();
    }
    }

    async validateNonConfirmingCharge()
    {

        
        let charge='TBD';
        const jsonHandler= new readWriteFile()
    
        const fileName = `${this.testdata.case}_${this.testdata.movementType}`;
       // await this.openQuoteModal()
        if(await this.testdata.incoterm == 'prepaid')
            await this.page.locator(this.lblShipperChargesAmountModal).click()
        if(await this.testdata.incoterm == 'collect')
            await this.page.locator(this.lblConsigneeChargesAmountModal).click()
        if(await this.testdata.incoterm == 'thirdparty')
            await this.page.locator(this.lbl3RDPartyChargesModal).click()

        console.log("check : " + dimensionsTestData.stackable + dimensionsTestData.tiltable + dimensionsTestData.forklift)


           if(dimensionsTestData.stackable == 'yes' && dimensionsTestData.tiltable == 'yes' && dimensionsTestData.forklift == 'yes')
           {
            await expect (this.page.locator(this.nonConfirmingCargoChargeLineItem).isVisible()).toBe(false)
            console.log("in first")
           }

           else if(dimensionsTestData.tiltable == 'yes')
            {
                if ((dimensionsTestData.stackable=='idk' ||dimensionsTestData.stackable=='yes') && 
                 (dimensionsTestData.forklift=='idk' ||dimensionsTestData.forklift=='yes'))
                     {
                        
                        await this.page.locator(this.nonConfirmingCargoChargeLineItem).isVisible()
                        await expect(this.page.locator(this.tbdCharge)).toContainText("TBD");
                        charge='TBD'
                    }

                else{
                   
                    await this.page.locator(this.nonConfirmingCargoChargeLineItem).isVisible()
                    await expect(this.page.locator(this.nonConfirmingCharge)).not.toContainText("TBD");
                    console.log("chargeee : " + await this.page.locator(this.nonConfirmingCharge).innerText())
                     charge=await this.page.locator(this.nonConfirmingCharge).innerText()
                } 
            }

            else{
               
                await this.page.locator(this.nonConfirmingCargoChargeLineItem).isVisible()
                await expect(this.page.locator(this.tbdCharge)).toContainText("TBD");
                charge='TBD'
            }

            
            const dataToSave = { "Non-confirming charge" : charge }

            console.log("in fourth" + JSON.stringify(dataToSave))
            await jsonHandler.writeJSONFileAppend(fileName,dataToSave)
          // await this.closeQuoteModal()
    }

    async validateAParticularChargeLineItem(chargeLineItem)
    {
        this.chargeLineItem=chargeLineItem;
        this.chargeLineItemLabel=`//div[@role="region"]/descendant::p[contains(text(),'${this.chargeLineItem}')]`;
        this.chargeLineItemValue=`//div[@role="region"]/descendant::p[contains(text(),'${this.chargeLineItem}')]/parent::dt/following-sibling::dd/p/span`;
        this.chargeLineItemName= await this.page.locator(this.chargeLineItemLabel).innerText()
        const jsonHandler= new readWriteFile()
    
        const fileName = `${this.testdata.case}_${this.testdata.movementType}`;
       
        const dataToSave = 
          {
            quoteId: await this.page.locator(this.quoteIdForConsolidatedRateCard).first().innerText(),
            chargeLineItemName:await this.page.locator(this.chargeLineItemValue).innerText(),
            totalCharges:await this.page.locator(this.lblTotalEstimationChargesAmountModal).innerText()


          }
       
        console.log("data to save fr promo:"+ dataToSave);

      await jsonHandler.writeJSONFile(fileName,dataToSave)


    }


    async validateTotalChargesInQuoteDetails()
    {

         const jsonHandler= new readWriteFile()
    
        const fileName = `${this.testdata.discountType}_${this.testdata.movementType}`;
        const data=await jsonHandler.readJSONFile(fileName)

        const totalAmount = await this.fetchTotalCharges()

          console.log("data1 : "+totalAmount)
        console.log("shipment : "+data.totalAmount)

        await expect(totalAmount.replace(/[^a-zA-Z0-9. ]/g, '')).toBe(data.totalAmount);

       
    }
   
}

module.exports=QuoteDetails;