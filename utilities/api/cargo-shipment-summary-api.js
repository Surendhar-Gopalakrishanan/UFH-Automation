/**
 * Cargo details and shipment total - summary API
 *
 * Endpoint:
 *   QA  - https://scsappsqa.ups.com/api/quote/summary
 *   UAT - https://scsappsuat.ups.com/api/quote/summary
 */

const https = require('https');
const url = require('url');
const path = require('path');

const ENV = (process.env.ENV_TYPE || 'QA').toUpperCase();

const ENDPOINTS = {
  QA: 'https://scsappsqa.ups.com/api/quote/summary',
  UAT: 'https://scsappsuat.ups.com/api/quote/summary',
};

const SUMMARY_URL = ENDPOINTS[ENV] || ENDPOINTS.QA;

const PAYLOAD_PATH = process.env.SUMMARY_PAYLOAD_PATH
  || path.join(__dirname, '../testdata/cargo-shipment-summary-payload.json');

const RAW_PAYLOADS = JSON.parse(JSON.stringify(require(PAYLOAD_PATH)));
const ALL_PAYLOADS = Array.isArray(RAW_PAYLOADS) ? RAW_PAYLOADS : [RAW_PAYLOADS];
const SAMPLE_PAYLOAD = ALL_PAYLOADS[0];

console.log(`[API] Payload file loaded from: ${PAYLOAD_PATH}`);
console.log(`[API] Total payload variants: ${ALL_PAYLOADS.length}`);

function getSummaryUrl() {
  return SUMMARY_URL;
}

function getAuthToken(token) {
  const resolved = token || process.env.BEARER_TOKEN;
  if (!resolved) {
    throw new Error('Bearer token is required. Pass token or set BEARER_TOKEN.');
  }
  return resolved.trim();
}

function toAuthorizationHeader(token) {
  const auth = getAuthToken(token);
  return /^Bearer\s+/i.test(auth) ? auth : `Bearer ${auth}`;
}

function buildHeaders(token) {
  const headers = {
    Accept: 'application/json, text/plain, */*',
    'Accept-Language': 'en-US,en;q=0.9',
    'Content-Type': 'application/json',
    Authorization: toAuthorizationHeader(token),
    isloggedin: 'true',
    Origin: `https://scsapps${ENV.toLowerCase()}.ups.com`,
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36 Edg/150.0.0.0',
    'sec-ch-ua': '"Not;A=Brand";v="8", "Chromium";v="150", "Microsoft Edge";v="150"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"Windows"',
    'sec-fetch-dest': 'empty',
    'sec-fetch-mode': 'cors',
    'sec-fetch-site': 'same-origin',
    priority: 'u=1, i',
  };

  if (process.env.SCS_API_KEY) headers['scs-api-key'] = process.env.SCS_API_KEY;
  if (process.env.X_XSRF_TOKEN) headers['x-xsrf-token'] = process.env.X_XSRF_TOKEN;
  if (process.env.X_SCS_SESSION_ID) headers['x-scs-session-id'] = process.env.X_SCS_SESSION_ID;
  if (process.env.TRACEPARENT) headers.traceparent = process.env.TRACEPARENT;
  if (process.env.COOKIE) headers.Cookie = process.env.COOKIE;

  return headers;
}

function deepMerge(target, source) {
  const output = Object.assign({}, target);
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach((key) => {
      if (isObject(source[key])) {
        if (!(key in target)) {
          Object.assign(output, { [key]: source[key] });
        } else {
          output[key] = deepMerge(target[key], source[key]);
        }
      } else {
        Object.assign(output, { [key]: source[key] });
      }
    });
  }
  return output;
}

function isObject(item) {
  return item && typeof item === 'object' && !Array.isArray(item);
}

function buildSummaryPayload(overrides = {}) {
  const basePayload = JSON.parse(JSON.stringify(SAMPLE_PAYLOAD));
  delete basePayload._description;
  return deepMerge(basePayload, overrides);
}

