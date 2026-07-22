import { test, expect } from '@playwright/test';
const fs = require('fs');
const path = require('path');
const readWriteFile = require("../utilities/configs/read-write-json")
const details = require("../pages/quote-details")

//import { readwritejson } from '../utilities/configs/readwritejson.js';

class RateCard {
  constructor(page, testdata) {

    //data-automation-id="txt-negotiated-id"

    this.page = page
    this.testdata = testdata
    this.requestBooking = "//*[@automationdata_id='cta-request-booking-id']" //1    
    this.rateCardCompletePricingCTA = "//*[@automationdata_id='cta-complete-pricing-id']" //2
    this.requestBook = "//*[@automationdata_id='cta-pricing-book-ids']" //3
    this.continueWithoutAccount = "(//*[@automationdata_id='savetemplatemodalbuttonid'])[2]"
    this.numberOfResults = "//*[@automationdata_id='txt-results-id']" //4
    //this.quoteSummaryTitle="//*[@class='row col-lg-12']/span"
    this.quoteSummarySectionList = '//*[@class="row col-lg-12"]/span'
    this.quoteId = "//*[@automationdata_id='lbl-quote-id']" //5
    this.brokerageCheckbox = "//*[@automationdata_id='lbl-add-custom-id']" //6
    //this.brokerageAllCheckbox = "//label[text()=' Import Customs Brokerage']"
    this.brokerageAllCheckbox=".estimate-lane-summary-card__checkbox-with-icon upsgff-checkbox"
    this.numberOfRateCards = '//*[@class="horizontal-rate-card-container mt-1 ng-star-inserted"]'
    this.editShipment="//*[@automationdata_id='cta-edit-id']" //7
    // this.quoteDetails = '.quote-details-cont'
    this.insuranceCheckbox = "//*[@automationdata_id='lbl-add-insurance-id']" //8
    this.insuranceCheckboxState="//*[@automationdata_id='lbl-add-insurance-id']/div/div[2]"
    this.filterCurrencyDefault = "//*[@automationdata_id='placeholder-change-currency-id']" //9
    this.filterListSecondCurrency = '(//p-dropdownitem)[2]'
    this.filterListFirstCurrency = '(//p-dropdownitem)[1]'
    this.shipmentTotal = "//*[@automationdata_id='lbl-shipment-total-id']" //10
    this.shipmentTotal1 = this.shipmentTotal.split(" ");
    this.defaultCurrencyOfShipmentTotal = this.shipmentTotal1[0];
    this.negotiatedRateLabel="//*[@data-automation-id='txt-negotiated-id']" //11
    this.defaultCurrencyOfShipmentTotal = this.shipmentTotal1[0];
    this.RequestCustomQuote="//*[@automationdata_id='cta-custom-quote-id']" //12
    this.quoteIdforServiceType="//*[contains(text(),'Consolidated')]/parent::div/parent::div/parent::div/following-sibling::div/div[1]/p[1]"
    this.promoCode = "//*[@automationdata_id='placeholder-discount-code-id']" //13
    this.promoCodeApplyBtn = "//*[@automationdata_id='cta-discount-apply-id']" //14
    this.promoApplyLabel="//app-promo-code/form/div/div/div"
    this.promoApplyLabelOnRateCard="//*[@automationdata_id='tag-promo-applied-id']" //15

    this.onlineDiscountBanner="//*[@automationdata_id='tag-online-discount-id']" //16
    this.totalAmount="(//*[contains(text(),' Market Rate')]/preceding-sibling::p[1])[1]"
    this.onlineDiscountAmount="(//*[contains(text(),'Book Online Now')]/preceding-sibling::p[1])[1]"
  }


