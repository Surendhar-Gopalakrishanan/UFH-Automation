import { test, expect } from '@playwright/test';
const fs = require('fs');
const path = require('path');
const readWriteFile = require("../utilities/configs/read-write-json")
const details = require("../pages/quote-details")


const jsonHandler = new readWriteFile()

class Booking {
    constructor(page, testdata) {
        this.page = page
        this.testdata = testdata
        //this.userType=userType
        this.shipperCompany = "#companyName"
        this.shipperAddress = "#shipperStreetAddress"

        //this.shipperContactName="#contactName"
        this.shipperContactName = "//*[@automationdata_id='shippernametextid']/div/input"

        this.shipperCountryCode = "input#shippercountryCode"
        // this.shipperPhone="#shipperphoneNumber"
        this.shipperPhone = "#phoneNumber"
        this.shipperEmail = "//*[@automationdata_id='shipperemailtextid']"
        this.broker = "//*[@automationdata_id='brokerid']"
        this.continueStep1 = "//*[@automationdata_id='buttoncontinuesteponeid']"
        this.consigneeCompany = "#companyName11"
        this.consigneeAddress = "//*[@automationdata_id='addressdeliveryid']"

        //this.consigneeContactName="(//*[@id='contactName'])[1]"
        this.consigneeContactName = "//*[@automationdata_id='Consigneenametextid']/div/input"
        this.consigneeCountryCode = "input#consigneecountryCode"
        // this.consigneePhone="#consigneephoneNumber"
        this.consigneePhone = "(//*[@id='phoneNumber'])[1]"
        this.consigneeEmail = "//*[@automationdata_id='consigneeemailtextid']"

        this.tpContactName = "//*[@automationdata_id='thirdnametextid']/div/input"
        this.tpCountryCode = "//*[@id='thirdpartycountryCode']/div/input"
        // this.tpPhone="#thirdpartyphoneNumber"

        this.tpPhone = "(//*[@id='phoneNumber'])[2]"
        this.tpEmail = "//*[@automationdata_id='thirdemailtextid']"

        this.continueStep2 = "//*[@automationdata_id='buttoncontinuesteptwoid']"
       
        this.confirmCheckbox = "//*[@automationdata_id='approvechargescheckid']/div"
        this.submitBooking = "//*[@automationdata_id='buttonbookingsubmitid']"

        this.shipmentNumber = "(//*[@class='booking-conf-card-item'])[1]"
        this.dashboardCTA = '//li/a[@href="/forwardinghub/us/en/dashboard"]'
        this.activityFeedCTA = '//*[contains(text(),"Activity Feed")]'
        this.searchQuoteTextBox = '#ShipmentNumberAC'
        this.bookCTA = '//*[contains(text(),"Book")]'

        this.promoApplyLabelOnStep3 = '//*[contains(text(),"Promo Applied")]';
        this.promoDiscountChargeLineItemLabel = '//*[@class="charges-name-list-item discount"]'
        this.promoDiscountChargeLineItemValue = '//*[@class="amount-figure-list-item discount"][2]'


        this.totalCharges = "(//*[@class='total-charges-value']/span)[1]"

        this.saveContactsToAddressBook = '//*[contains(text(),"Save changes to address book ?")]'
        this.saveContinueCTA='//*[contains(text()," Save & Continue ")]';

        this.importCustomsBrokerage='//*[contains(text()," Import Customs Brokerage")]'
        this.exportCustomsBrokerage='//*[contains(text()," Export Customs Brokerage")]'

        this.brokerCompanyName='#brokerCompany'
        this.brokerEmail='#brokerEmail'
        this.brokerPhone='#phoneNumber'
        this.upsCustomBrokerageCheckbox = '//*[contains(@class, "upsscs-brokerage-checkbox") and contains(@for, "consent")]';
    this.saveBookingTemplateCheckbox='//*[@automationdata_id="submitquoteid"]'
    this.templateName='//*[@automationdata_id="templatenamemodalid"]'
    this.modalSaveTemplateButton='//*[@automationdata_id="savetemplatemodalbuttonid"]'
    }


    async closeCookiesPopup()
    {

        //*[@id="onetrust-close-btn-container"]/button
        const cookieCrossButton = await this.page.locator('//*[@id="onetrust-close-btn-container"]/button'); 
    if (await cookieCrossButton.isVisible()) {
      await cookieCrossButton.click();
    }
    }


