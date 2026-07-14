/**
 * Quick runner for cargo-shipment-summary-api.js
 * Usage:
 *   node run-summary-api.js
 *
 * Required env vars (set before running):
 *   BEARER_TOKEN, ENV_TYPE, SCS_API_KEY, X_XSRF_TOKEN, X_SCS_SESSION_ID, COOKIE
 *   SUMMARY_PAYLOAD_PATH (optional - overrides default payload file)
 */
const api = require('./utilities/api/cargo-shipment-summary-api.spec.js');

api.runCargoDetailsAndShipmentTotalSummaryApi({ token: process.env.BEARER_TOKEN })
  .then(result => {
    console.log('\n=== FINAL RESULT ===');
    console.log(JSON.stringify(result, null, 2));
    process.exit(result.overall ? 0 : 1);
  })
  .catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
  });
