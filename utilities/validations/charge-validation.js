const fs = require('fs');
class ValidateCharge
{
    constructor(page)
    {
       // this.testData=testData
        this.page=page
    }
    async getPerUnitChargeDetailsData()
    {
      await this.page.locator("//*[contains(text(),'Details ')]").nth(0).click()
      await this.page.locator("//*[contains(text(),'Per Unit Charges')]").click()
      const table= await this.page.$('//*[@class="charges_perUnit"]')
      const rows= await table.$$('tr')
      const tableData=[]
      for(let i=1;i<rows.length;i++){
        const cells= await rows[i].$$('td')
        const rowData={
          column1: await cells[0]?.textContent() || '',
          column2: await cells[1]?.textContent() || '',
          column3: await cells[2]?.textContent() || '',
          column4: await cells[3]?.textContent() || '',
        };
        tableData.push(rowData)
        
    
        }
        
        fs.writeFileSync('C:/Users/MLN3GLG/gff-ufh-qa/utilities/results/pricetableData.json',JSON.stringify(tableData,null,2),'utf-8');
        
      }
    async getFinalChargeAmount()
    {
      await this.page.locator("//*[contains(text(),'Total Charges')]").click()
      const divs= await this.page.$$('//*[@class="breakup-container"]/div')
      console.log("divs length is "+divs.length)
      const tableData1=[]
      for (let i = 0; i < divs.length; i++) { 
        const chargeName= await divs[i].$('dt')
        const chargeAmount= await divs[i].$('dd')
       
        
          const dtText= (await chargeName.textContent())?.trim();
          const ddText= (await chargeAmount.textContent())?.trim();
          
        
        tableData1.push({dt:dtText, dd: ddText});
        
    
        
      }    
        fs.writeFileSync('C:/Users/MLN3GLG/gff-ufh-qa/utilities/results/finalPricetableData.json',JSON.stringify(tableData1,null,2),'utf-8');
        
     
    
    
    }
    async validateAmountCalculation()
    {
      const totalVolume= await this.page.locator('//*[@class="cargo-details-headers"]//p[@class="value"]').nth(0).textContent()
      const totalWeight= await this.page.locator('//*[@class="cargo-details-headers"]//p[@class="value"]').nth(0).textContent()
    const jsonData= JSON.parse(fs.readFileSync('C:/Users/MLN3GLG/gff-ufh-qa/utilities/results/pricetableData.json','utf-8'));
    const chargeAmountFinal= JSON.parse(fs.readFileSync('C:/Users/MLN3GLG/gff-ufh-qa/utilities/results/finalPricetableData.json','utf-8'));

    for(const record of jsonData)
    {
      //const { charges, rateBasis, perUnitCharge, minAmount } =record;
      console.log(record.column2)
      if( record.column2 ==" SHPMT ")
      {
        for(const record2 of chargeAmountFinal )
        { if( record2.column1 == record.column1)
        {if(record2.column2 == record.column3){
          console.log(`charges on ${record.column1} should be same as ${record.column2} coz rate basis is per shpmt`)
        }}
        console.log(`charges on ${record.column1} should be same as ${record.column2} coz rate basis is per shpmt`)
      }
    }
    }
}}
module.exports = ValidateCharge;