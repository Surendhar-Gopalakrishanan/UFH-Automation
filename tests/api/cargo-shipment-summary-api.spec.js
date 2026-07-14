/**
 * Cargo Shipment Summary API - Density ratio and shell type validation
 */

const { test, expect } = require('@playwright/test');
const path = require('path');

process.env.SUMMARY_PAYLOAD_PATH = path.resolve(
  __dirname,
  '../../utilities/testdata/cargo-shipment-summary-payload.json'
);

const {
  runCargoDetailsAndShipmentTotalSummaryApi,
  validateSummaryRequest,
  buildSummaryPayload,
  ALL_PAYLOADS,
  getSummaryUrl,
  parseDensityRatioDisplay,
  getShellTypeByRatioDisplay,
} = require('../../utilities/api/cargo-shipment-summary-api');

function printDensityInfo(label, densityInfo) {
  console.log(`[DENSITY] ${label} => densityRatioDisplay: "${densityInfo?.densityRatioDisplay}", shellType: "${densityInfo?.shellType}"`);
}

function assertStatus200(response, scenarioDescription) {
  expect(
    response?.status,
    `[FAIL] ${scenarioDescription} - API call failed. Expected HTTP 200, Actual: ${response?.status ?? 'undefined'}. Error: ${response?.error ?? 'N/A'}`,
  ).toBe(200);
}

function normalizeRatioDisplay(display) {
  // Extract ratio number: "1:5" or "1:5.00" -> 5 or 5.00 -> as float
  const match = display?.match(/1:(.+)/);
  if (!match) return display;
  return parseFloat(match[1]);
}

function assertDensityResult(scenarioDescription, densityInfo, expected) {
  const actualDisplay = densityInfo?.densityRatioDisplay;
  const actualShell = densityInfo?.shellType;

  if (expected.expectedDisplay) {
    // Normalize both sides for comparison: "1:5" = "1:5.00"
    const actualNormalized = normalizeRatioDisplay(actualDisplay);
    const expectedNormalized = normalizeRatioDisplay(expected.expectedDisplay);
    expect(
      actualNormalized,
      `[FAIL] ${scenarioDescription} - for densityRatioDisplay Expected:${expected.expectedDisplay}, Actual:${actualDisplay}`,
    ).toBe(expectedNormalized);
  }

  if (typeof expected.expectedRatio === 'number') {
    const actualRatio = parseDensityRatioDisplay(actualDisplay);
    expect(
      actualRatio,
      `[FAIL] ${scenarioDescription} - for density ratio Expected:${expected.expectedRatio}, Actual:${actualRatio}`,
    ).toBeCloseTo(expected.expectedRatio, 1);
  }

  expect(
    actualShell,
    `[FAIL] ${scenarioDescription} - for densityRatioDisplay:${actualDisplay} we are getting shellType as Actual:${actualShell} Instead Expected:${expected.expectedShell}`,
  ).toBe(expected.expectedShell);

  console.log(`[PASS] ${scenarioDescription} - "densityRatioDisplay": "${actualDisplay}", "shellType": "${actualShell}"`);
}

function buildCargoDetailsPieceScenario(overrides) {
  return {
    Pricing: {
      cargoDetails: {
        shipmentPieces: [
          {
            packageType: 'Pallets',
            quantity: String(overrides.quantity),
            weight: String(overrides.weight),
            length: String(overrides.length),
            width: String(overrides.width),
            height: String(overrides.height),
            shipmentWeightUnitOfMeasureTypeCode: overrides.weightUom,
            shipmentDimensionalUnitOfMeasureTypeCode: overrides.dimensionUom,
          },
        ],
      },
      shipmentTotals: {
        isShipmentTotalsSelected: false,
        totalWeight: '',
        totalVolume: '',
        totalQuantity: '',
      },
    },
  };
}

function buildShipmentTotalsScenario(overrides) {
  return {
    Pricing: {
      shipmentTotals: {
        isShipmentTotalsSelected: true,
        totalWeight: String(overrides.totalWeight),
        totalVolume: String(overrides.totalVolume),
        totalQuantity: String(overrides.totalQuantity),
        packageType: 'Pallets',
        shipmentWeightUnitOfMeasureTypeCode: overrides.weightUom,
        shipmentDimensionalUnitOfMeasureTypeCode: overrides.dimensionUom,
      },
      cargoDetails: {
        shipmentPieces: [],
      },
    },
  };
}

