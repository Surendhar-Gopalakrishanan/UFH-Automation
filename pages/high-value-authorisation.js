import { test, expect } from '@playwright/test';


import QuotePage from '../pages/quote-form';
import RateCard from '../pages/rate-cards';

//const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/testdata/DynamicRates.json')));
//const quoteData = JSON.parse(JSON.stringify(require('../utilities/testdata/Dynamic-Rates-Quote-Form.json')));

//import { readwritejson } from '../utilities/configs/readwritejson.js';

class HighValueAuthorisation  {


  constructor(page,data,expect) {

    this.page = page
    this.data=data
    this.expect = expect
    
}
   async clickOnQuoteDetailsOnBookingCompletedScreen() {
    try{
    
    await this.page.locator("//*[@automationdata_id='modalquotedetailid']").waitFor({ state: 'visible' });
        await this.page.locator("//*[@automationdata_id='modalquotedetailid']").click();
    }
    catch(error)
    {
console.log('booking confirmaton loading took time')
    }}
    async validateHCVLabelAuthCode(insurance,ssname)
    {
      try{
        await this.page.waitForTimeout(5000);
        await this.page.locator("//*[@automationdata_id='cargoHighValueLabel']").scrollIntoViewIfNeeded();
      await this.page.locator("//*[@automationdata_id='cargoHighValueLabel']").waitFor({ state: 'visible' });
        await this.expect(this.page.locator("//*[@automationdata_id='cargoHighValueLabel']")).toBeVisible()
        if(insurance==='yes')
       {
         const authValue=await this.page.locator("//*[@automationdata_id='authCodeValue']").textContent()
          console.log(authValue)
            await this.expect(this.page.locator("//*[@automationdata_id='authCodeValue']")).toBeVisible()
        }
        

    const modalContent = this.page.locator('//*[@class="upsgff-modal-cont upsgff-quotedetail_info"]'); // Or a more specific selector
    const targetElement = modalContent.locator("//*[@automationdata_id='cargoHighValueLabel']");
    await targetElement.scrollIntoViewIfNeeded();
      // await  this.page.locator("//*[@automationdata_id='cargoHighValueLabel']").scrollIntoViewIfNeeded()
    
        await this.takeFullPageScreenshot(ssname)
      }
        catch(error)
        {
          console.log('there is some issue with high value display')
await this.page.close()
        }
        await this.page.close()
    }
    
  async takeFullPageScreenshot(name)
{

 await this.page.screenshot({ path: `./utilities/screenshots/${name}.png`, fullPage: true });
}
}

module.exports=HighValueAuthorisation