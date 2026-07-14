class ResiLift
{
    constructor(page, testdata)
    {
        this.page=page
        this.testdata=testdata
       
        this.pickupResidentialYes="//*[@automationdata_id='pickupresedentialyesid']"
        this.pickupResidentialNo="//*[@automationdata_id='pickupresedentialnoid']"
        this.pickupResidentialIdk="//*[@automationdata_id='pickupresedentialidontknowid']"

        this.deliveryResidentialYes="//*[@automationdata_id='deliveryresedentialyesid']"
        this.deliveryResidentialNo="//*[@automationdata_id='deliveryresedentialnoid']"
        this.deliveryResidentialIdk="//*[@automationdata_id='deliveryresedentialidontknowid']"
       
        this.loadingDockYes="//*[@inputid='yesDock1']"
        this.loadingDockNo="//*[@inputid='noDock1']"
        this.loadingDockIdk="//*[@inputid='iDontKnowDock1']"
       
    }

    async selectPickupResidential()
    {
       await this.page.waitForTimeout(3000);

       
               
        if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA')
            {
                //Scroll to the specific element
                await this.page.locator("//*[@automationdata_id=\'pickupresedential"+this.testdata.bookingStep1.resiAddress+"id\']").scrollIntoViewIfNeeded();
                
                // select the radio button of residential
                await this.page.locator("//*[@automationdata_id=\'pickupresedential"+this.testdata.bookingStep1.resiAddress+"id\']").first().click()

            }

            
  
    }

    async selectPickupLoadingdock()
    {
      
            if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA')
            {
               
                await this.page.locator("//*[@inputid=\'"+this.testdata.bookingStep1.loadingDock+"Dock1']").first().click()
                
            }
        
  
    }

    async selectDeliveryResidential()
    {
        //await this.page.waitForTimeout(3000);
               
         if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD')
            {
                //Scroll to the specific element
                await this.page.locator("//*[@automationdata_id=\'deliveryresedential"+this.testdata.bookingStep1.resiAddress+"id\']").scrollIntoViewIfNeeded();
                
                await this.page.locator("//*[@automationdata_id=\'deliveryresedential"+this.testdata.bookingStep2.resiAddress+"id\']").click();
              
                
            }
  
    }

    async selectDeliveryLoadingdock()
    {
       
            if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD')
            {
               
                await this.page.locator("//*[@inputid=\'"+this.testdata.bookingStep2.loadingDock+"Dock1']").click()
                
            }
        
  
    }

    async selectDeliveryLoadingdockTemplate()
    {
       
            if(this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD')
            {
               
                await this.page.locator("(//*[@inputid=\'"+this.testdata.bookingStep2.loadingDock+"Dock1'])[2]").click()
                
            }
        
  
    }


    
    

}

module.exports=ResiLift;