const cargoKgScenarios = [
  { description: 'Cargo KG - Less than 1:5 should be LMDE', quantity: 1, length: 100, width: 100, height: 4.0, weight: 10, expectedDisplay: '1:4.02', expectedShell: 'LMDE' },
  { description: 'Cargo KG - Exactly 1:5 should be LMDE', quantity: 1, length: 100, width: 100, height: 4.98, weight: 10, expectedDisplay: '1:5.00', expectedShell: 'LMDE' },
  { description: 'Cargo KG - Between 1:5 and 1:7 should be LMNT', quantity: 1, length: 100, width: 100, height: 6.0, weight: 10, expectedDisplay: '1:6.02', expectedShell: 'LMNT' },
  { description: 'Cargo KG - Exactly 1:7 should be LMVO', quantity: 1, length: 100, width: 100, height: 6.97, weight: 10, expectedDisplay: '1:7.00', expectedShell: 'LMVO' },
  { description: 'Cargo KG - Greater than 1:7 should be LMVO', quantity: 1, length: 100, width: 100, height: 8.0, weight: 10, expectedDisplay: '1:8.03', expectedShell: 'LMVO' },
];

const cargoLbScenarios = [
  { description: 'Cargo LB - Less than 1:5 should be LMDE', quantity: 1, length: 39.37, width: 39.37, height: 1.57, weight: 22.046, expectedDisplay: '1:4', expectedShell: 'LMDE' },
  { description: 'Cargo LB - Exactly 1:5 should be LMDE', quantity: 1, length: 39.37, width: 39.37, height: 1.96, weight: 22.046, expectedDisplay: '1:5.00', expectedShell: 'LMDE' },
  { description: 'Cargo LB - Between 1:5 and 1:7 should be LMNT', quantity: 1, length: 39.37, width: 39.37, height: 2.36, weight: 22.046, expectedDisplay: '1:6.02', expectedShell: 'LMNT' },
  { description: 'Cargo LB - Exactly 1:7 should be LMVO', quantity: 1, length: 39.37, width: 39.37, height: 2.74, weight: 22.046, expectedDisplay: '1:6.99', expectedShell: 'LMNT' },
  { description: 'Cargo LB - Greater than 1:7 should be LMVO', quantity: 1, length: 39.37, width: 39.37, height: 3.15, weight: 22.046, expectedDisplay: '1:8.03', expectedShell: 'LMVO' },
];

const shipmentTotalsKgScenarios = [
  { description: 'Shipment Totals KG - Less than 1:5 should be LMDE', totalQuantity: 664, totalVolume: 3.984, totalWeight: 1000, expectedRatio: 4, expectedDisplay: '1:4', expectedShell: 'LMDE' },
  { description: 'Shipment Totals KG - Equal to 1:5 should be LMDE', totalQuantity: 830, totalVolume: 4.98, totalWeight: 1000, expectedRatio: 5, expectedDisplay: '1:5', expectedShell: 'LMDE' },
  { description: 'Shipment Totals KG - Between 1:5 and 1:7 should be LMNT', totalQuantity: 996, totalVolume: 5.976, totalWeight: 1000, expectedRatio: 6, expectedDisplay: '1:6', expectedShell: 'LMNT' },
  { description: 'Shipment Totals KG - Equal to 1:7 should be LMVO', totalQuantity: 1162, totalVolume: 6.972, totalWeight: 1000, expectedRatio: 7, expectedDisplay: '1:7', expectedShell: 'LMVO' },
  { description: 'Shipment Totals KG - Greater than 1:7 should be LMVO', totalQuantity: 1328, totalVolume: 7.968, totalWeight: 1000, expectedRatio: 8, expectedDisplay: '1:8', expectedShell: 'LMVO' },
];

const shipmentTotalsLbScenarios = [
  { description: 'Shipment Totals LB - Less than 1:5 should be LMDE', totalQuantity: 100, totalVolume: 100, totalWeight: 1400.0, expectedRatio: 4.48, expectedShell: 'LMDE' },
  { description: 'Shipment Totals LB - Equal to 1:5 should be LMDE', totalQuantity: 100, totalVolume: 100, totalWeight: 1253.57, expectedRatio: 5.0, expectedShell: 'LMDE' },
  { description: 'Shipment Totals LB - Between 1:5 and 1:7 should be LMNT', totalQuantity: 100, totalVolume: 100, totalWeight: 1000.0, expectedRatio: 6.27, expectedShell: 'LMNT' },
  { description: 'Shipment Totals LB - Equal to 1:7 should be LMVO', totalQuantity: 100, totalVolume: 100, totalWeight: 895.41, expectedRatio: 7.0, expectedShell: 'LMVO' },
  { description: 'Shipment Totals LB - Greater than 1:7 should be LMVO', totalQuantity: 100, totalVolume: 100, totalWeight: 800.0, expectedRatio: 7.83, expectedShell: 'LMVO' },
];

