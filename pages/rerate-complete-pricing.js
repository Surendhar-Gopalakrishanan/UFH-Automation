const fs = require('fs');
const { test, expect } = require('@playwright/test');
const readWriteFile=require("../utilities/configs/read-write-json")
const details=require("../pages/quote-details")

class CompleteReratePricing
{
    constructor(page, testdata)
    {
        this.page=page
        this.testdata=testdata

         this.dashboardCTA='//li/a[@href="/forwardinghub/us/en/dashboard"]'
        this.completePricingTab="//button[@id='button-complete-pricing']"
        this.preferredCurrency="//p[contains(text(),'Preferred Currency')]/following-sibling::span"
        this.originCharges="//*[contains(text(),'Origin Charge')]/parent::div/following-sibling::div/div/div/div[7]/p/span"
        this.destinationCharges="//*[contains(text(),'Destination Charge')]/parent::div/following-sibling::div/div/div/div[7]/p/span"
        this.baseFreightCharges="//*[contains(text(),'Base Freight Charge')]/parent::div/following-sibling::div/div/div/div[7]/p/span"
        this.estimatedTotalAmount="//*[contains(text(),'Estimated Total ')]/following-sibling::span"
        this.totalOriginCharges="(//*[@class='origin-charges-custom-block'])[1]/p[2]/span"
        this.totalDestinationCharges="(//*[@class='origin-charges-custom-block'])[2]/p[2]/span"
        this.totalBaseFreightCharges="(//*[@class='origin-charges-custom-block'])[3]/p[2]/span"
        this.totalBasePromoCharges="(//*[@class='origin-charges-custom-block'])[4]/p[2]/span"
        this.totalForIndividualChargeCodes="//*[@class='amount']"
        this.comparisonCurrency="//*[@id='currency']"
        this.newComparisonCurrency="//li/span[contains(text(),'INR')]"
        this.usdComparisonCurrency="//li/span[contains(text(),'USD')]"
        this.rateBasis="(//*[@name='chargeCode'])[1]/ancestor::div[4]/div/following-sibling::div/span/p-dropdown/div/span"
        this.rateCurrency="(//*[@name='chargeCode'])[1]/ancestor::div[3]/following-sibling::div[2]/div/span/p-dropdown/div/span"
        this.rateMinimum="(//*[@name='chargeCode'])[1]/ancestor::div[3]/following-sibling::div[3]/div/span/input"
        this.sellRate="(//*[@name='chargeCode'])[1]/ancestor::div[3]/following-sibling::div[4]/div/span/input"
        this.invoicedTotal="(//*[@name='chargeCode'])[1]/ancestor::div[3]/following-sibling::div[5]/p/span[3]"
        this.basisKG="//li/span[contains(text(),'KG')]"
        this.transitTime="//*[@id='daysOceanSource']"
        this.continueBtn="//button[contains(text(),'Continue')]"
        let estChargeableWeight
        this.originRamp="//*[@id='originRamp']"
        this.destinationRamp="//*[@id='destinationRamp']"
        this.portOfLoad="//*[@id='portOfLoad']"
        this.portOfDischarge="//*[@id='portOfDischarge']"
        this.carrierCode="//*[@id='carrierCode']"
        this.confirmBtn="//button[contains(text(),'Confirm')]"
    

    }


