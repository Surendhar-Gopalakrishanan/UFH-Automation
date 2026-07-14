const https = require('https');
const url = require('url');

const token = process.env.BEARER_TOKEN;
const payload = {
  originDestination: {
    originServiceCenter: { code: "CID", name: "CEDAR RAPIDS" },
    destinationServiceCenter: { code: "MAA", name: "CHENNAI" },
    originLocation: { countryCode: "US", city: "ALTA VISTA" },
    destinationLocation: { countryCode: "IN", city: "CHENNAI" },
    isPickupRequired: false,
    isDeliverToConsignee: true,
  },
  cargoDetails: {
    cargoCommodityDetail: { 
      Description: "Art Books",
      isCommodityRequireSpecialHandling: false,
      isStackable: "Yes",
      isForkliftable: "No",
      isTiltable: "No",
    },
    shipmentPieces: [],
  },
  shipmentTotals: {
    isShipmentTotalsSelected: true,
    totalWeight: "1000",
    totalVolume: "3.98",
    totalQuantity: "664",
    packageType: "Pallets",
    shipmentWeightUnitOfMeasureTypeCode: "KG",
    shipmentDimensionalUnitOfMeasureTypeCode: "CM",
  },
  incoTerms: {
    paymentTermTypeCode: "CIP",
    incoTermType: "Prepaid",
  },
  quoteData: {
    preferredCurrencyCode: "USD",
    uId: null,
  },
  nonConformalReasons: [],
  isAllMode: false,
  serviceTypes: [],
};

const SUMMARY_URL = 'https://scsappsqa.ups.com/api/quote/summary';
const postData = JSON.stringify(payload);

console.log('Sending request...');
console.log('Payload:', JSON.stringify(payload, null, 2).substring(0, 1000));
const parsedUrl = url.parse(SUMMARY_URL);

const options = {
  hostname: parsedUrl.hostname,
  port: 443,
  path: parsedUrl.path,
  method: 'POST',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData),
    'Authorization': `Bearer ${token}`,
  },
  timeout: 5000,
  rejectUnauthorized: false,
};

const req = https.request(options, (res) => {
  console.log(`Response Status: ${res.statusCode}`);
  let data = '';
  res.on('data', chunk => {
    console.log(`Got chunk: ${chunk.length} bytes`);
    data += chunk;
  });
  res.on('end', () => {
    console.log('Response ended');
    console.log(`Body: ${data.substring(0, 500)}`);
    process.exit(0);
  });
});

req.on('error', (error) => {
  console.error('Request error:', error.message);
  process.exit(1);
});

req.on('timeout', () => {
  console.error('Request timeout');
  req.destroy();
  process.exit(1);
});

console.log('Writing payload...');
req.write(postData);
console.log('Ending request...');
req.end();

setTimeout(() => {
  console.error('Overall timeout - exiting');
  process.exit(1);
}, 8000);
