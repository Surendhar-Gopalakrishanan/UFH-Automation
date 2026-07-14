class Broker
{
    constructor(page, testdata)
    {
        this.page=page
        this.testdata=testdata
        this.firstTimeBroker="//*[@automationdata_id='borker0id']/div/div[2]"
        this.brokerCompany="#brokerCompany"
         this.brokerEmail="#brokerEmail"
         this.brokerCountryCode="#brokerzipCode2"
         //this.brokerPhone="#brokerPhone"
         this.brokerPhone="#phoneNumber"
         
        
       
    }

    async firstTimeBrokerDetails()
    {
        
        if(await this.testdata.firstTimeBroker == 'yes')
           await this.page.locator(this.firstTimeBroker).click();
        if(await this.testdata.firstTimeBroker == 'no')
           await this.page.locator(this.firstTimeBroker+"[2]")
        if(await this.testdata.firstTimeBroker == 'idk')
          await this.page.locator(this.firstTimeBroker+"[3]")


    }

    async brokerDetails()
    {
        
       await this.page.locator(this.brokerCompany).fill(this.testdata.brokerCompany)
       await this.page.locator(this.brokerEmail).fill(this.testdata.brokerEmail)
      //  await this.page.locator(this.brokerCountryCode).fill(this.testdata.brokerCountryCode)
       await this.page.waitForTimeout(5000);
      //  await this.page.getByLabel(this.testdata.brokerCountryCode).click();
       await this.page.locator(this.brokerPhone).nth(1).fill(this.testdata.brokerPhone)
       


    }

   

}

module.exports=Broker;