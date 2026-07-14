import { test, expect } from '@playwright/test';
const fs = require('fs');
const path = require('path');
const readWriteFile = require("../utilities/configs/readwritejson")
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
                    //if( this.testdata.brokerage == 'no')
                    await broker.brokerDetails()
                if (this.testdata.incoterm == 'prepaid' && this.testdata.brokerage == 'yes')
                    // if( this.testdata.brokerage == 'yes')
                    await broker.firstTimeBrokerDetails()
            }
        }
        catch (err) {
            console.log('Exception while providing broker details', err)
        }

    }

    async shipperInformation(broker) {

        await this.shipperCompanyDetails()
        await this.shipperContactDetails()
        //await this.shipperBrokerage(broker)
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
            if ((this.testdata.incoterm == 'collect' || this.testdata.incoterm == 'thirdparty') && this.testdata.brokerage == 'no')

                await broker.brokerDetails()
            if ((this.testdata.incoterm == 'collect' || this.testdata.incoterm == 'thirdparty') && this.testdata.brokerage == 'yes')

                await broker.firstTimeBrokerDetails()
            // }
        }
        catch (err) {
            console.log('Exception while providing step 2 broker details', err)
        }
    }

    async consigneeInformation(broker) {
        try {

            await this.consigneeCompanyDetails()
            await this.consigneeContactDetails()
           // await this.consigneeBrokerage(broker)
            // await this.page.waitForTimeout(2000);
            const isEnabled = await this.page.locator(this.continueStep2).isEnabled();
            console.log("Is continue button enabled?", isEnabled);
            // await this.page.locator(this.continueStep2).click();

            await this.page.screenshot({ path: '/results/screenshots/step2.png' })


            await this.page.waitForSelector("[automationdata_id='buttoncontinuesteptwoid']", { timeout: 10000 });
            await this.page.locator(this.continueStep2).click()

            await this.page.waitForTimeout(5000);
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
            await this.page.click(this.confirmCheckbox);

            await this.page.locator(this.submitBooking).click()
            await this.page.waitForTimeout(10000)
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
            const request = response.request();
            const requestHeaders = await request.headers(); // Or request.headers() for lowercased headers

            console.log('traceparent:', requestHeaders['traceparent']);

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
            
        }
        catch (err) {
            console.log("Excetion ion Booking confirmation screen" + err)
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

}

module.exports = Booking;