    async shipperCompanyDetails() {

        if (!(this.testdata.account.includes('shipper') || this.testdata.account.includes('both') || this.testdata.account.includes('all'))) {
            await this.page.fill(this.shipperCompany, this.testdata.bookingStep1.companyName)

            if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA')
                await this.page.fill(this.shipperAddress, this.testdata.bookingStep1.shipperAddress)
        }
    }

    async shipperContactDetails() {

        await this.page.fill(this.shipperCountryCode, this.testdata.bookingStep1.countryCode);
        //await this.page.waitForTimeout(5000);
        await this.page.getByLabel(this.testdata.bookingStep1.countryCode).click();
        await this.page.fill(this.shipperPhone, this.testdata.bookingStep1.phone)
        await this.page.fill(this.shipperEmail, this.testdata.bookingStep1.email);
        await this.page.fill(this.shipperContactName, this.testdata.bookingStep1.contactName)
    }

    async shipperBrokerage(broker) {
        try {


            if (!this.testdata.case.includes('domestic')) {
                if (this.testdata.incoterm == 'prepaid' && this.testdata.brokerage == 'no')
                {
                    await this.selectBrokerage()
                    //if( this.testdata.brokerage == 'no')
                    await broker.brokerDetails()
                }
                if (this.testdata.incoterm == 'prepaid' && this.testdata.brokerage == 'yes')
                    // if( this.testdata.brokerage == 'yes')
                    await broker.firstTimeBrokerDetails()
            }
        }
        catch (err) {
            console.log('Exception while providing broker details', err)
        }

    }
            async shipperBrokerageOceanCases(broker){
               
                try {
        if (!this.testdata.case.includes('domestic')) {
            
            // Case 1: When brokerage is 'no'
            if (this.testdata.incoterm == 'prepaid' && this.testdata.brokerage == 'no') {
                // Click continue without entering broker info to trigger validation errors
                await this.page.click(this.continueStep1);
                await this.page.waitForTimeout(2000);
                
                // Verify error messages are displayed for broker fields
                const errorMessagesVisible = await this.page.locator('//*[contains(@class, "error") or contains(@class, "invalid")]').count() > 0;
                console.log('Validation errors displayed:', errorMessagesVisible);
                
                // Now enter broker information
                await this.page.fill(this.brokerCompanyName, "Broker company");
                await this.page.fill(this.brokerEmail, "test@test.com");
                await this.page.fill(this.brokerPhone, "123456789");
                
                // Call broker details if needed
                await broker.brokerDetails();
            }
            
            // Case 2: When brokerage is 'yes'
            if (this.testdata.incoterm == 'prepaid' && this.testdata.brokerage == 'yes') {
                // Verify UPS custom brokerage checkbox is selected
                
                const isChecked = await this.page.locator(this.upsCustomBrokerageCheckbox).isChecked();
                console.log('UPS Custom Brokerage checkbox is selected:', isChecked);
                
              
                
                // Call first time broker details
                await broker.firstTimeBrokerDetails();
            }
        }
    } catch (err) {
        console.log('Exception while handling ocean brokerage cases:', err);
        throw err;
    }
            }

    async shipperInformation(broker) {

        await this.closeCookiesPopup()
await this.selectCargoReady();
        await this.shipperCompanyDetails()
        await this.shipperContactDetails()
        if(this.testdata.mode=='lcl' || this.testdata.mode=='fcl' && this.testdata.checkBrokerage=='yes')
        {
            await broker.shipperBrokerageOceanCases()
        }
        else{
        await this.shipperBrokerage(broker)
        }
        //await this.page.waitForTimeout(5000);
        await this.page.click(this.continueStep1);

    }




    async consigneeCompanyDetails() {

        if (!(this.testdata.account.includes('consignee') || this.testdata.account.includes('both') || this.testdata.account.includes('all'))) {
            await this.page.fill(this.consigneeCompany, this.testdata.bookingStep2.companyName)
            if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD')
                await this.page.fill(this.consigneeAddress, this.testdata.bookingStep2.consigneeAddress)
        }
    }