async function postQuoteSummary(payload, token) {
  return new Promise((resolve, reject) => {
    const parsedUrl = url.parse(SUMMARY_URL);
    const postData = JSON.stringify(payload);

    const headers = buildHeaders(token);
    headers['Content-Length'] = Buffer.byteLength(postData);

    const options = {
      hostname: parsedUrl.hostname,
      port: 443,
      path: parsedUrl.path,
      method: 'POST',
      headers,
      timeout: 15000,
      rejectUnauthorized: false,
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        let parsed;
        try {
          parsed = data ? JSON.parse(data) : {};
        } catch {
          parsed = data;
        }
        resolve({
          ok: res.statusCode >= 200 && res.statusCode < 300,
          status: res.statusCode,
          statusText: res.statusMessage,
          data: parsed,
        });
      });
    });

    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout after 15 seconds'));
    });

    req.write(postData);
    req.end();
  });
}

function validateSummaryRequest(payload) {
  const errors = [];

  if (!payload?.Pricing) errors.push('Pricing object is required');
  if (!payload?.Pricing?.originDestination) errors.push('Pricing.originDestination is required');
  if (!payload?.Pricing?.cargoDetails) errors.push('Pricing.cargoDetails is required');
  if (!payload?.Pricing?.shipmentTotals) errors.push('Pricing.shipmentTotals is required');

  return {
    valid: errors.length === 0,
    errors,
  };
}

function validateSummaryResponse(result) {
  const errors = [];
  if (result.status !== 200) {
    errors.push(`Expected HTTP 200 but got ${result.status}`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

function parseDensityRatioDisplay(display) {
  if (!display || typeof display !== 'string') return NaN;
  const parts = display.split(':');
  if (parts.length !== 2) return NaN;
  const ratio = Number(parts[1]);
  return Number.isFinite(ratio) ? ratio : NaN;
}

function getShellTypeByRatioDisplay(display) {
  const ratio = parseDensityRatioDisplay(display);
  if (!Number.isFinite(ratio)) return null;

  if (ratio <= 5) return 'LMDE';
  if (ratio < 7) return 'LMNT';
  return 'LMVO';
}

async function runCargoDetailsAndShipmentTotalSummaryApi(options = {}) {
  const { token, payloadIndex = null, payloadOverrides = {} } = options;

  const targets = payloadIndex !== null
    ? [{ index: payloadIndex, payload: ALL_PAYLOADS[payloadIndex] }]
    : ALL_PAYLOADS.map((p, i) => ({ index: i, payload: p }));

  const results = [];

  for (const { index, payload } of targets) {
    const label = payload._description || `Payload ${index + 1}`;
    console.log(`\n[API] -- Running: ${label}`);

    const merged = buildSummaryPayload({ ...payload, ...payloadOverrides });
    const requestValidation = validateSummaryRequest(merged);

    if (!requestValidation.valid) {
      results.push({
        index,
        label,
        success: false,
        stage: 'request-validation',
        errors: requestValidation.errors,
      });
      continue;
    }

    try {
      const response = await postQuoteSummary(merged, token);
      const validation = validateSummaryResponse(response);
      console.log(`[API] Status: ${response.status} | ${validation.valid ? 'PASS' : 'FAIL'}`);

      results.push({
        index,
        label,
        success: validation.valid,
        env: ENV,
        endpoint: SUMMARY_URL,
        status: response.status,
        validation,
        response,
      });
    } catch (error) {
      console.error(`[API] Error: ${error.message}`);
      results.push({
        index,
        label,
        success: false,
        env: ENV,
        endpoint: SUMMARY_URL,
        error: error.message,
      });
    }
  }

  const passed = results.filter(r => r.success).length;
  console.log(`\n[API] -- Summary: ${passed}/${results.length} passed`);

  return {
    overall: passed === results.length,
    passed,
    total: results.length,
    results,
  };
}

if (require.main === module) {
  runCargoDetailsAndShipmentTotalSummaryApi()
    .then((result) => {
      process.exit(result.overall ? 0 : 1);
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

module.exports = {
  ENV,
  ALL_PAYLOADS,
  SAMPLE_PAYLOAD,
  getSummaryUrl,
  buildSummaryPayload,
  postQuoteSummary,
  validateSummaryRequest,
  validateSummaryResponse,
  parseDensityRatioDisplay,
  getShellTypeByRatioDisplay,
  runCargoDetailsAndShipmentTotalSummaryApi,
};
