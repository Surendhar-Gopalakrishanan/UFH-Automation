/**
 * Test Design Generator for ADO Work Item 7095687
 * Cold Chain – API Rating change | Display webcargo rates on booking screen
 * Generates Excel (.xls) using SpreadsheetML XML format - no dependencies needed
 */

const fs = require('fs');
const path = require('path');

// ─────────────────────────────────────────────
// SOURCE DATA from ADO
// ─────────────────────────────────────────────
const META = {
  workItemId: 7095687,
  title: 'Cold Chain – API Rating change | Display webcargo rates on booking screen',
  featureId: 6964286,
  featureTitle: 'Cold Chain – API Rating change | Display webcargo rates on the different touchpoints',
  areaPath: 'P4AG_GFF_Digital\\IHS\\UFH\\Cognizant - UFH-2',
  assignedTo: 'Suresh Venkata Kk',
  state: 'Resolved',
  iterationPath: 'PI12.6',
  storyPoints: 5,
  tags: 'Release12C',
};

// ─────────────────────────────────────────────
// TEST CASES
// Each row: { testCaseTitle, step, stepAction, stepExpected }
// ─────────────────────────────────────────────
const testCases = [

  // ── AC1: Webcargo rate replacement for AF, FSC, SSC ──────────────────────
  {
    tcTitle: 'TC001 – Verify webcargo rates replace E2K rates for AF on booking screen',
    step: 1, stepAction: 'Login to UFH application as a valid Sales/Pricing user', stepExpected: 'User is logged in and dashboard is visible'
  },
  {
    tcTitle: 'TC001 – Verify webcargo rates replace E2K rates for AF on booking screen',
    step: 2, stepAction: 'Submit an Air quote with Passive temperature (cold chain) condition', stepExpected: 'Quote is submitted successfully and proceeds to booking screen'
  },
  {
    tcTitle: 'TC001 – Verify webcargo rates replace E2K rates for AF on booking screen',
    step: 3, stepAction: 'Navigate to booking screen and open "Approve Charges" section', stepExpected: '"Approve Charges" section is displayed'
  },
  {
    tcTitle: 'TC001 – Verify webcargo rates replace E2K rates for AF on booking screen',
    step: 4, stepAction: 'Verify the AF (Air Freight) charge value displayed on booking screen', stepExpected: 'AF charge = Webcargo AF rate + Margin (if applicable), NOT the E2K AF rate'
  },

  // ── AC1: FSC replacement ──────────────────────────────────────────────────
  {
    tcTitle: 'TC002 – Verify webcargo rates replace E2K rates for FSC (Fuel-Index) on booking screen',
    step: 1, stepAction: 'Login and submit an Air quote with Passive temperature condition', stepExpected: 'Quote submitted successfully'
  },
  {
    tcTitle: 'TC002 – Verify webcargo rates replace E2K rates for FSC (Fuel-Index) on booking screen',
    step: 2, stepAction: 'Navigate to booking screen > Approve Charges', stepExpected: 'Approve Charges section displayed'
  },
  {
    tcTitle: 'TC002 – Verify webcargo rates replace E2K rates for FSC (Fuel-Index) on booking screen',
    step: 3, stepAction: 'Verify FSC (Fuel-Index) charge value on booking screen', stepExpected: 'FSC final = Webcargo FSC rate + Margin (if applicable), NOT the E2K FSC rate'
  },

  // ── AC1: SSC replacement ──────────────────────────────────────────────────
  {
    tcTitle: 'TC003 – Verify webcargo rates replace E2K rates for SSC (Security Fee) on booking screen',
    step: 1, stepAction: 'Login and submit an Air quote with Passive temperature condition', stepExpected: 'Quote submitted successfully'
  },
  {
    tcTitle: 'TC003 – Verify webcargo rates replace E2K rates for SSC (Security Fee) on booking screen',
    step: 2, stepAction: 'Navigate to booking screen > Approve Charges', stepExpected: 'Approve Charges section displayed'
  },
  {
    tcTitle: 'TC003 – Verify webcargo rates replace E2K rates for SSC (Security Fee) on booking screen',
    step: 3, stepAction: 'Verify SSC (Security Fee) charge value on booking screen', stepExpected: 'SSC final = Webcargo SSC rate + Margin (if applicable), NOT the E2K SSC rate'
  },

  // ── AC1: AF + Margin calculation ─────────────────────────────────────────
  {
    tcTitle: 'TC004 – Verify AF final = Webcargo AF rate + Margin when margin is applicable',
    step: 1, stepAction: 'Configure margin for the applicable route/customer in the system', stepExpected: 'Margin is configured successfully'
  },
  {
    tcTitle: 'TC004 – Verify AF final = Webcargo AF rate + Margin when margin is applicable',
    step: 2, stepAction: 'Submit Air quote with Passive temperature condition for the configured route', stepExpected: 'Quote submitted, booking screen opens'
  },
  {
    tcTitle: 'TC004 – Verify AF final = Webcargo AF rate + Margin when margin is applicable',
    step: 3, stepAction: 'Note the raw Webcargo AF rate from API/backend logs', stepExpected: 'Webcargo AF rate is captured'
  },
  {
    tcTitle: 'TC004 – Verify AF final = Webcargo AF rate + Margin when margin is applicable',
    step: 4, stepAction: 'Verify AF displayed on booking screen = Webcargo AF rate + configured margin', stepExpected: 'AF final charge = Webcargo AF + Margin. Calculation is accurate.'
  },

  // ── AC1: No Margin scenario ───────────────────────────────────────────────
  {
    tcTitle: 'TC005 – Verify AF final = Webcargo AF rate when no margin is applicable',
    step: 1, stepAction: 'Ensure no margin is configured for the route/customer', stepExpected: 'No margin configuration exists'
  },
  {
    tcTitle: 'TC005 – Verify AF final = Webcargo AF rate when no margin is applicable',
    step: 2, stepAction: 'Submit Air quote with Passive temperature condition and navigate to booking screen', stepExpected: 'Booking screen opens with Approve Charges'
  },
  {
    tcTitle: 'TC005 – Verify AF final = Webcargo AF rate when no margin is applicable',
    step: 3, stepAction: 'Verify AF final charge on the booking screen', stepExpected: 'AF final = Webcargo AF rate exactly (no margin added)'
  },

  // ── AC2: Label verification ───────────────────────────────────────────────
  {
    tcTitle: 'TC006 – Verify AF charge label displayed as "Air Freight" on booking screen',
    step: 1, stepAction: 'Login and submit Air quote with Passive temperature condition', stepExpected: 'Quote submitted, booking screen available'
  },
  {
    tcTitle: 'TC006 – Verify AF charge label displayed as "Air Freight" on booking screen',
    step: 2, stepAction: 'Navigate to Approve Charges section on booking screen', stepExpected: 'Approve Charges section is open'
  },
  {
    tcTitle: 'TC006 – Verify AF charge label displayed as "Air Freight" on booking screen',
    step: 3, stepAction: 'Check the label/name of the AF charge row in the charges table', stepExpected: 'Label must be "Air Freight" (not "AF" charge code)'
  },

  {
    tcTitle: 'TC007 – Verify FSC charge label displayed as "Fuel-Index" on booking screen',
    step: 1, stepAction: 'Login and submit Air quote with Passive temperature condition', stepExpected: 'Quote submitted successfully'
  },
  {
    tcTitle: 'TC007 – Verify FSC charge label displayed as "Fuel-Index" on booking screen',
    step: 2, stepAction: 'Navigate to Approve Charges section on booking screen', stepExpected: 'Approve Charges section is open'
  },
  {
    tcTitle: 'TC007 – Verify FSC charge label displayed as "Fuel-Index" on booking screen',
    step: 3, stepAction: 'Check the label/name of the FSC charge row in the charges table', stepExpected: 'Label must be "Fuel-Index" (not "FSC" charge code)'
  },

  {
    tcTitle: 'TC008 – Verify SSC charge label displayed as "Security Fee" on booking screen',
    step: 1, stepAction: 'Login and submit Air quote with Passive temperature condition', stepExpected: 'Quote submitted successfully'
  },
  {
    tcTitle: 'TC008 – Verify SSC charge label displayed as "Security Fee" on booking screen',
    step: 2, stepAction: 'Navigate to Approve Charges section on booking screen', stepExpected: 'Approve Charges section is open'
  },
  {
    tcTitle: 'TC008 – Verify SSC charge label displayed as "Security Fee" on booking screen',
    step: 3, stepAction: 'Check the label/name of the SSC charge row in the charges table', stepExpected: 'Label must be "Security Fee" (not "SSC" charge code)'
  },

  // ── AC3: Incoterm + Payment Term routing ──────────────────────────────────
  {
    tcTitle: 'TC009 – Verify AF/FSC/SSC displayed under Shipper for C/D incoterm with Prepaid payment',
    step: 1, stepAction: 'Login and submit Air quote with Passive temperature, C or D incoterm, Prepaid payment', stepExpected: 'Quote submitted, booking screen opens'
  },
  {
    tcTitle: 'TC009 – Verify AF/FSC/SSC displayed under Shipper for C/D incoterm with Prepaid payment',
    step: 2, stepAction: 'Navigate to Approve Charges section', stepExpected: 'Approve Charges section visible with Shipper/Consignee/Third Party sections'
  },
  {
    tcTitle: 'TC009 – Verify AF/FSC/SSC displayed under Shipper for C/D incoterm with Prepaid payment',
    step: 3, stepAction: 'Verify location of Air Freight, Fuel-Index, Security Fee charges', stepExpected: 'AF (Air Freight), FSC (Fuel-Index), SSC (Security Fee) are all displayed under the "Shipper" section'
  },

  {
    tcTitle: 'TC010 – Verify AF/FSC/SSC displayed under Consignee for E/F incoterm with Collect payment',
    step: 1, stepAction: 'Login and submit Air quote with Passive temperature, E or F incoterm, Collect payment', stepExpected: 'Quote submitted, booking screen opens'
  },
  {
    tcTitle: 'TC010 – Verify AF/FSC/SSC displayed under Consignee for E/F incoterm with Collect payment',
    step: 2, stepAction: 'Navigate to Approve Charges section', stepExpected: 'Approve Charges section visible'
  },
  {
    tcTitle: 'TC010 – Verify AF/FSC/SSC displayed under Consignee for E/F incoterm with Collect payment',
    step: 3, stepAction: 'Verify location of Air Freight, Fuel-Index, Security Fee charges', stepExpected: 'AF, FSC, SSC are all displayed under the "Consignee" section'
  },

  {
    tcTitle: 'TC011 – Verify AF/FSC/SSC displayed under Third Party for C/D incoterm with Third Party payment',
    step: 1, stepAction: 'Login and submit Air quote with Passive temperature, C or D incoterm, Third Party payment', stepExpected: 'Quote submitted, booking screen opens'
  },
  {
    tcTitle: 'TC011 – Verify AF/FSC/SSC displayed under Third Party for C/D incoterm with Third Party payment',
    step: 2, stepAction: 'Navigate to Approve Charges section', stepExpected: 'Approve Charges section visible with Third Party section'
  },
  {
    tcTitle: 'TC011 – Verify AF/FSC/SSC displayed under Third Party for C/D incoterm with Third Party payment',
    step: 3, stepAction: 'Verify location of Air Freight, Fuel-Index, Security Fee charges', stepExpected: 'AF, FSC, SSC are displayed under the "Third Party" section'
  },

  {
    tcTitle: 'TC012 – Verify AF/FSC/SSC displayed under Third Party for E/F incoterm with Third Party payment',
    step: 1, stepAction: 'Login and submit Air quote with Passive temperature, E or F incoterm, Third Party payment', stepExpected: 'Quote submitted, booking screen opens'
  },
  {
    tcTitle: 'TC012 – Verify AF/FSC/SSC displayed under Third Party for E/F incoterm with Third Party payment',
    step: 2, stepAction: 'Navigate to Approve Charges section', stepExpected: 'Approve Charges section visible with Third Party section'
  },
  {
    tcTitle: 'TC012 – Verify AF/FSC/SSC displayed under Third Party for E/F incoterm with Third Party payment',
    step: 3, stepAction: 'Verify Air Freight, Fuel-Index, Security Fee charges section', stepExpected: 'AF, FSC, SSC are all displayed under the "Third Party" section'
  },

  // ── AC3: Amount per basis, Minimum amount, Charge amount ──────────────────
  {
    tcTitle: 'TC013 – Verify Amount per basis, Minimum amount, Charge amount displayed for Air Freight (AF)',
    step: 1, stepAction: 'Submit Air quote with Passive temperature, navigate to booking screen > Approve Charges', stepExpected: 'Approve Charges section visible with AF charge row'
  },
  {
    tcTitle: 'TC013 – Verify Amount per basis, Minimum amount, Charge amount displayed for Air Freight (AF)',
    step: 2, stepAction: 'Inspect the Air Freight row in the charges table', stepExpected: 'Row shows three fields: Amount per basis, Minimum amount, Charge amount'
  },
  {
    tcTitle: 'TC013 – Verify Amount per basis, Minimum amount, Charge amount displayed for Air Freight (AF)',
    step: 3, stepAction: 'Verify all three values are populated and non-empty', stepExpected: 'Amount per basis, Minimum amount, Charge amount are all visible and populated with correct numeric values'
  },

  {
    tcTitle: 'TC014 – Verify Amount per basis, Minimum amount, Charge amount displayed for Fuel-Index (FSC)',
    step: 1, stepAction: 'Navigate to booking screen > Approve Charges for cold chain Air quote', stepExpected: 'Approve Charges section visible with FSC row'
  },
  {
    tcTitle: 'TC014 – Verify Amount per basis, Minimum amount, Charge amount displayed for Fuel-Index (FSC)',
    step: 2, stepAction: 'Inspect the Fuel-Index row in the charges table', stepExpected: 'Row shows Amount per basis, Minimum amount, Charge amount'
  },
  {
    tcTitle: 'TC014 – Verify Amount per basis, Minimum amount, Charge amount displayed for Fuel-Index (FSC)',
    step: 3, stepAction: 'Verify all three values are populated', stepExpected: 'Amount per basis, Minimum amount, Charge amount are all populated and accurate'
  },

  {
    tcTitle: 'TC015 – Verify Amount per basis, Minimum amount, Charge amount displayed for Security Fee (SSC)',
    step: 1, stepAction: 'Navigate to booking screen > Approve Charges for cold chain Air quote', stepExpected: 'Approve Charges section visible with SSC row'
  },
  {
    tcTitle: 'TC015 – Verify Amount per basis, Minimum amount, Charge amount displayed for Security Fee (SSC)',
    step: 2, stepAction: 'Inspect the Security Fee row in the charges table', stepExpected: 'Row shows Amount per basis, Minimum amount, Charge amount'
  },
  {
    tcTitle: 'TC015 – Verify Amount per basis, Minimum amount, Charge amount displayed for Security Fee (SSC)',
    step: 3, stepAction: 'Verify all three values are populated', stepExpected: 'Amount per basis, Minimum amount, Charge amount are all populated and accurate'
  },

  // ── AC4: Non-AF/FSC/SSC charges from E2K ──────────────────────────────────
  {
    tcTitle: 'TC016 – Verify non-AF/FSC/SSC charges are still received from E2K and displayed unchanged',
    step: 1, stepAction: 'Submit Air quote with Passive temperature condition', stepExpected: 'Quote submitted, booking screen available'
  },
  {
    tcTitle: 'TC016 – Verify non-AF/FSC/SSC charges are still received from E2K and displayed unchanged',
    step: 2, stepAction: 'Navigate to Approve Charges and identify charge rows other than Air Freight, Fuel-Index, Security Fee', stepExpected: 'Other charge rows (e.g., handling, documentation charges) are visible'
  },
  {
    tcTitle: 'TC016 – Verify non-AF/FSC/SSC charges are still received from E2K and displayed unchanged',
    step: 3, stepAction: 'Compare the non-AF/FSC/SSC charge values with E2K source values', stepExpected: 'Non-AF/FSC/SSC charges match E2K source values exactly. No change to existing functionality.'
  },

  // ── AC5: Mode Air + All users ──────────────────────────────────────────────
  {
    tcTitle: 'TC017 – Verify webcargo rate display for Sales user type',
    step: 1, stepAction: 'Login as a Sales user type and submit Air quote with Passive temperature', stepExpected: 'Logged in successfully as Sales user'
  },
  {
    tcTitle: 'TC017 – Verify webcargo rate display for Sales user type',
    step: 2, stepAction: 'Navigate to booking screen > Approve Charges', stepExpected: 'Approve Charges section visible'
  },
  {
    tcTitle: 'TC017 – Verify webcargo rate display for Sales user type',
    step: 3, stepAction: 'Verify Air Freight, Fuel-Index, Security Fee are displayed with webcargo rates', stepExpected: 'Webcargo rates displayed correctly for Sales user'
  },

  {
    tcTitle: 'TC018 – Verify webcargo rate display for Pricing user type',
    step: 1, stepAction: 'Login as a Pricing user type and submit Air quote with Passive temperature', stepExpected: 'Logged in successfully as Pricing user'
  },
  {
    tcTitle: 'TC018 – Verify webcargo rate display for Pricing user type',
    step: 2, stepAction: 'Navigate to booking screen > Approve Charges', stepExpected: 'Approve Charges section visible'
  },
  {
    tcTitle: 'TC018 – Verify webcargo rate display for Pricing user type',
    step: 3, stepAction: 'Verify Air Freight, Fuel-Index, Security Fee are displayed with webcargo rates', stepExpected: 'Webcargo rates displayed correctly for Pricing user'
  },

  {
    tcTitle: 'TC019 – Verify webcargo rate display for Lasso/Regular user type',
    step: 1, stepAction: 'Login as a Lasso/regular user and submit Air quote with Passive temperature', stepExpected: 'Logged in successfully as Lasso user'
  },
  {
    tcTitle: 'TC019 – Verify webcargo rate display for Lasso/Regular user type',
    step: 2, stepAction: 'Navigate to booking screen > Approve Charges', stepExpected: 'Approve Charges section visible'
  },
  {
    tcTitle: 'TC019 – Verify webcargo rate display for Lasso/Regular user type',
    step: 3, stepAction: 'Verify Air Freight, Fuel-Index, Security Fee are displayed with webcargo rates', stepExpected: 'Webcargo rates displayed correctly for Lasso user'
  },

  // ── Negative: Webcargo rates NOT applicable ────────────────────────────────
  {
    tcTitle: 'TC020 – Verify E2K rates displayed when webcargo rates are NOT applicable',
    step: 1, stepAction: 'Submit Air quote where webcargo rate trigger conditions are NOT met (non-passive/non-cold-chain)', stepExpected: 'Quote submitted without cold chain flag'
  },
  {
    tcTitle: 'TC020 – Verify E2K rates displayed when webcargo rates are NOT applicable',
    step: 2, stepAction: 'Navigate to booking screen > Approve Charges', stepExpected: 'Approve Charges section visible'
  },
  {
    tcTitle: 'TC020 – Verify E2K rates displayed when webcargo rates are NOT applicable',
    step: 3, stepAction: 'Verify AF, FSC, SSC rates on the booking screen', stepExpected: 'Rates come from E2K (not webcargo). Original E2K rates are displayed unchanged.'
  },

  // ── Flag-based feature ─────────────────────────────────────────────────────
  {
    tcTitle: 'TC021 – Verify webcargo rate feature is flag-based (feature disabled)',
    step: 1, stepAction: 'Disable the webcargo rate feature flag in the application configuration', stepExpected: 'Feature flag is set to disabled/false'
  },
  {
    tcTitle: 'TC021 – Verify webcargo rate feature is flag-based (feature disabled)',
    step: 2, stepAction: 'Submit Air quote with Passive temperature condition and navigate to booking screen', stepExpected: 'Booking screen loads'
  },
  {
    tcTitle: 'TC021 – Verify webcargo rate feature is flag-based (feature disabled)',
    step: 3, stepAction: 'Check AF, FSC, SSC charge values on Approve Charges screen', stepExpected: 'E2K rates are displayed (webcargo rates NOT applied). Feature behaves as if it does not exist.'
  },

  {
    tcTitle: 'TC022 – Verify webcargo rate feature is flag-based (feature enabled)',
    step: 1, stepAction: 'Enable the webcargo rate feature flag in the application configuration', stepExpected: 'Feature flag is set to enabled/true'
  },
  {
    tcTitle: 'TC022 – Verify webcargo rate feature is flag-based (feature enabled)',
    step: 2, stepAction: 'Submit Air quote with Passive temperature condition and navigate to booking screen', stepExpected: 'Booking screen loads'
  },
  {
    tcTitle: 'TC022 – Verify webcargo rate feature is flag-based (feature enabled)',
    step: 3, stepAction: 'Check AF, FSC, SSC charge values on Approve Charges screen', stepExpected: 'Webcargo rates are applied. Air Freight, Fuel-Index, Security Fee show webcargo-derived values.'
  },

  // ── Cross-incoterm boundary check ─────────────────────────────────────────
  {
    tcTitle: 'TC023 – Verify D incoterm + Prepaid: AF/FSC/SSC under Shipper',
    step: 1, stepAction: 'Submit Air quote with Passive temperature, D incoterm, Prepaid payment term', stepExpected: 'Quote submitted, booking screen opens'
  },
  {
    tcTitle: 'TC023 – Verify D incoterm + Prepaid: AF/FSC/SSC under Shipper',
    step: 2, stepAction: 'Navigate to Approve Charges and check section headings', stepExpected: 'Shipper, Consignee, Third Party sections visible'
  },
  {
    tcTitle: 'TC023 – Verify D incoterm + Prepaid: AF/FSC/SSC under Shipper',
    step: 3, stepAction: 'Confirm Air Freight, Fuel-Index, Security Fee are under Shipper section', stepExpected: 'All three charges appear under Shipper only. Not under Consignee or Third Party.'
  },

  {
    tcTitle: 'TC024 – Verify E incoterm + Collect: AF/FSC/SSC under Consignee',
    step: 1, stepAction: 'Submit Air quote with Passive temperature, E incoterm, Collect payment term', stepExpected: 'Quote submitted, booking screen opens'
  },
  {
    tcTitle: 'TC024 – Verify E incoterm + Collect: AF/FSC/SSC under Consignee',
    step: 2, stepAction: 'Navigate to Approve Charges', stepExpected: 'Approve Charges section visible'
  },
  {
    tcTitle: 'TC024 – Verify E incoterm + Collect: AF/FSC/SSC under Consignee',
    step: 3, stepAction: 'Confirm Air Freight, Fuel-Index, Security Fee are under Consignee section', stepExpected: 'All three charges appear under Consignee only. Not under Shipper or Third Party.'
  },

  // ── Screenshot/UI verification ────────────────────────────────────────────
  {
    tcTitle: 'TC025 – Verify Approve Charges screen UI matches the design mockup in AC2 screenshot',
    step: 1, stepAction: 'Submit Air quote with Passive temperature and navigate to booking screen', stepExpected: 'Booking screen is visible'
  },
  {
    tcTitle: 'TC025 – Verify Approve Charges screen UI matches the design mockup in AC2 screenshot',
    step: 2, stepAction: 'Open Approve Charges section and compare UI layout with reference screenshot from AC2', stepExpected: 'Layout matches reference image in acceptance criteria'
  },
  {
    tcTitle: 'TC025 – Verify Approve Charges screen UI matches the design mockup in AC2 screenshot',
    step: 3, stepAction: 'Verify charge row structure: charge name, Amount per basis, Minimum amount, Charge amount columns', stepExpected: 'All columns present and data correctly aligned per UI design'
  },
];