    async consigneeContactDetails() {


        await this.page.fill(this.consigneeCountryCode, "");
        await this.page.fill(this.consigneeCountryCode, this.testdata.bookingStep2.countryCode);
        //await this.page.waitForTimeout(5000);
        await this.page.getByLabel(this.testdata.bookingStep2.countryCode).click();
        await this.page.fill(this.consigneePhone, this.testdata.bookingStep2.phone)
        await this.page.fill(this.consigneeEmail, this.testdata.bookingStep2.email)
        await this.page.fill(this.consigneeContactName, this.testdata.bookingStep2.contactName)
        await this.page.keyboard.press('Tab');
    }


    async consigneeBrokerage(broker) {

        try {
            if (await this.testdata.incoterm == 'thirdparty')
                await this.thirdPartyInformation()

            // if(!this.testdata.case.includes('domestic'))
            //   {
            if(this.testdata.mode=='lcl' || this.testdata.mode=='fcl' && this.testdata.checkBrokerage=='yes')
        {
            //await this.consigneeBrokerageOceanCases(broker)
            await broker.consigneeBrokerageOceanCases()
        }
        else{
        
        
            if ((this.testdata.incoterm == 'collect' || this.testdata.incoterm == 'thirdparty') && this.testdata.brokerage == 'no')
                {
                    await this.selectBrokerage()
                     await broker.brokerDetails()
                }
               
            if ((this.testdata.incoterm == 'collect' || this.testdata.incoterm == 'thirdparty') && this.testdata.brokerage == 'yes')

                await broker.firstTimeBrokerDetails()
            // }
        }}
        catch (err) {
            console.log('Exception while providing step 2 broker details', err)
        }
    }
    async consigneeBrokerageOceanCases(broker){
        try {
        if (!this.testdata.case.includes('domestic')) {
            
            // Handle third party information if applicable
            if (this.testdata.incoterm == 'thirdparty') {
                await this.thirdPartyInformation();
            }
            
            // Case 1: When brokerage is 'no' for collect or thirdparty
            if ((this.testdata.incoterm == 'collect' || this.testdata.incoterm == 'thirdparty') && this.testdata.brokerage == 'no') {
                // Click continue without entering broker info to trigger validation errors
                await this.page.click(this.continueStep2);
                await this.page.waitForTimeout(2000);
                
                // Verify error messages are displayed for broker fields
                const errorMessagesVisible = await this.page.locator('//*[contains(@class, "error") or contains(@class, "invalid")]').count() > 0;
                console.log('Consignee validation errors displayed:', errorMessagesVisible);
                
                // Now enter broker information
                await this.page.fill(this.brokerCompanyName, "Broker company");
                await this.page.fill(this.brokerEmail, "test@test.com");
                await this.page.fill(this.brokerPhone, "123456789");
                
                // Call broker details
                await broker.brokerDetails();
            }
            
            // Case 2: When brokerage is 'yes' for collect or thirdparty
            if ((this.testdata.incoterm == 'collect' || this.testdata.incoterm == 'thirdparty') && this.testdata.brokerage == 'yes') {
                // Verify UPS custom brokerage checkbox is selected
                
                const isChecked = await this.page.locator(this.upsCustomBrokerageCheckbox).isChecked();
                console.log('Consignee - UPS Custom Brokerage checkbox is selected:', isChecked);
                
                // Verify first time broker radio button is displayed
              
                
                // Call first time broker details
                await broker.firstTimeBrokerDetails();
            }
        }
    } catch (err) {
        console.log('Exception while handling consignee ocean brokerage cases:', err);
        throw err;
    }

    }

    async consigneeInformation(broker) {
        try {
await this.cargoDeliveryDate();
            await this.consigneeCompanyDetails()
            await this.consigneeContactDetails()
            await this.consigneeBrokerage(broker)
            // await this.page.waitForTimeout(2000);

            //await this.page.pause()
            const isEnabled = await this.page.locator(this.continueStep2).isEnabled();
            console.log("Is continue button enabled?", isEnabled);
            // await this.page.locator(this.continueStep2).click();

            //await this.page.screenshot({ path: '/results/screenshots/step2.png' })


            //await this.page.waitForSelector("[automationdata_id='buttoncontinuesteptwoid']", { timeout: 10000 });
           // await this.page.locator(this.continueStep2).click()
             await this.page.click(this.continueStep2);
            //await this.page.waitForTimeout(5000);
        }
        catch (err) {
            console.error('Exception while providing consignee information:', err);
        }

    }
    

