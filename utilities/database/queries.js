const db = require('./db');


async function getAllUsers() {
  const query = 'SELECT * FROM Users';
  return await db.query(query);
}

async function getDynamicRatesLanes() {

  const query = `SELECT 
    DISTINCT
    dr.*,
    minWeight,
    orig_c.name AS orig_city_name,
    dest_c.name AS dest_city_name,
    orig_co.name AS orig_country_name,
    dest_co.name AS dest_country_name
    FROM 
        air.dynamicrates dr
    JOIN 
        air.servicecenters orig_c ON dr.origcity = orig_c.code
    JOIN 
        air.servicecenters dest_c ON dr.destcity = dest_c.code
    JOIN 
        master.ufhcountries orig_co ON dr.origcountry = orig_co.code
    JOIN 
        master.ufhcountries dest_co ON dr.destcountry = dest_co.code

		where dr.origcountry='CN' and dr.destcountry='IN'
	;`;
 return await db.queryDb1(query);
}

async function validateDynamicRateFlag(number) {
  
  const query = `SELECT 
    * from dbo.Quote where confirmationId=${number}`;
  return await db.queryDb2(query);
}

async function fetchAdaptiveRatesConfig(origRegion,destRegion, weight)
{

   const query = `SELECT *
  FROM AIR.DynamicPriceConfig where OrigRegion='${origRegion}' and DestRegion='${destRegion}' and MinWeight <='${weight}' and MaxWeight >='${weight}'`;
  return await db.queryDb1(query);
}

async function sessionsForAdaptivePrice(number)
{

  console.log("numberrr : " + number)
  const query=`select * from 
air.QuoteBaseFreightCharges where  adaptivesessionid=(select AdaptiveSessionId from air.QuoteBaseFreightCharges where  
quoteid=(SELECT top 1 id FROM [dbo].[Quote] where confirmationId=${number} order by id desc))`;

  return await db.queryDb2(query);

}

async function currencyExchange(currency)
{

  console.log("numberrr : " + currency)
  const query=`SELECT ToUsdConversion
  FROM OCEAN.DailyCurrencyExchange where Currency ='${currency}'`;

  return await db.queryDb1(query);

}

// Example: Insert a user with parameters
async function insertUser(name, email) {
  const query = `INSERT INTO Users (Name, Email) OUTPUT INSERTED.* VALUES (@name, @email)`;
  return await db.query(query, [
    { name: 'name', type: db.sql.VarChar, value: name },
    { name: 'email', type: db.sql.VarChar, value: email },
  ]);
}

module.exports = 
{getDynamicRatesLanes,
  validateDynamicRateFlag,
  fetchAdaptiveRatesConfig,
sessionsForAdaptivePrice,
currencyExchange,
};
