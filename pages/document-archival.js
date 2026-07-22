const readWriteFile=require("../utilities/configs/read-write-json")
const { test, expect } = require('@playwright/test');

class DocumentArchival
{
    constructor(page, testdata)
    {
        this.page=page
        this.testdata=testdata
       
        this.myProfile='#profileDropdown-lg';
        this.myProfilePage='//ul[@role="menu"]/li[1]/div/a';
        this.documentArchival="//*[@automationdata_id='documentarchivalgoid']"
        this.searchShipmentNumber=".searchbox-document-archival"
        this.shipmentDetails=".shipment-details-document-archival"
        this.documentArchivalTab="(//ul[@role='tablist']/li/a)[1]"
         this.blankShippingDocumentsTab="(//ul[@role='tablist']/li/a)[2]"
         this.invalidShipmentMsg=".upsgff-invalid-shipment-search"
    
    
    }

    async navigateToDocumentArchivalPage()
    {

        const jsonHandler= new readWriteFile()
    
        const fileName = `${this.testdata.case}_${this.testdata.movementType}`;
        const data2 = await jsonHandler.readJSONFile(fileName)
        console.log("gegetetet : "+data2.shipmentNumber)

        await this.page.locator(this.myProfile).click()
        await this.page.locator(this.myProfilePage).click()
        await this.page.locator(this.documentArchival).click()
        await this.page.locator(this.searchShipmentNumber).fill('7110181507')
        await this.page.getByRole('button', { name: 'Search' }).first().click()
       


    }


    async validateTabsInArchivalPage()
    {

        await expect(this.page.locator(this.documentArchivalTab)).toBeVisible();
        await expect(this.page.locator(this.blankShippingDocumentsTab)).toBeVisible();
    }


    async validateShipmentRecordInArchival()
    {

        if((this.testdata.account == 'shipper' && this.testdata.incoterm == 'prepaid') || (this.testdata.account == 'consignee' && this.testdata.incoterm == 'collect'))
            await expect(this.page.locator(this.shipmentDetails)).toBeVisible();
        
        else
        await expect(this.page.locator(this.invalidShipmentMsg)).toBeVisible();
         //console.log("shipment should nto be displayed")
    }
    


    
    

}

module.exports=DocumentArchival;