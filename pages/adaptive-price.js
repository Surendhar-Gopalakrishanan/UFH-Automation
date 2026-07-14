import { test, expect } from '@playwright/test';
const fs = require('fs');
const path = require('path');
const sql = require('mssql');
const readWriteFile = require("../utilities/configs/readwritejson")
const details = require("./quote-details")
import QuotePage from './quote-form';
import RateCard from './rate-cards';
import QuoteDetails from './quote-details';
const dbquery = require('../utilities/database/queries');

const testDataQuote = JSON.parse(JSON.stringify(require('../utilities/testdata/adaptive-rates.json')));
const adaptivePriceConfigDate = JSON.parse(JSON.stringify(require('../utilities/results/quotedetails_adaptiveRatesConfig.json')))
//const quoteData = JSON.parse(JSON.stringify(require('../utilities/testdata/Dynamic-Rates-Quote-Form.json')));

//import { readwritejson } from '../utilities/configs/readwritejson.js';

class AdaptivePrice {


  constructor(page) {

    this.page = page
    //this.testdata = testdata

    this.requestBooking = "//*[contains(text(),'Request Booking')]" 
     this.quoteId="//span[contains(@class,'quote-id')]"   
     this.commodity="#comDesc"
        this.cargovalue="//*[@automationdata_id='cargotextid']"
        this.quantity="//*[@automationdata_id='palletsid']"
        this.weight="//*[@automationdata_id='weightid']"
        this.length="//*[@automationdata_id='lengthid']"
        this.width="//*[@automationdata_id='widthid']"
        this.height="//*[@automationdata_id='heightid']"   
    
}


async saveAdaptivePriceConfgToJSON()
{

   try { 
   // await sql.connect(config);
   const records = await dbquery.fetchAdaptiveRatesConfig(testDataQuote.origRegion,testDataQuote.destRegion,testDataQuote.weightPerPiece)

    console.log("record : ",records)
    const jsonHandler= new readWriteFile()
    const fileName = "adaptiveRatesConfig";

    const dataToWrite = (records && records.length > 0)
  ? records
  : [{ MaxAttempts: 3, TotalPctReduction: 15 }];

await jsonHandler.writeJSONFile(fileName, dataToWrite);

    //await jsonHandler.writeJSONFile(fileName,records)
   
}
catch (err) {
    console.error('Error:', err);
  }
   await sql.close()
}

async validateAFCharge()
{

  try { 

    const jsonHandler= new readWriteFile()
    
  const fileName = `${testDataQuote.case}_${testDataQuote.movementType}`;
  const data = await jsonHandler.readJSONFile(fileName);
   console.log("record1 : ",data.chargeLineItemName)
   const numericValue = parseFloat(data.chargeLineItemName.replace(/[^\d.]/g, '').replace(/(?<=\d)\.(?=\d{3})/, '').replace(/,/g, ''));

    console.log(numericValue); 
   // await sql.connect(config);
    //const rateCard = new RateCard(this.page, testDataQuote);
        const quoteId=await this.page.locator(this.quoteId).first().innerText();
        const number = quoteId.match(/\d+/)[0];
        console.log("quteeeeee :",number)
   const records = await dbquery.sessionsForAdaptivePrice(number)
console.log("record : ",records)
    console.log("record : ",records.AvgAFCharge)

 for (const { AvgAFCharge, AdaptiveAFCharge, ReductionPCT } of records.recordset) {
  const expected = AvgAFCharge * (ReductionPCT / 100);
  expect(AdaptiveAFCharge).toBeCloseTo(expected, 2);
}


   
    
   
}
catch (err) {
    console.error('Error:', err);
  }
   await sql.close()
 

}


async validateAFChargePerAttempt()
{

  console.log("Loaded config data:", adaptivePriceConfigDate);
  const fileName = `${testDataQuote.case}_${testDataQuote.movementType}`;
  const configObj = adaptivePriceConfigDate[0];
  const jsonHandler= new readWriteFile()
  const data = await jsonHandler.readJSONFile(fileName);
        console.log("data1 : "+data)
        console.log("shipment : "+data.quoteId)
        const number = data.quoteId.match(/\d+/)[0];
        console.log("quteeeeee :",number)
        const match = data.chargeLineItemName.match(/[\d,]+\.\d{2}/);
  const AFChargeValue = match ? parseFloat(match[0].replace(/,/g, '')) : 0;
        
         console.log("quteeeeee :",AFChargeValue)


  const result = await dbquery.sessionsForAdaptivePrice(number); 
  console.log("DB RESULT:", JSON.stringify(result, null, 2));
  const rows = result;

  console.log("rowss :"+rows[0].Currency)
let currencyConversionValue =1;
 

  console.log("rowss :"+rows.Currency)

  const { TotalPctReduction, MaxAttempts } = configObj;
  const perAttemptPct = parseFloat((TotalPctReduction / MaxAttempts).toFixed(2));
   console.log("TotalPctReduction :"+TotalPctReduction)

    console.log("MaxAttempts :"+MaxAttempts)
   console.log("perAttemptPct :"+perAttemptPct)


  // Find latest attempt number
  const allAttempts = rows.map(row => row.AdaptiveAttemptNo);
  const currentAttempt = Math.max(...allAttempts); 

   console.log("all attempts :"+allAttempts)

  console.log("currentAttempt :"+currentAttempt)

  // 5. Filter rows for current attempt
  const currentRows = rows.filter(row => row.AdaptiveAttemptNo === currentAttempt);

  console.log(`Validating attempt_no = ${currentAttempt} with ${currentRows.length} rows`);

  for (const [index, row] of currentRows.entries()) {
    const { TotalAFCharge, AdaptiveAFCharge, ReductionPCT } = row;

    const expectedPct = perAttemptPct * currentAttempt;

    console.log("expectedPct :"+expectedPct)
    console.log("ReductionPCT :"+ReductionPCT)
   
    expect(ReductionPCT).toBeCloseTo(expectedPct, 2);

    console.log("AvgAFCharge :"+TotalAFCharge)
    // Validate price calculation
    let expectedBPrice = TotalAFCharge - (parseFloat((TotalAFCharge * (expectedPct / 100).toFixed(2))));
    expect(Math.abs(AdaptiveAFCharge - expectedBPrice)).toBeLessThanOrEqual(0.01);

     console.log("expectedBPriceccccc :"+expectedBPrice)

     let conversionResult
     if(!(rows[index].Currency=='USD'))
  {
   conversionResult = await dbquery.currencyExchange(rows[index].Currency); 
  }

  currencyConversionValue = parseFloat(conversionResult[0].ToUsdConversion); 
    
  console.log("expectedBPrice1 :"+conversionResult.ToUsdConversion)
    console.log("expectedBPrice2 :"+expectedBPrice)
    console.log("expectedBPrice3 :"+currencyConversionValue)
    expectedBPrice=expectedBPrice*currencyConversionValue;

     console.log("expectedBPrice4 :"+AFChargeValue)
      console.log("expectedBPrice5 :"+expectedBPrice)

    expect(Math.abs(AFChargeValue - expectedBPrice)).toBeLessThanOrEqual(0.2);
   
    console.log(
      `Row ${index}: afcharge=${TotalAFCharge}, pct=${ReductionPCT}, bprice=${AdaptiveAFCharge}, expectedBPrice=${expectedBPrice}`
    );
  }
}

}


// {
//     "username": "ufhautomation1",
//     "password": "Hellouser@123",
//     "userType":"Lasso",
//     "env":"UAT"
//   }


module.exports = AdaptivePrice;