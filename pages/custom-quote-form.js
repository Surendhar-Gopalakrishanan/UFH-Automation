import { rawListeners } from 'process';
import { test, expect } from '@playwright/test';
const fs = require('fs');
const path = require('path');
const readWriteFile=require("../utilities/configs/read-write-json");
const quoteForm=require("../pages/quote-form")

class CustomQuote
{
    constructor(page, testdata)
    {
        this.page=page
        this.testdata=testdata
        
        this.shipperCompanyName="//*[@inputid='shipperCompany']"
        this.shipperAddress="//*[@inputid='manualPickupStreetAddress']"

        this.consigneeCompanyName="#CCompany"
        this.consigneeAddress="#manualConsigneeStreetAddress"

        this.tpCompanyName='#TCompany'
        this.tpAddress='#manualThirdParyStreetAddress'
        this.tpStreetCity='#manualThirdPartyCityStateZip'

        this.unNumber="//*[@automationdata_id='unnumbertextid']"
        this.classDesc="#classDesc"

        this.submitBtn="//*[@automationdata_id='sendrequestid']/span"

        this.requestSentModal="//h2[contains(text(),'Request')]"
        this.modalDesc="//h2[contains(text(),'Request')]/following-sibling::p"

    
         this.dashboard="//*[@automationdata_id='gotodashboardmodalid']"
         this.NonConfirmingReason = ".manualReason"

         this.lblManualQuoteHeading="//ups-gff-step-heading[contains(@class,'manual_quote')]/descendant::h2"
         this.lblNonConformalReason="//p[contains(text(),' Non-Conforming Reason')]/span"

         this.insurance="//*[contains(text(),' Insured Shipping ')]"
         this.brokerage="//*[contains(text(),' Customs Brokerage ')]"

         this.preferredCurrency="//div[@id='currency-dropdown']/span"
         this.preferredCurrencyValue="//*[@id='currency-dropdown_list']/p-dropdownitem/li/span[contains(normalize-space(text()),'USD')]"
         
        this.requestCustomQuoteBtn="//*[@data-id='request-pricing-customquote']"

    }

    
    async validateNonConformalReasons()
    {

        await this.page.waitForSelector(this.lblManualQuoteHeading)
        console.log("header " + this.page.locator(this.lblManualQuoteHeading).innerText())

        await expect(this.page.locator(this.lblManualQuoteHeading)).toContainText(new RegExp(this.testdata.nonConfHeader.trim(),'i'));
        await expect(this.page.locator(this.lblNonConformalReason)).toContainText(new RegExp(this.testdata.nonConfReason.trim(),'i'));

    }

    async provideShipperInfo()
    {

        await this.page.fill(this.shipperCompanyName,this.testdata.shipperCompanyName)
        await this.page.fill(this.shipperAddress,this.testdata.shipperAddress)
            
    }

    async provideConsigneeInfo()
    {
        await this.page.fill(this.consigneeCompanyName,this.testdata.consigneeCompanyName)
        await this.page.fill(this.consigneeAddress,this.testdata.consigneeAddress)
    }

    async validateThirdPartInfo()
    {

        if(this.testdata.account=='thirdparty')
        {
            console.log("testttt third party",await this.page.locator(this.tpCompanyName).innerText(),"----" ,await this.page.locator(this.tpCompanyName).inputValue())
            await expect(this.page.locator(this.tpCompanyName).inputValue()).not.toBe('');
            await expect(this.page.locator(this.tpAddress).inputValue()).not.toBe('');
            await expect(this.page.locator(this.tpStreetCity).inputValue()).not.toBe('');
        }
    }