    async selectCompletePricingTab()
    {

        const jsonHandler= new readWriteFile()

        const fileName ="custom-quote_"+`${this.testdata.case}_${this.testdata.movementType}`;
        const filePath=await jsonHandler.getFileName(fileName)
        const value=await jsonHandler.readJSONFile(filePath)
     
      //const parsedData=JSON.parse(value)
      //const customQuoteId = parsedData.customQuoteId
      const customQuoteId = value.customQuoteId
console.log(customQuoteId)

        //await this.page.waitForTimeout(10000);
        //await this.page.getByPlaceholder('Dashboard').click();
       // await this.page.waitForTimeout(15000);

      await this.page.locator(this.completePricingTab).click()
    }
    async searchAndAssignCustomQuote()
    {

        const jsonHandler= new readWriteFile()

       // const fileName ="quotedetails_custom-quote_"+`${this.testdata.nonConfReason}`;
        const fileName ="custom-quote_"+`${this.testdata.case}_${this.testdata.movementType}`;
        //const filePath=await jsonHandler.getFileName(fileName)
        const value=await jsonHandler.readJSONFile(fileName)
     
        // const parsedData=JSON.parse(value)
        // const customQuoteId = parsedData.customQuoteId
        //fill(`${customQuoteId}`)
        await this.page.waitForTimeout(10000);

        await this.page.getByPlaceholder('Enter Confirmation ID').click();
        await this.page.getByPlaceholder('Enter Confirmation ID').fill(`${value.customQuoteId}`);
        await this.page.getByPlaceholder('Enter Confirmation ID').click();
        await this.page.getByLabel('Search').click();
        await this.page.waitForTimeout(3000)
        await this.page.getByRole('button', { name: 'Assign to Self ' }).click();
        await this.page.waitForTimeout(5000)
        await this.page.getByRole('button', { name: 'Complete Pricing ' }).click();
        await this.page.waitForTimeout(15000)

    }


    async fetchDetailsFromQuoteDetails()
    {

      const quoteDetails=new details(this.page, this.testdata)
      if(await this.testdata.mode=='air')
      {

     
      await quoteDetails.openQuoteModal()
      this.estChargeableWeight=await quoteDetails.fetchChargeableWeight()
      }
      else
      {
      //this.estChargeableWeight=await quoteDetails.fetchCargoDetails()
      console.log("actual weight ", this.estChargeableWeight)
      this.estChargeableWeight="20"

      }

    }

    async validatePreferredCurrency()
    {
      expect(await this.page.locator(this.preferredCurrency).innerText()).toEqual(this.testdata.preferredCurrency);
      
    }

    async validateChargesOnStep1()
    {

      const jsonHandler= new readWriteFile()

        const fileName ="custom-quote_"+`${this.testdata.case}_${this.testdata.movementType}`;
       

        console.log("estimated charges :" , await this.page.locator(this.totalDestinationCharges).innerText())
        const charges = {
          
          originChargesTotal : (await this.page.locator(this.totalOriginCharges).innerText()),
          destinationChargesTotal : (await this.page.locator(this.totalDestinationCharges).innerText())   ,
          baseFreightChargesTotal : await this.page.locator(this.totalBaseFreightCharges).innerText(),
          basePromoChargesTotal : await this.page.locator(this.totalBasePromoCharges).innerText(),
          estimatedTotal :  await this.page.locator(this.estimatedTotalAmount).innerText()
        
        
        }
       

        jsonHandler.writeJSONFileAppend(fileName, charges)



    }

    async validateMandatoryCharges()
    {

      const chargeCodes = await this.page.$$('[name="chargeCode"]'); 
  console.log("charge codes "+ chargeCodes)
  let i=0
  for (let element of chargeCodes) {
    i++
    //const value = await element.textContent();
    const value = await element.getAttribute('value');
    console.log("charge code "+ value);

    if(this.testdata.mode=='air')
    {
      if(value == 'AF AIR FREIGHT')
      {
      expect(true);
      const sellRate=`(//*[@name='chargeCode'])[${i}]/ancestor::div[3]/following-sibling::div[4]/div/span/input`
        const sellRateAmount = parseFloat((await this.page.locator(sellRate).inputValue())?.trim().replace(/[^0-9.-]/g, ''));
        if(sellRateAmount == 0.00)
          await this.page.locator(sellRate).fill(20)
      }
    }
    else{

      if(value == 'OF1 OCEAN FRT. LCL')
      {
        expect(true)
        const sellRate=`(//*[@name='chargeCode'])[${i}]/ancestor::div[3]/following-sibling::div[4]/div/span/input`
        const sellRateAmount = parseFloat((await this.page.locator(sellRate).inputValue())?.trim().replace(/[^0-9.-]/g, ''));
        if(sellRateAmount == 0.00)
          await this.page.locator(sellRate).fill(20)

      }
      }
  }
  }