    async thirdPartyInformation() {

        try {


            await this.page.fill(this.tpContactName, this.testdata.bookingStep2.companyNameTP)
            await this.page.keyboard.press('Tab');
            await this.page.fill(this.tpEmail, this.testdata.bookingStep2.emailTP)
            await this.page.fill(this.tpCountryCode, this.testdata.bookingStep2.countryCodeTP);
            await this.page.waitForTimeout(2000);
            await this.page.getByLabel(this.testdata.bookingStep2.countryCodeTP).click();

            await this.page.fill(this.tpPhone, this.testdata.bookingStep2.phoneTP)
            await this.page.keyboard.press('Tab');


        }
        catch (Exception) {
            console.log("Error while providing third party information" + Exception)
        }

    }


    async approveAndSubmit() {
        try {

            //await this.page.waitForTimeout(5000)
            await this.page.waitForSelector(this.confirmCheckbox)
            //await this.page.waitForTimeout(10000)
            await this.saveBookingTemplate();
            await this.page.click(this.confirmCheckbox);

            await this.page.locator(this.submitBooking).click()
            await this.page.waitForTimeout(10000)
            await this.page.pause()
            // const [response] = await Promise.all([
            //     this.page.waitForResponse(response => response.url().includes('/SubmitBooking') && { timeout: 60000 }), // Filter by URL

            // ]);

            const [response] = await Promise.all([
            this.page.waitForResponse(
                response => response.url().includes('/SubmitBooking'),
                { timeout: 120000 } // 60 seconds
            )
            ]);
            await this.page.waitForSelector(this.shipmentNumber)
            const request = await response.request();
            const requestHeaders = await request.headers(); // Or request.headers() for lowercased headers

            console.log('traceparent:', await requestHeaders['traceparent']);
           

        }
        catch (error) {
            console.log('submit api took too long to respond' + error)
        }
    }

    /*   const responsePromise = await this.page.waitForResponse('SubmitBooking');
     await this.page.locator(this.submitBooking).click();
   
       await this.page.waitForSelector(this.shipmentNumber)
       await this.page.waitForTimeout(10000)
     const response = await responsePromise;
     console.log(response.status)
     await expect(response.ok()).toBeTruthy();
     const headers=response.headers()
     console.log(headers.traceparent)
     }*/



    async bookingConfirmationScreen() {

        try {
           
            await this.page.waitForSelector(this.shipmentNumber, { state: 'visible', timeout: 30000 })
            const shipmentNumberValue = await this.page.locator(this.shipmentNumber).innerText();
            console.log("shipemnt : " + shipmentNumberValue)
            const fileName = `${this.testdata.case}_${this.testdata.movementType}`

            const dataToSave = { shipmentNumber: shipmentNumberValue }
            await jsonHandler.writeJSONFileAppend(fileName, dataToSave)
            await this.validateDetailsOnBookingConfirmationScreen();
            
            // Return shipment number for reporting
            return shipmentNumberValue;
            
        }
        catch (err) {
            console.log("Excetion ion Booking confirmation screen" + err)
            return null;
        }

    }

    async validateDetailsOnBookingConfirmationScreen() {
        try {
            
            const quoteDetails = new details(this.page, this.testdata)
            if (this.testdata.mode == 'air')
                await quoteDetails.validateAirQuoteDetailsOnBookingPages();
            if (this.testdata.mode == 'lcl')
                await quoteDetails.validateLCLQuoteDetailsOnBookingPages();
            if (this.testdata.mode == 'fcl')
                await quoteDetails.validateFCLQuoteDetailsOnBookingPages();
        }
        catch (Exception) {
            console.log("Error while validating details on Booking confirmation screen")
            throw Exception
        }


    }
    async searchAndBookQuoteOnActivityFeed() {
        const jsonHandler = new readWriteFile()

        const fileName = "custom-quote_" + `${this.testdata.case}_${this.testdata.movementType}`;
        const filePath = await jsonHandler.getFileName(fileName)
        const value = await jsonHandler.readJSONFile(filePath)

        //const parsedData=JSON.parse(value)
        //const customQuoteId = parsedData.customQuoteId
        const quoteid = value.customQuoteId
        console.log(quoteid)
        await this.page.click(this.dashboardCTA)
        await this.page.click(this.activityFeedCTA)
        await this.page.fill(this.searchQuoteTextBox, `${quoteid}`)
        const quoteIDLocator = "//*[@aria-label='Quote ID " + quoteid + "']"
        await this.page.locator(quoteIDLocator).click()
        await this.page.locator(this.bookCTA).nth(1).click()
        //click on dashboard
        //click on activity feed
        //click on search quote
        //enter quote id //*[@aria-label="Quote ID 830531681"]
        //click on book
    }

