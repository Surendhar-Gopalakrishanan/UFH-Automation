const { TIMEOUT } = require("dns")
const UtilMethods = require("../utilities/common-functions/util-methods")

class GuestUserTabsLoad extends UtilMethods
{
    constructor(page,expect,locale)
    {
        super(page)
        this.page=page
        this.expect=expect
        this.locale=locale
        this.quoteTab="//*[@automationdata_id='quotemenuid']"
        this.nonGuidedFlow="//*[@data-pc-name='inputswitch']/div/input"
        this.quotePage="//span[@class='p-inputswitch-slider']"
        this.bookTab=`//*[@href='/forwardinghub/${this.locale}/shipment']`
        this.bookPage="ups-gff-booking-logged-out-view"
        this.trackTab=`//*[@href="/forwardinghub/${this.locale}/tracking"]`
        this.trackPage="#trackingNumber"
        this.supportTab='//*[@class="support-icon-svg"]'
        

        

    }

async verifyDefaultLandingView()
{
    await this.page.waitForLoadState()
   //const cookiesPromt=await this.page.locator('//*[@class="radio-button__control"]').nth(0)
    //const isVisible = await cookiesPromt.isVisible();
    if(await this.page.locator('//*[@class="radio-button__control"]').nth(0).isVisible())
    {
        await this.page.locator('//*[@class="radio-button__control"]').nth(0).click()
        await this.page.locator('//*[@id="consent_prompt_submit"]').click()
    }
//await this.page.locator(this.quotePage).waitFor({ state: 'visible' });
//console.log('verifying quote tab')
//await this.page.waitForSelector(this.quotePage)


}
    async selectQuote()
    {
         await this.page.waitForTimeout(5000)
await this.page.waitForSelector(this.quoteTab)
        await this.page.locator(this.quoteTab).click({force:true})
    }
    async selectBookTabAndValidate()
    { await this.page.waitForTimeout(5000)
        await this.page.waitForLoadState()
        console.log('verifying book tab')
        console.log(this.bookTab)
        await this.page.locator(this.bookTab).click({force:true})
       await this.page.waitForSelector(this.bookPage)
       
        

    }
    async selectTrackTabAndValidate()
    {
         await this.page.waitForTimeout(5000)
        await this.page.locator(this.trackTab).click({force:true})
        
        await this.expect(this.page.locator(this.trackPage).nth(0)).toBeVisible()

    }
    async selectSupportTabAndValidate()
    {
         await this.page.waitForTimeout(5000)
         await this.page.waitForLoadState()
        await this.page.locator(this.supportTab).click({force:true})
        
        const [pages] = await Promise.all([this.page.context().waitForEvent("page")]);
        const tabs = pages.context().pages();
        console.log(tabs.length);
        await tabs[1].waitForLoadState("load");
        console.log("first" + (await tabs[0].title()));
        console.log("second" + (await tabs[1].title()));

    }

    async clickAndVerifyAlltabs()
    {
        await this.selectQuote()
        this.takeFullPageScreenshot(`${this.locale}quotepage`);
       await this.selectBookTabAndValidate()
       
       this.takeFullPageScreenshot(`${this.locale}Booktab`);
       await this.selectTrackTabAndValidate()
       //this.takeFullPageScreenshot(`${this.locale}tracktab`);
       //await  this.selectSupportTabAndValidate()
       //this.takeFullPageScreenshot(`${this.locale}supporttab`);
    }
    // this is to validate banner for guest  rate
    async validateGoodNewsBanner()
    {
        await this.expect(this.page.getByText('Good news! We found your')).toBeVisible();
    }
    //this is to validate login to Book cta on any rate card
async validateLoginToBookCTA()
{
  const textLocator = await this.page.locator('text=Log in to Book');

  // Get number of elements with the text
  const count = await textLocator.count();

  await this.expect(count).toBeGreaterThan(0);
}
// this is to validate publiched rate label
async validatePublishedRateLabel()
{const textLocator = await this.page.locator('text=Published Rate');

  // Get number of elements with the text
  const count = await textLocator.count();

  await this.expect(count).toBeGreaterThan(0);

}
// this is to validate request rate label
async validateRequestRateLabel()
{const textLocator = await this.page.locator('text=Request Rate');

  // Get number of elements with the text
  const count = await textLocator.count();

  await this.expect(count).toBeGreaterThan(0);

}
    async validateRateType(rateType)
    { try{
        if(rateType==='guestrateoff')
        {
            await this.validateGoodNewsBanner();
        }
    else if(rateType==='guestrateon')
    {
await this.validateGoodNewsBanner();
await this.validateLoginToBookCTA();
await this.validatePublishedRateLabel();
    }
    else if(rateType==='custom')
    {
await this.validateGoodNewsBanner();
await this.validateRequestRateLabel();
    }}
    catch(error )
    {
        console.log(error)
console.log("guest rate type is not passed in data file")
    }
    }

    

}

module.exports=GuestUserTabsLoad;