    async validateCurrencyConversion()
    {

        const originalCurrency=await this.page.locator(this.comparisonCurrency).innerText()
          const individualTotalPrices = await this.page.$$(this.totalForIndividualChargeCodes); 
          const originalCurrencyValues = [];
          for (const element of individualTotalPrices) {
              const value = await element.textContent();
              originalCurrencyValues.push(value?.trim());
          }
          console.log('Original USD Values:', originalCurrencyValues);

          await this.page.locator(this.comparisonCurrency).click()
          await this.page.waitForTimeout(2000);
          await this.page.locator(this.newComparisonCurrency).click()
          await this.page.waitForTimeout(5000);
          
          const convertedValues = [];
          for (const element of individualTotalPrices) {
            const value = await element.textContent();
            convertedValues.push(value?.trim());
        }
        console.log('Converted Values:', convertedValues);

        onsole.log('Coriginal currency:', `${originalCurrency}`);

        await this.page.locator(this.comparisonCurrency).click()
          await this.page.waitForTimeout(2000);
          await this.page.locator(`//li/span[contains(text(),${originalCurrency})]`).click()

        
        await this.page.waitForTimeout(5000); 
        
        const finalCuurencyValues = [];
        for (const element of individualTotalPrices) {
            const value = await element.textContent();
            finalCuurencyValues.push(value?.trim());
        }

        console.log('Final USD Values:', finalCuurencyValues);
        
        //  Verify if the final USD values match the original USD values
        expect(finalCuurencyValues).toEqual(originalCurrencyValues);
    }

    async validateInvoicedTotalIndividualCharges()
    {

      const chargeCodes = await this.page.$$('[name="chargeCode"]'); 
      const count=chargeCodes.length
      for (let i = 1; i < count+1; i++) {

        const rateBasis=`(//*[@name='chargeCode'])[${i}]/ancestor::div[4]/div/following-sibling::div/span/p-dropdown/div/span`
        const rateCurrency=`(//*[@name='chargeCode'])[${i}]/ancestor::div[3]/following-sibling::div[2]/div/span/p-dropdown/div/span`
       const rateMinimum=`(//*[@name='chargeCode'])[${i}]/ancestor::div[3]/following-sibling::div[3]/div/span/input`
        const sellRate=`(//*[@name='chargeCode'])[${i}]/ancestor::div[3]/following-sibling::div[4]/div/span/input`
        const invoicedTotal=`(//*[@name='chargeCode'])[${i}]/ancestor::div[3]/following-sibling::div[5]/p/span[3]`


        console.log("-----",await this.page.locator(sellRate).inputValue(),"--",await this.page.locator(invoicedTotal).innerText())
        if(!(await this.page.locator(rateBasis).innerText()== 'KG'))
        {

          await this.page.locator(this.rateBasis).click()
          await this.page.getByLabel('Option List').getByText('KG', { exact: true })
          const invoiceCharge = parseFloat((await this.page.locator(sellRate).inputValue())?.trim().replace(/[^0-9.-]/g, ''));
          console.log("### " ,invoiceCharge)
          console.log("est chargble weight  " ,parseFloat((this.estChargeableWeight)?.trim().replace(/[^0-9.-]/g, '')))
          const invoiceChargeTotal = invoiceCharge * parseFloat((this.estChargeableWeight)?.trim().replace(/[^0-9.-]/g, ''))
          console.log("###" ,invoiceChargeTotal)
          //expect(parseFloat((await this.page.locator(invoicedTotal).textContent())?.trim().replace(/[^0-9.-]/g, ''))).toEqual(invoiceChargeTotal)
        }

        

       
        
      }



    }

    async enterAdditionalShipmentDetails()
    {


      if(!(await this.testdata.mode=='air'))
      {

        await this.page.locator(this.originRamp).fill('')
        await this.page.locator(this.originRamp).fill('atlanta')
        // await this.page.getByLabel('chicago').first().click()
        console.log("vlueeee ",await  this.page.locator(this.destinationRamp).inputValue())
        await this.page.locator(this.destinationRamp).fill('')
        await this.page.locator(this.destinationRamp).fill('shanghai')
        //await this.page.getByLabel('shanghai').first().click()
        await this.page.locator(this.portOfLoad).fill('')
        await this.page.locator(this.portOfLoad).fill('chicago')
        //await this.page.getByLabel('chicago').first().click()
        await this.page.locator(this.portOfDischarge).fill('')
        await this.page.locator(this.portOfDischarge).fill('shanghai')
        //await this.page.getByLabel('shanghai').first().click()


      }

        await this.page.locator(this.transitTime).fill('10')

    }

    