    async provideTempControlNeedsInfo()
    {
        //await this.page.locator('p-checkbox').filter({ hasText: 'For pickup' }).locator('div').nth(2).click();
        await this.page.locator('//*[@formcontrolname="pickupTruckType"]').click();
        await this.page.getByLabel('Dry-Truck').click();
        //await this.page.locator('p-checkbox').filter({ hasText: 'For delivery' }).locator('div').nth(2).click();
        await this.page.locator('//*[@formcontrolname="deliveryTruckType"]').click();
        await this.page.getByLabel('Roller-bed', { exact: true }).first().click();
        await this.page.locator('//*[@aria-describedby="temperatureControlRange"]').click();
        await this.page.getByText('+2 to + 8 Celsius').first().click();
        await this.page.locator('span').filter({ hasText: 'Product Packaging Description' }).getByRole('button').click();
        await this.page.getByText('Thermal Blankets').click();
        await this.page.locator('//*[@formcontrolname="packagingExpiration"]').click();
        await this.page.getByLabel('24').click();
        await this.page.locator('span').filter({ hasText: 'In Transit Temperature' }).getByLabel('dropdown trigger').click();
        await this.page.getByRole('option', { name: '+2 to + 8 Celsius' }).click();
        await this.page.locator('#harmonizedSystemCode').click();
        await this.page.locator('#harmonizedSystemCode').fill('12345');
        await this.page.locator('.row > p-radiobutton > .p-radiobutton > .p-radiobutton-box').first().click();
        await this.page.locator('#isFrightPackageMaintainTemperature > .row > p-radiobutton > .p-radiobutton > .p-radiobutton-box').first().click();
        await this.page.locator('#isShipmentContainDataLogger > .row > p-radiobutton > .p-radiobutton > .p-radiobutton-box').first().click();
        await this.page.locator('#makeAndModelDataLogger').click();
        await this.page.locator('#makeAndModelDataLogger').fill('test');
        await this.page.getByLabel('Enter Comments or Special').click();
        await this.page.getByLabel('Enter Comments or Special').fill('test');
        
    }

    async provideHazardousInfo()
    {
        await this.page.fill(this.unNumber,this.testdata.unNumber)
        await this.page.fill(this.classDesc,this.testdata.classDesc)
        await this.page.waitForTimeout(2000)
        await this.page.locator(this.classDesc).press('ArrowDown');
        await this.page.waitForTimeout(2000)
        await this.page.locator(this.classDesc).press('Enter');
       
       // await this.page.locator(this.msdsDocument).click()
        const fileInput = await this.page.locator( "//*[@automationdata_id='msdsdocumentid']")
       const filePath = path.resolve(__dirname, '../utilities/testdata/HazDoc.pdf');
  await fileInput.setInputFiles(filePath);
    }


    async selectBrokerage()
    {
        if(await this.testdata.brokerage=="yes")
            await this.page.locator(this.brokerage).click();
    }

    async selectInsurance()
    {
        if(await this.testdata.insurance=="yes")
            await this.page.locator(this.insurance).click();
    }

    async selectPreferredCurrency()
    {

        await this.page.locator(this.preferredCurrency).click()
        await this.page.waitForTimeout(3000)
        console.log("preferred currency", `${this.testdata.preferredCurrency}`)
        await this.page.locator(`//*[@id='currency-dropdown_list']/p-dropdownitem/li/span[contains(normalize-space(text()),'${this.testdata.preferredCurrency}')]`).click()
       
    }

    async clickSubmit()
    {
        await this.page.click(this.submitBtn);
        await this.page.waitForTimeout(10000)
    }

    async validateRequestSentModal()
    {
        await this.page.waitForSelector(this.requestSentModal)
        console.log(await this.page.locator(this.requestSentModal).isVisible())
        await this.page.locator(this.requestSentModal).isVisible()
        const customQuoteId=await this.page.locator(this.modalDesc).innerText()
        const customQuoteId1=customQuoteId.substring((customQuoteId.length)-9,customQuoteId.length)
        console.log("custom quote : "+customQuoteId1)
        
        const jsonHandler= new readWriteFile()

        const fileName ="custom-quote_"+`${this.testdata.nonConfReason}`;
       
        const dataToSave = {customQuoteId:customQuoteId1}


      await jsonHandler.writeJSONFile(fileName,dataToSave)
    }

    async goToDashboard()
    {
        await this.page.click(this.dashboard);
    }

    async fillCustomQuoteForm()
    {
        await this.provideShipperInfo()
        await this.provideConsigneeInfo()
        await this.validateThirdPartInfo()
        if(await this.testdata.nonConfReason == "Hazardous Goods")
            await this.provideHazardousInfo()
        if(await this.testdata.nonConfReason == "Temperature Control")
            await this.provideTempControlNeedsInfo()

        await this.selectBrokerage()
        await this.selectInsurance()
        await this.selectPreferredCurrency()
        await this.clickSubmit()
        await this.validateRequestSentModal()
        await this.goToDashboard()
    }

    async ValidateNonCofirmingReasons()
    {
         await this.page.waitForSelector(this.NonConfirmingReason);
         const ncf = await this.page.locator(this.NonConfirmingReason);
         await expect(ncf).toContainText('Restricted Commodity');         
    }


    

}
module.exports=CustomQuote;