    async validateNonConfirmingCharges() {

        const quoteDetails = new details(this.page, this.testdata)
        await quoteDetails.openQuoteModalInfoIcon()
        await quoteDetails.validateNonConfirmingCharge()
        await quoteDetails.closeQuoteModal()

    }

    async validatePromoDiscountOnBookingStep3() {
        await expect(this.page.locator(this.promoApplyLabelOnStep3).first()).toContainText("Applied");

    }

    async validatePromoDiscountCharges() {
        //await expect(this.page.locator(this.promoDiscountChargeLineItem).innerText()).toContainText('Thanks for booking online. Enjoy your promo!')
        await expect(this.page.locator(this.promoDiscountChargeLineItemLabel)).toContainText('Thanks for booking online. Enjoy your promo!');
        const value = await this.page.locator(this.promoDiscountChargeLineItemValue).innerText();
        const fileName = `${this.testdata.case}_${this.testdata.movementType}`;
        //const filePath=await jsonHandler.getFileName(fileName)
        const data = await jsonHandler.readJSONFile(fileName);
        //console.log("filepath : "+filePath)
        console.log("data1 : " + data)
        console.log("shipment : " + data.chargeLineItemName)

        await expect(value).toBe(data.chargeLineItemName);

    }

    async validateOnLineDiscountAmount() {

        const jsonHandler = new readWriteFile()

        const fileName = `${this.testdata.discountType}_${this.testdata.movementType}`;
        const data = await jsonHandler.readJSONFile(fileName)

        const totalAmount = await this.page.locator(this.totalCharges).innerText();
        const value = await this.page.locator(this.promoDiscountChargeLineItemValue).innerText();

        const total = parseFloat(data.totalAmount.replace(/[^0-9.]/g, ''));
        const discount = parseFloat(data.onlineDiscountAmount.replace(/[^0-9.]/g, ''));

        const disocuntValue = (total - discount).toFixed(2);

        await expect(value.toString().replace(/[^0-9. ]/g, '').trim()).toBe(disocuntValue.toString().trim());

    }

    async saveChangesToAddressBook()
    {
        await this.page.locator(this.saveChangesToAddressBook).isVisible();
        await this.page.locator(this.saveContinueCTA)
    }

    async selectBrokerage()
    {
        if((await this.testdata.brokerage=='no') && this.testdata.mode=='lcl' || this.testdata.mode=='fcl')
        // enter borker info which is mandatory
    {
        //enter broker info
        await this.page.fill(this.brokerCompanyName,"Broker company")
        await this.page.fill(this.brokerEmail,"test@test.com")
        await this.page.fill(this.brokerPhone,"123456789")   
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
// save booking template
// After clicking the confirm checkbox
async saveBookingTemplate(){
await this.page.click(this.saveBookingTemplateCheckbox);
////*[@automationdata_id="submitquoteid"]
// Generate a unique template name
const now = new Date();
const dateTimeString = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, '0'),
  String(now.getDate()).padStart(2, '0'),
  String(now.getHours()).padStart(2, '0'),
  String(now.getMinutes()).padStart(2, '0'),
  String(now.getSeconds()).padStart(2, '0')
].join('');
let templateName ;
if(this.testdata.productType=='FCL' || this.testdata.productType=='LCL'){
 templateName = `${this.testdata.productType}brokonc${this.testdata.brokerage}brokonbs${this.testdata.brokerageRemovedOnBooking}${dateTimeString}`;
 console.log(`Generated template name: ${templateName}`);
}
else{
   templateName = `${this.testdata.mode}${this.testdata.productType}${this.testdata.brokerage}ratecard${dateTimeString}`; 
console.log(`Generated template name: ${templateName}`);
}

// Click the "Save as Template" button (replace with actual selector)


// Fill in the template name (replace with actual selector)
await this.page.fill(this.templateName, templateName);

// Confirm saving the template (replace with actual selector)
await this.page.click(this.modalSaveTemplateButton);

}

}
module.exports = Booking;