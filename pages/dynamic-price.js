import { test, expect } from '@playwright/test';
const fs = require('fs');
const path = require('path');
const sql = require('mssql');
const readWriteFile = require("../utilities/configs/readwritejson")
const details = require("./quote-details")
import QuotePage from '../pages/quote-form';
import RateCard from '../pages/rate-cards';
const dbquery = require('../utilities/database/queries');
//const testDataQuote = JSON.parse(JSON.stringify(require('../../utilities/testdata/DynamicRates.json')));
const quoteData = JSON.parse(JSON.stringify(require('../utilities/testdata/dynamic-rates.json')));

//import { readwritejson } from '../utilities/configs/readwritejson.js';

class DynamicPrice {


  constructor(page) {

    this.page = page
    //this.testdata = testdata

    this.requestBooking = "//*[contains(text(),'Request Booking')]" 
     this.quoteId="//*[contains(text(),'Quote ID')]"   
     this.commodity="#comDesc"
        this.cargovalue="//*[@automationdata_id='cargotextid']"
        this.quantity="//*[@automationdata_id='palletsid']"
        this.weight="//*[@automationdata_id='weightid']"
        this.length="//*[@automationdata_id='lengthid']"
        this.width="//*[@automationdata_id='widthid']"
        this.height="//*[@automationdata_id='heightid']"   
    
}

async setupDb()
{
   
}

async saveDynamicRatesLaneDataToJSON()
{

    
    try { 
   // await sql.connect(config);
   const records = await dbquery.getDynamicRatesLanes()

    console.log("record : ",records)
    const jsonHandler= new readWriteFile()
    const fileName = "dynamicRates";

    // const selected = result.recordset.map(row => ({
    //   orig_country: row.orig_country,
    //   dest_country: row.dest_country,
    //   orig_city: row.orig_city_name,
    //   dest_city: row.dest_city_name,
    // min_weight:row.minWeight
    // }));

    await jsonHandler.writeJSONFile(fileName,records)
   
}
catch (err) {
    console.error('Error:', err);
  }
   await sql.close()
}



async createQuoteWithDyanmicRatesData()
{
  const jsonHandler = new readWriteFile();
  const fileName = "dynamicRates";
  const testdata = await jsonHandler.readJSONFile(fileName);

  for (let i = 0; i < testdata.length; i++) {
    const data = testdata[i];
    const quote = new QuotePage(this.page, data);

    console.log(`Running quote creation for record #${i + 1}`);

    await quote.selectQuote();
    await quote.toggleGuidedToNonGuided();
    await quote.selectMode("air");
    await quote.selectIncoterm();
    await quote.selectOriginCity(data.orig_country_name, data.orig_city_name);
    await quote.selectDestCity(data.dest_country_name, data.dest_city_name);
    await this.page.waitForTimeout(5000);

    await this.page.fill(this.commodity, quoteData.commodityDesc);
    await this.page.waitForTimeout(5000);
    await this.page.getByLabel(quoteData.commodityDesc).first().click();
    await this.page.fill(this.cargovalue, quoteData.cargoValue);
    await this.page.fill(this.quantity, quoteData.quantity);
    await this.page.fill(this.weight, data.MaxWeight.toString());
    await this.page.fill(this.length, quoteData.length);
    await this.page.fill(this.width, quoteData.width);
    await this.page.fill(this.height, quoteData.height);

    await quote.selectGeneralCargoandSubmit();
    await this.page.waitForTimeout(20000);
    await this.returnDynamicRatesLane(data);
  }
}

async returnDynamicRatesLane(data)
{

    try{
     // await sql.connect(config2);
     const rateCard = new RateCard(this.page, quoteData);
     const quoteId=await this.page.locator(this.quoteId).first().innerText();
     const number = quoteId.match(/\d+/)[0];
     console.log("quteeeeee :",number)

     const records = await dbquery.validateDynamicRateFlag(number)

    // const result = await sql.query`SELECT 
    // * from dbo.Quote where confirmationId=${number}`;

    // Get rows
    // const records = result.recordset;
 console.log("record2 : ",records)
     console.log("quteeeeee 1:",records.IsDynamicRate)
   if(records?.[0]?.IsDynamicRate === true)
   {

     console.log("HEREEE", data)
    const jsonHandler= new readWriteFile()
    
        const fileName = "dynamic-rates-lanes";

         const dataToSave = 
          {
            origCountry: data.orig_country_name,
            origCity: data.orig_city_name,
            destCountry : data.dest_country_name,
            destCity :data.dest_city_name,
            weight : data.MaxWeight
          }
           await jsonHandler.writeJSONFile(fileName,dataToSave)
           await this.page.pause()
       
   }
  }
   catch (err) {
    console.error('Error:', err);
  }
  await sql.close()
}


async completeBookingWithDyanmicRatesLans()
{

  //await this.page.pause();
  const jsonHandler = new readWriteFile();
  const fileName = "dynamicRatesLanes";
  const testdata = await jsonHandler.readJSONFile(fileName);

  for (let i = 0; i < testdata.length; i++) {
    const data = testdata[i];
    const quote = new QuotePage(this.page, data);

    console.log(`Running quote creation for record #${i + 1}`);

    await quote.selectQuote();
    await quote.toggleGuidedToNonGuided();
    await quote.selectMode("air");
    await quote.selectIncoterm();
    await quote.selectOriginCity(data.orig_country_name, data.orig_city_name);
    await quote.selectDestCity(data.dest_country_name, data.dest_city_name);
    await this.page.waitForTimeout(5000);

    await this.page.fill(this.commodity, quoteData.commodityDesc);
    await this.page.waitForTimeout(5000);
    await this.page.getByLabel(quoteData.commodityDesc).first().click();
    await this.page.fill(this.cargovalue, quoteData.cargoValue);
    await this.page.fill(this.quantity, quoteData.quantity);
    await this.page.fill(this.weight, data.MaxWeight.toString());
    await this.page.fill(this.length, quoteData.length);
    await this.page.fill(this.width, quoteData.width);
    await this.page.fill(this.height, quoteData.height);

    await quote.selectGeneralCargoandSubmit();
    await this.page.waitForTimeout(20000);
    
  }
}
}

module.exports = DynamicPrice;