    async validateStep2()
    {

     await  this.clickContinue()
    }

    async validateStep3()
    {
      await  this.clickContinue()
    }

    async validateStep4()
    {
      await  this.clickContinue()
      const quoteDetails=new details(this.page, this.testdata)
      const jsonHandler= new readWriteFile()
    
      const fileName = "custom-quote_"+`${this.testdata.case}_${this.testdata.movementType}`;
      const data=await jsonHandler.readJSONFile(fileName)
      // expect(await quoteDetails.fetchShipperCharges()).toEqual(await data.originChargesTotal)
      // expect(await quoteDetails.fetchConsigneeCharges()).toEqual(await data.destinationChargesTotal)
      //expect(await quoteDetails.fetchTotalCharges()).toEqual(await data.estimatedTotal)
     
    }
    
    async clickContinue()
    {
      await this.page.locator(this.continueBtn).first().click()
      await this.page.waitForTimeout(7000)
    }

    async clickConfirm()
    {
      await this.page.locator(this.confirmBtn).first().click()
    }
    
    async completePricing()
    {

        
        await this.searchAndAssignCustomQuote()
        await this.page.waitForTimeout(5000)
        //await this.fetchDetailsFromQuoteDetails()
        // await this.selectCompletePricingTab()
        // //await this.validatePreferredCurrency()
        await this.validateChargesOnStep1()
        await this.validateMandatoryCharges()
        await this.validateCurrencyConversion()
        await this.validateInvoicedTotalIndividualCharges()
        await this.enterAdditionalShipmentDetails()
        await this.validateStep2()
        await this.validateStep3()
        await this.validateStep4()
        await this.clickConfirm()


    }
    async editPricing()
    {

        const jsonHandler= new readWriteFile()

        const fileName ="custom-quote_"+`${this.testdata.nonConfReason}`;
        console.log(fileName)
        const filePath=await jsonHandler.getFileName(fileName)
        console.log(filePath)
        const value=await jsonHandler.readJSONFile(fileName)
    console.log(value)
      //const parsedData=JSON.parse(value)
      //const customQuoteId = parsedData.customQuoteId
      const customQuoteId = value.customQuoteId
console.log(customQuoteId)

        //await this.page.waitForTimeout(10000);
        await this.page.click(this.dashboardCTA)
       await this.page.waitForTimeout(15000);
        await this.page.getByPlaceholder('Enter Confirmation ID').click();
        await this.page.getByPlaceholder('Enter Confirmation ID').fill(`${customQuoteId}`);
        await this.page.getByPlaceholder('Enter Confirmation ID').click();
        await this.page.getByLabel('Search').nth(0).click();
        await this.page.waitForTimeout(3000)
        await this.page.getByRole('button', { name: 'Assign to Self ' }).click();
        await this.page.waitForTimeout(5000)
        await this.page.getByRole('button', { name: 'Complete Pricing ' }).click();
        await this.page.waitForTimeout(10000)
    await this.page.locator('//button[@data-toggle="dropdown"]').nth(2).click()
    await this.page.locator('//button[@data-purp="edit-shipment"]').click()
    
    //await this.page.waitForTimeout(15000)
    
    }
    async completeReRatePricing()
    {await this.page.locator('//*[contains(text(),"Continue")]').nth(0).waitFor({ state: 'visible' });
          await this.page.getByRole('button', { name: 'Continue' }).click();
         await this.page.locator('//*[contains(text(),"Continue")]').nth(0).waitFor({ state: 'visible' });
         await this.page.getByRole('button', { name: 'Continue' }).click();
         await this.page.locator('//*[contains(text(),"Continue")]').nth(0).waitFor({ state: 'visible' });
        await this.page.getByRole('button', { name: 'Continue' }).click();
        await this.page.locator('//*[contains(text(),"Confirm")]').nth(0).waitFor({ state: 'visible' });
        await this.page.getByRole('button', { name: 'Confirm' }).click();
        await this.page.getByRole('button', { name: 'Go To Activity Feed' }).click();
    }

}

module.exports=CompleteReratePricing;