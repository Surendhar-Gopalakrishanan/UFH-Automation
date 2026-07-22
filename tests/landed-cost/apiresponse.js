class responseFromZonosAPI
{
   async  getResponse(LCJson){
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
  console.log(` token value is ${token}`);
console.log((await response.json()));
  expect(response.ok()).toBeTruthy();
  

  const landedCostContext= await request.newContext({ignoreHTTPSErrors: true});
  const landedCostResponse= await landedCostContext.post(zonosurl,{
    headers:{
      'Authorization': `Bearer ${token}`
    },
    data: LCJson});
//console.log( await landedCostResponse.json() );
const landedcostval=await landedCostResponse.json();
 console.log('Items:'+JSON.stringify(landedcostval.data.landedCostCalculateWorkflow[0].amountSubtotals))
}
}
module.exports={responseFromZonosAPI};