  async selectRateCard() {
    // await this.validateQuoteSummary();
    await this.page.evaluate(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    await this.page.waitForSelector(this.editShipment)
      if(this.testdata.case.includes('negotiated'))
      await this.verifyNegotiatedLabelOnRateCards()
    if(this.testdata.case.includes('ground'))
     await this.verifyGroundLabelOnRateCards()
    
    await this.fetchShipmentTotal()

    
    if (await this.page.locator(this.requestBooking).first().isVisible()) {

      await this.page.locator(this.requestBooking).first().click();
      if (!this.testdata.case.includes('negotiated'))
        await this.page.click(this.continueWithoutAccount);
    }
    else
      if (await this.page.locator(this.requestBook).first().isVisible()) {
        await this.page.locator(this.requestBook).first().click();
        if (!this.testdata.case.includes('negotiated'))
          await this.page.click(this.continueWithoutAccount);
      }
    //await this.page.locator(this.requestBooking).first().click();

  
  }


  async selectCustomQuoteDummyRateCard()
  {
    if(this.testdata.mode =='lcl' || this.testdata.mode=='fcl')
    {
      await this.page.locator(this.RequestCustomQuote).click()
    }
  }

  async fetchShipmentTotal() {


    const quoteDetails = new details(this.page, this.testdata)
    await quoteDetails.openDetailsModal();
      await quoteDetails.validateQuoteDetails();
      await quoteDetails.saveQuoteDetailsToFile();
      await quoteDetails.closeQuoteModal()


  }

  async validateNonConfirmingCharges() {

    const quoteDetails = new details(this.page, this.testdata)
    await quoteDetails.openDetailsModal();
    await quoteDetails.validateNonConfirmingCharge()
    await quoteDetails.closeQuoteModal()

  }


  async selectBrokerage() {

    //await this.page.pause()
    if(!this.testdata.case.includes("domestic"))
    {

    await this.page.locator(this.brokerageAllCheckbox).nth(0).waitFor();
    if (this.testdata.brokerage == 'no') {
      const valueForBothBrokerageCheckBoxes= await this.page.locator(this.brokerageAllCheckbox).all()
      for(let checkbox of valueForBothBrokerageCheckBoxes)
      {
      const valueOfImportCheckbox = await checkbox.locator('div').nth(2).getAttribute('data-p-highlight')
      const brokerageLabel= await checkbox.getAttribute('formcontrolname')
      console.log("value for import " + valueOfImportCheckbox)
      console.log("brokerage label " + brokerageLabel)
      if (`${valueOfImportCheckbox}` == 'true' && brokerageLabel.includes('Brokerage')){
        await checkbox.click()}
      }
    }

    if (this.testdata.brokerage == 'yes') {
      //await this.page.pause()
      const value = await this.page.locator(this.brokerageAllCheckbox).getAttribute('p-checkbox-label-active')
      console.log("value for yes " + value)
      if (value == null)
        await this.page.locator(this.brokerageAllCheckbox).click()
    }

  }
  }

  async selectInsurance() {

    
    if (this.testdata.insurance == 'no') {
      const value = await this.page.locator(this.insuranceCheckboxState).getAttribute('data-p-highlight')
      if (`${value}` == 'true')
        await this.page.locator(this.insuranceCheckbox).click()
    }

    if (this.testdata.insurance === 'yes') {
     
      const value = await this.page.locator(this.insuranceCheckboxState).getAttribute('data-p-highlight')
    
      if (`${value}` == 'false')
        await this.page.locator(this.insuranceCheckbox).click()
    }

  }
  


  async verifyCurrencyConversion() {

    const shipmentTotalValue = await this.page.locator(this.shipmentTotal).nth(0).innerText();

    console.log(shipmentTotalValue);
    const shipmentTotal1 = shipmentTotalValue.split(" ");
    const defaultCurrencyOfShipmentTotal = shipmentTotal1[0];

    console.log(defaultCurrencyOfShipmentTotal);
    const defaultFilterCurrencyValue = await this.page.locator(this.filterCurrencyDefault).innerText();
    if (defaultFilterCurrencyValue == defaultCurrencyOfShipmentTotal) {
      console.log(defaultFilterCurrencyValue + ' currencies are matching ' + defaultCurrencyOfShipmentTotal)
    }
    else {
      console.log(defaultFilterCurrencyValue + ' currencies are not matching ' + defaultCurrencyOfShipmentTotal)
    }
    const shipmentTotalAmount = shipmentTotal1[1];
    console.log("amounttt" + shipmentTotalAmount);
    // change currency from dropdown and validate that currency change is refelected
    await this.page.locator(this.filterCurrencyDefault).click()
    const secondCurrencyValue = await this.page.locator(this.filterListSecondCurrency).innerText()
    await this.page.locator(this.filterListSecondCurrency).click()
    await this.page.waitForTimeout(50000);
    const shipmentTotalAfterCurrencyChange = await this.page.locator(this.shipmentTotal).nth(0).innerText();
    const shipmentTotalAfterCurrencyChange1 = shipmentTotalAfterCurrencyChange.split(" ");
    const shipmentTotalAfterCurrencyChange2 = shipmentTotalAfterCurrencyChange1[0];
    console.log('currency after changing to eur : ' + shipmentTotalAfterCurrencyChange2)
    const shipmentTotalAmountAfterCurrencyChange = shipmentTotalAfterCurrencyChange1[1];
    //match changed currency
    if (secondCurrencyValue == shipmentTotalAfterCurrencyChange2) {
      console.log(secondCurrencyValue + ' currencies are matching ' + shipmentTotalAfterCurrencyChange2)
    }
    else {
      console.log(secondCurrencyValue + ' currencies are not matching ' + shipmentTotalAfterCurrencyChange2)
    }
    //match changed shipment total with previous shipment total amount
    if (shipmentTotalAmount != shipmentTotalAmountAfterCurrencyChange) {
      console.log(shipmentTotalAmount + " and " + shipmentTotalAmountAfterCurrencyChange + ' are different, Hence currency filter is working')
      //validate if we change it to default again then also amount is matching
      await this.page.locator(this.filterCurrencyDefault).click()
      const firstCurrencyValue = await this.page.locator(this.filterListFirstCurrency).innerText()
      await this.page.locator(this.filterListFirstCurrency).click()
      const shipmentTotalAfterSetToDefaultCurrency = await this.page.locator(this.shipmentTotal).nth(0).innerText();
      const shipmentTotalAfterSetToDefaultCurrency1 = shipmentTotalAfterSetToDefaultCurrency.split(" ");
      const shipmentTotalAfterSetToDefaultCurrency2 = shipmentTotalAfterSetToDefaultCurrency1[0];
      const shipmentTotalAmountAfterSetToDefaultCurrency1 = shipmentTotalAfterSetToDefaultCurrency1[1];
      if (shipmentTotalAmount == shipmentTotalAmountAfterSetToDefaultCurrency1) {
        if (shipmentTotalAfterSetToDefaultCurrency2 == firstCurrencyValue) {
          console.log('amount is correct after setting currency to default currency')
        }
        else {
          console.log('default currency amount is different')
        }
      }
      else {
        console.log(this.shipmentTotal + " and " + shipmentTotalAmountAfterCurrencyChange + ' are same, Hence currency filter is not working')
      }

    }

  }

  async saveQuoteIdOfAServiceType()
  {
    await this.page.waitForTimeout(5000);
    const jsonHandler= new readWriteFile()
    
        const fileName = `${this.testdata.case}_${this.testdata.movementType}`;
       
        const dataToSave = 
          {
            quoteId: await this.page.locator(this.quoteIdforServiceType).first().innerText(),
          }
          await jsonHandler.writeJSONFile(fileName,dataToSave)

  }

  async verifyNegotiatedLabelOnRateCards()
    {
      await this.page.waitForTimeout(2000);
      const rate = this.page.locator(this.negotiatedRateLabel).first();
      await expect(rate).toContainText('Negotiated Rate');

    } 

  async verifyOnlineRateCards()
    {
      await this.page.waitForTimeout(12000);
      const rate =  await this.page.getByText('Market Rate').first();
      await expect(rate).toContainText('Market Rate');
 
    }   
 
    async selectCustomDummyRateCard()
    {
      await this.page.waitForTimeout(5000);
      await this.page.locator(this.RequestCustomQuote).first().click();
    }

	
  async selectReRateCard() {

    //await this.page.waitForTimeout(20000);
    await this.page.locator(this.rateCardCompletePricingCTA).first().click()

  }
  

  async applyPromoCode()
  {
    await this.page.waitForTimeout(5000);
    await this.page.fill(this.promoCode, this.testdata.promocode);
    await this.page.locator(this.promoCodeApplyBtn).click()

  }

  async validatePromoAppliedLabels()
  {
    await this.page.waitForTimeout(10000);
    await expect(this.page.locator(this.promoApplyLabel).first()).toContainText("Promo Applied");
    await expect(this.page.locator(this.promoApplyLabelOnRateCard).first()).toContainText("Applied");
  }

  async validateOnlineDiscountBanner()
  {
    
     await expect(this.page.locator(this.onlineDiscountBanner)).toBeVisible();

  }

  async saveOnlineDiscountAmounts()
  {
     await this.page.waitForTimeout(10000);
     await this.validateOnlineDiscountBanner();
     const jsonHandler= new readWriteFile()
    
        const fileName = `${this.testdata.discountType}_${this.testdata.movementType}`;
       
        const dataToSave = 
          {
            totalAmount: await this.page.locator(this.totalAmount).first().innerText(),
            onlineDiscountAmount: await this.page.locator(this.onlineDiscountAmount).first().innerText(),

          }
       

      await jsonHandler.writeJSONFile(fileName,dataToSave)

  }
  async verifyRatesVisibility(canViewRates) {
    if (canViewRates) {
      await expect(this.rateTable).toBeVisible();
    } else {
      await expect(this.rateTable).not.toContainText(/\$\d+/);
    }
  }
  async verifyGroundLabelOnRateCards()
  {
    await this.page.waitForTimeout(2000);
      const groundrate =  await this.page.getByText('UPS Expedited Ground Freight')
      await expect(groundrate).toContainText('UPS Expedited Ground Freight');
      const groundAirRate =  await this.page.getByText('UPS Expedited Air Freight')
      await expect(groundAirRate).toContainText('UPS Expedited Air Freight');
 
  }
  
}


module.exports = RateCard;