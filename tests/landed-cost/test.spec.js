const {test, expect, request} = require('@playwright/test');
const data= require('./data.json');
test.only('first test', async()=>{
    const url='https://scsappsdev2.ups.com/utility/v1/Auth/ulinc/token/';
    const zonosurl='https://scsapi-gw.ams1907.com/gateway/sysZonos/1.0/landedCost';

    const apicontext= await request.newContext({ignoreHTTPSErrors: true});
    //await page.goto('https://scsappsuat.ups.com');
const response = await apicontext.get(url, {
    params: {
      integrationSystemName: 'Ulinc'
      
    },
    headers: {
      'X-Api-Key': '07e7917d-3a94-4a38-afc7-683258424d3f'
      
    }
  });
  const responseVal=await response.json();
  const token=responseVal.responseData.token;
  //const token='eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6IlBjWDk4R1g0MjBUMVg2c0JEa3poUW1xZ3dNVSIsImtpZCI6IlBjWDk4R1g0MjBUMVg2c0JEa3poUW1xZ3dNVSJ9.eyJhdWQiOiJodHRwczovL3Vwc0IyQy5vbm1pY3Jvc29mdC5jb20vZTg3YjljNzctNWYyYy00OGNiLWIxMWMtZmE5MTBkMjI2YTQ1IiwiaXNzIjoiaHR0cHM6Ly9zdHMud2luZG93cy5uZXQvZjkwMzJmMWYtMmJmNi00NmJjLWE0MGQtNThkNmRlMGRkMjlhLyIsImlhdCI6MTc2Nzg1NDA2OSwibmJmIjoxNzY3ODU0MDY5LCJleHAiOjE3Njc4NTc5NjksImFpbyI6ImsySmdZTmpqeDVpd3hMK0lXK3o5cHJudUtpL1hBUUE9IiwiYXBwaWQiOiI3MzRkYmNmYy0xNDRiLTQ0ZGUtYWY1Mi1mYTQyNWQzNDE5ZGEiLCJhcHBpZGFjciI6IjIiLCJpZHAiOiJodHRwczovL3N0cy53aW5kb3dzLm5ldC9mOTAzMmYxZi0yYmY2LTQ2YmMtYTQwZC01OGQ2ZGUwZGQyOWEvIiwib2lkIjoiNTBjNWY2MDMtNTYzYi00MmY0LThkYzgtNjcwNzlkZDJiN2MwIiwicmgiOiIxLkFSWUFIeThELWZZcnZFYWtEVmpXM2czU212eThUWE5MRk41RXIxTDZRbDAwR2RvV0FBQVdBQS4iLCJzdWIiOiI1MGM1ZjYwMy01NjNiLTQyZjQtOGRjOC02NzA3OWRkMmI3YzAiLCJ0aWQiOiJmOTAzMmYxZi0yYmY2LTQ2YmMtYTQwZC01OGQ2ZGUwZGQyOWEiLCJ1dGkiOiJXbGlreEVURWtFQ2J5b2NYQ3FzUkFBIiwidmVyIjoiMS4wIiwieG1zX2Z0ZCI6IjhXNkFVWm5rSE4yU1VMdlVFQzVSU01wbzVZUGlxMS15RTgtODVzbDV3bjhCZFhOdWIzSjBhQzFrYzIxeiJ9.PC-fPoSvMeOO1hayVI-DmY5fogIl65qqu2X7W9Q89-K7KEnZrxNprOXrMplzHEAmmwDPywRKeuJG_bCdFycX25iknSQLgm64_NSl4RXD5Bkzbl7ikl-GHAbdvDfJulpZuw4ogYA_wjPsgxPvJVucwJh7-nhZMeU8EAbOdwEIy3yS3NzRokyDQRxmAAnmH3nvIdkHYGGdgDiGqXFmnIMOMGgI5ACd7LIbus9dnMAu2RMeFd5dvXfEeMaxjmMedyZiAMzfpBQIvV1xAUgcp6kPeiDBW2cI8hI3_qXnOsCVxrSK9W7kNS8z1UiKsRRf_PSScKJi0ll3HR_b1GEktn3-bQ'
  console.log(` token value is ${token}`);
console.log((await response.json()));
  expect(response.ok()).toBeTruthy();

  const landedCostContext= await request.newContext({ignoreHTTPSErrors: true});
  const landedCostResponse= await landedCostContext.post(zonosurl,{
    headers:{
      'Authorization': `Bearer ${token}`
    },
    data: data});
//console.log( await landedCostResponse.json() );
const landedcostval=await landedCostResponse.json();
 console.log('Items:'+JSON.stringify(landedcostval.data.landedCostCalculateWorkflow[0].amountSubtotals))

});

// Export the function so it can be used in the runner
//module.exports = runTests; 



// Export the function so it can be used in the runner
//module.exports = runTests;