test.describe('Cargo Shipment Summary API - POST /api/quote/summary', () => {
  test.beforeAll(() => {
    if (!process.env.BEARER_TOKEN) {
      console.warn('[SKIP] BEARER_TOKEN not set - live API tests will be skipped');
    }
  });

  test('default payload passes schema validation', () => {
    const payload = buildSummaryPayload();
    const result = validateSummaryRequest(payload);
    expect(result.valid, `Schema errors: ${result.errors.join(', ')}`).toBe(true);
  });

  test('QA endpoint is resolved correctly', () => {
    const endpoint = getSummaryUrl();
    expect(endpoint).toMatch(/scsappsqa\.ups\.com\/api\/quote\/summary/);
  });

  test('at least one payload variant is loaded', () => {
    expect(ALL_PAYLOADS.length).toBeGreaterThanOrEqual(1);
  });

  for (const scenario of cargoKgScenarios) {
    test(scenario.description, async () => {
      test.skip(!process.env.BEARER_TOKEN, 'BEARER_TOKEN not set');
      console.log(`\n[TESTCASE] Executing: ${scenario.description}`);
      const payloadOverrides = buildCargoDetailsPieceScenario({ ...scenario, weightUom: 'KG', dimensionUom: 'CM' });
      const result = await runCargoDetailsAndShipmentTotalSummaryApi({ token: process.env.BEARER_TOKEN, payloadIndex: 2, payloadOverrides });
      const response = result.results[0];
      const densityInfo = response?.response?.data?.densityInfo;
      printDensityInfo(scenario.description, densityInfo);
      assertStatus200(response, scenario.description);
      assertDensityResult(scenario.description, densityInfo, scenario);
    });
  }

  for (const scenario of cargoLbScenarios) {
    test(scenario.description, async () => {
      test.skip(!process.env.BEARER_TOKEN, 'BEARER_TOKEN not set');
      console.log(`\n[TESTCASE] Executing: ${scenario.description}`);
      const payloadOverrides = buildCargoDetailsPieceScenario({ ...scenario, weightUom: 'LBS', dimensionUom: 'IN' });
      const result = await runCargoDetailsAndShipmentTotalSummaryApi({ token: process.env.BEARER_TOKEN, payloadIndex: 3, payloadOverrides });
      const response = result.results[0];
      const densityInfo = response?.response?.data?.densityInfo;
      printDensityInfo(scenario.description, densityInfo);
      assertStatus200(response, scenario.description);
      assertDensityResult(scenario.description, densityInfo, scenario);
    });
  }

  for (const scenario of shipmentTotalsKgScenarios) {
    test(scenario.description, async () => {
      test.skip(!process.env.BEARER_TOKEN, 'BEARER_TOKEN not set');
      console.log(`\n[TESTCASE] Executing: ${scenario.description}`);
      const payloadOverrides = buildShipmentTotalsScenario({ ...scenario, weightUom: 'KG', dimensionUom: 'CM' });
      const result = await runCargoDetailsAndShipmentTotalSummaryApi({ token: process.env.BEARER_TOKEN, payloadIndex: 0, payloadOverrides });
      const response = result.results[0];
      const densityInfo = response?.response?.data?.densityInfo;
      printDensityInfo(scenario.description, densityInfo);
      assertStatus200(response, scenario.description);
      assertDensityResult(scenario.description, densityInfo, scenario);
      expect(
        getShellTypeByRatioDisplay(densityInfo.densityRatioDisplay),
        `[FAIL] ${scenario.description} - shell mapping function mismatch for display ${densityInfo.densityRatioDisplay}`,
      ).toBe(scenario.expectedShell);
    });
  }

  for (const scenario of shipmentTotalsLbScenarios) {
    test(scenario.description, async () => {
      test.skip(!process.env.BEARER_TOKEN, 'BEARER_TOKEN not set');
      console.log(`\n[TESTCASE] Executing: ${scenario.description}`);
      const payloadOverrides = buildShipmentTotalsScenario({ ...scenario, weightUom: 'lb', dimensionUom: 'ft' });
      const result = await runCargoDetailsAndShipmentTotalSummaryApi({ token: process.env.BEARER_TOKEN, payloadIndex: 1, payloadOverrides });
      const response = result.results[0];
      const densityInfo = response?.response?.data?.densityInfo;
      printDensityInfo(scenario.description, densityInfo);
      assertStatus200(response, scenario.description);
      assertDensityResult(scenario.description, densityInfo, scenario);
      expect(
        getShellTypeByRatioDisplay(densityInfo.densityRatioDisplay),
        `[FAIL] ${scenario.description} - shell mapping function mismatch for display ${densityInfo.densityRatioDisplay}`,
      ).toBe(scenario.expectedShell);
    });
  }
});