// ─────────────────────────────────────────────
// EXCEL GENERATION (SpreadsheetML XML, no deps)
// ─────────────────────────────────────────────
function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildXLS() {
  const cols = [
    { label: 'Work Item Title',       width: 80 },
    { label: 'Feature Title',         width: 70 },
    { label: 'Test Step',             width: 10 },
    { label: 'Step Action',           width: 80 },
    { label: 'Step Expected',         width: 80 },
    { label: 'Area Path',             width: 50 },
    { label: 'Assigned To',           width: 30 },
    { label: 'State',                 width: 15 },
    { label: 'Iteration',             width: 20 },
    { label: 'Story Points',          width: 12 },
    { label: 'Tags',                  width: 15 },
  ];

  const headerStyle = 'background:#1F4E79;color:#FFFFFF;font-weight:bold;font-size:11pt;font-family:Calibri;text-align:center;border:1px solid #AAAAAA;white-space:nowrap;';
  const evenStyle   = 'background:#EBF3FB;font-size:10pt;font-family:Calibri;border:1px solid #CCCCCC;vertical-align:top;';
  const oddStyle    = 'background:#FFFFFF;font-size:10pt;font-family:Calibri;border:1px solid #CCCCCC;vertical-align:top;';

  let rows = '';
  testCases.forEach((tc, i) => {
    const style = i % 2 === 0 ? evenStyle : oddStyle;
    rows += `
    <Row>
      <Cell><Data ss:Type="String">${esc(META.title)}</Data></Cell>
      <Cell><Data ss:Type="String">${esc(META.featureTitle)}</Data></Cell>
      <Cell><Data ss:Type="Number">${tc.step}</Data></Cell>
      <Cell><Data ss:Type="String">${esc(tc.stepAction)}</Data></Cell>
      <Cell><Data ss:Type="String">${esc(tc.stepExpected)}</Data></Cell>
      <Cell><Data ss:Type="String">${esc(META.areaPath)}</Data></Cell>
      <Cell><Data ss:Type="String">${esc(META.assignedTo)}</Data></Cell>
      <Cell><Data ss:Type="String">${esc(META.state)}</Data></Cell>
      <Cell><Data ss:Type="String">${esc(META.iterationPath)}</Data></Cell>
      <Cell><Data ss:Type="Number">${META.storyPoints}</Data></Cell>
      <Cell><Data ss:Type="String">${esc(META.tags)}</Data></Cell>
    </Row>`;
  });

  const colWidths = cols.map(c => `<Column ss:Width="${c.width * 6}"/>`).join('\n    ');
  const headerCells = cols.map(c => `<Cell ss:StyleID="Header"><Data ss:Type="String">${esc(c.label)}</Data></Cell>`).join('\n      ');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:x="urn:schemas-microsoft-com:office:excel">
  <Styles>
    <Style ss:ID="Header">
      <Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>
      <Font ss:Bold="1" ss:Color="#FFFFFF" ss:Size="11" ss:FontName="Calibri"/>
      <Interior ss:Color="#1F4E79" ss:Pattern="Solid"/>
      <Borders>
        <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1"/>
        <Border ss:Position="Left"   ss:LineStyle="Continuous" ss:Weight="1"/>
        <Border ss:Position="Right"  ss:LineStyle="Continuous" ss:Weight="1"/>
        <Border ss:Position="Top"    ss:LineStyle="Continuous" ss:Weight="1"/>
      </Borders>
    </Style>
    <Style ss:ID="Even">
      <Alignment ss:Vertical="Top" ss:WrapText="1"/>
      <Font ss:Size="10" ss:FontName="Calibri"/>
      <Interior ss:Color="#EBF3FB" ss:Pattern="Solid"/>
      <Borders>
        <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CCCCCC"/>
        <Border ss:Position="Left"   ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CCCCCC"/>
        <Border ss:Position="Right"  ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CCCCCC"/>
        <Border ss:Position="Top"    ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CCCCCC"/>
      </Borders>
    </Style>
    <Style ss:ID="Odd">
      <Alignment ss:Vertical="Top" ss:WrapText="1"/>
      <Font ss:Size="10" ss:FontName="Calibri"/>
      <Interior ss:Color="#FFFFFF" ss:Pattern="Solid"/>
      <Borders>
        <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CCCCCC"/>
        <Border ss:Position="Left"   ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CCCCCC"/>
        <Border ss:Position="Right"  ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CCCCCC"/>
        <Border ss:Position="Top"    ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CCCCCC"/>
      </Borders>
    </Style>
  </Styles>
  <Worksheet ss:Name="Test Design - 7095687">
    <Table>
      ${colWidths}
      <Row ss:AutoFitHeight="1">
        ${headerCells}
      </Row>
      ${testCases.map((tc, i) => {
        const sid = i % 2 === 0 ? 'Even' : 'Odd';
        return `<Row>
        <Cell ss:StyleID="${sid}"><Data ss:Type="String">${esc(META.title)}</Data></Cell>
        <Cell ss:StyleID="${sid}"><Data ss:Type="String">${esc(META.featureTitle)}</Data></Cell>
        <Cell ss:StyleID="${sid}"><Data ss:Type="Number">${tc.step}</Data></Cell>
        <Cell ss:StyleID="${sid}"><Data ss:Type="String">${esc(tc.stepAction)}</Data></Cell>
        <Cell ss:StyleID="${sid}"><Data ss:Type="String">${esc(tc.stepExpected)}</Data></Cell>
        <Cell ss:StyleID="${sid}"><Data ss:Type="String">${esc(META.areaPath)}</Data></Cell>
        <Cell ss:StyleID="${sid}"><Data ss:Type="String">${esc(META.assignedTo)}</Data></Cell>
        <Cell ss:StyleID="${sid}"><Data ss:Type="String">${esc(META.state)}</Data></Cell>
        <Cell ss:StyleID="${sid}"><Data ss:Type="String">${esc(META.iterationPath)}</Data></Cell>
        <Cell ss:StyleID="${sid}"><Data ss:Type="Number">${META.storyPoints}</Data></Cell>
        <Cell ss:StyleID="${sid}"><Data ss:Type="String">${esc(META.tags)}</Data></Cell>
      </Row>`;
      }).join('\n      ')}
    </Table>
    <WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel">
      <FreezePanes/>
      <FrozenNoSplit/>
      <SplitHorizontal>1</SplitHorizontal>
      <TopRowBottomPane>1</TopRowBottomPane>
    </WorksheetOptions>
  </Worksheet>
  <Worksheet ss:Name="Story Details">
    <Table>
      <Column ss:Width="200"/>
      <Column ss:Width="500"/>
      <Row>
        <Cell ss:StyleID="Header"><Data ss:Type="String">Field</Data></Cell>
        <Cell ss:StyleID="Header"><Data ss:Type="String">Value</Data></Cell>
      </Row>
      ${[
        ['Work Item ID',    META.workItemId],
        ['Work Item Type',  'User Story'],
        ['Title',           META.title],
        ['Feature ID',      META.featureId],
        ['Feature Title',   META.featureTitle],
        ['Area Path',       META.areaPath],
        ['Assigned To',     META.assignedTo],
        ['State',           META.state],
        ['Iteration',       META.iterationPath],
        ['Story Points',    META.storyPoints],
        ['Tags',            META.tags],
        ['Total Test Steps',testCases.length],
        ['Total Test Cases',25],
      ].map(([f, v], i) => {
        const sid = i % 2 === 0 ? 'Even' : 'Odd';
        return `<Row>
        <Cell ss:StyleID="${sid}"><Data ss:Type="String">${esc(f)}</Data></Cell>
        <Cell ss:StyleID="${sid}"><Data ss:Type="String">${esc(v)}</Data></Cell>
      </Row>`;
      }).join('\n      ')}
    </Table>
  </Worksheet>
</Workbook>`;

  return xml;
}

// ─────────────────────────────────────────────
// WRITE FILE
// ─────────────────────────────────────────────
const outputDir  = path.join(__dirname, '..', 'utilities', 'results');
const outputFile = path.join(outputDir, 'TestDesign_7095687_ColdChain_WebcargoRates.xls');

if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

fs.writeFileSync(outputFile, buildXLS(), 'utf8');
console.log('\n✅ Excel file generated successfully!');
console.log('📄 File:', outputFile);
console.log(`📊 Total test steps: ${testCases.length}`);
console.log('📋 Total test cases: 25 (TC001–TC025)');
console.log('\n📌 Coverage summary:');
console.log('   AC1 – Webcargo rate replacement for AF/FSC/SSC → TC001–TC005');
console.log('   AC2 – Charge label naming (Air Freight/Fuel-Index/Security Fee) → TC006–TC008');
console.log('   AC3 – Incoterm + payment term routing + amount fields → TC009–TC015');
console.log('   AC4 – Non-AF/FSC/SSC charges from E2K unchanged → TC016');
console.log('   AC5 – All user types (Sales/Pricing/Lasso) → TC017–TC019');
console.log('   Neg  – Webcargo NOT applicable → TC020');
console.log('   Flag – Feature flag on/off → TC021–TC022');
console.log('   Cross – Incoterm D+Prepaid, E+Collect → TC023–TC024');
console.log('   UI   – Screen layout validation → TC025');
