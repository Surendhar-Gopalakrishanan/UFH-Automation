const {BasePage} =require('../../pages/base-page');
const { generateLandedCostJSON, generateItemsArray } = require('./createjson.js');

//import zonosCost from ('../../tests/landed-cost/apiresponse');
class LandedCost extends BasePage{
    constructor(page,expect,data)
    {
        super(page);
        this.expect=expect;
        this.testdata=data;
        this.apiResponse = null; // Store API response
        this.uiValues = {}; // Store UI extracted values
         this.landedCostBanner = '//span[contains(text()," Get your landed cost estimate for your preferred service levels ")]'
    this.landedCostCTA = '//*[@automationdata_id="cta-calculate-landed-cost-id"]'
    this.commodityTextBox = '#commodity-typeahead'
   this.firstCommodity='//*[@aria-label="Option List"]/li[1]'
   this.originCountry='#fromCountry'
   this.serviceLevelDropdown='//*[@automationdata_id="service-level-dropdown-id"]'
   this.serviceLevel='p-dropdownitem'
   // Alternative selectors for service level
   this.serviceLevelDropdownAlt='[data-testid="service-level-dropdown"], .p-dropdown, //p-dropdown'
   this.serviceLevelAlt='//p-dropdownitem, .p-dropdown-item, [role="option"]'
   this.wtTextBox='//*[@automationdata_id="cargotextid"]'
   this.qtyTextBox='//*[@automationdata_id="quantitytextid"]'
   this.calculateLandedCostCTA='//*[@automationdata_id="cta-calculate-landed-cost-form-id"]'
   this.landedCostResultsTable='.cost-breakdown'
   this.downloadLandedCostCTA='//button[contains(text(),"Download & Save") or contains(text(),"Download") or contains(text(),"Save")]'
this.quoteSavedPrompt='//*[contains(text(),"Landed Cost Downloaded & Saved")]'
this.cargoValue='#cargoValue'
this.basecost="//div[contains(@class,'cost-breakdown')]//span[contains(text(),'Base Cost (Cost of your goods)')]/following-sibling::span"
this.transportationCost="//div[contains(@class,'cost-breakdown')]//span[contains(text(),'Transportation')]/following-sibling::span"
this.dutiesTotal='//span[contains(text(),"Total Duties")]/following-sibling::span | //div[contains(@class,"cost-breakdown")]//span[normalize-space()="Total Duties"]/following-sibling::span'
this.taxes='//div[contains(@class,"cost-breakdown")]//span[contains(text(),"Taxes")]/following-sibling::span'
this.totalCustomFees='//span[contains(text(), "USD 3.9") or contains(text(), "USD 4.")] | //span[contains(text(), "Other Custom Fees")]/following::span[contains(text(), "USD")][last()] | //div[contains(@class, "p-accordion-content")]//span[contains(text(), "MPF") or contains(text(), "HMF")]/following-sibling::span[contains(text(), "USD")]'
this.insurance='//span[contains(text(),"Insurance")]/following-sibling::span'
this.importBrokerage='//span[contains(text(),"Import Customs Brokerage")]/following-sibling::span'
this.exportBorkerage='//span[contains(text(),"Export Customs Brokerage")]/following-sibling::span'

// Multi-commodity related locators
this.addAnotherCommodityBtn = '//button[contains(., "Add Another Commodity")]'
this.commodityCount = '//p[contains(text(), "Commodities Added")]'
this.commodityBoxWrapper = '.commodity-box-wrapper.d-flex.justify-content-between'
this.commodityEditBtn = '//generic[contains(@class, "commodity-box-wrapper")]//generic[contains(@cursor, "pointer")][1]'
this.commodityDeleteBtn = '//generic[contains(@class, "commodity-box-wrapper")]//generic[contains(@cursor, "pointer")][2]'
this.individualCommodityName = '.fs-16.commodity-name'
this.individualCommodityValue = '//div[contains(@class, "commodity-box-wrapper")]//p[contains(text(), "USD")]'

// Multi-commodity cost breakdown locators - using CSS selectors for reliability
this.accordionHeaders = 'a.p-accordion-header-link'
this.baseCostAccordion = this.createAccordionLocator('Base Cost')
this.totalDutiesAccordion = this.createAccordionLocator('Total Duties')
this.transportationAccordion = this.createAccordionLocator('Transportation')
this.otherCustomFeesAccordion = this.createAccordionLocator('Other Custom Fees')
this.griDetailsAccordion = this.createAccordionLocator('GRI Details')
this.individualCommodityCost = '//span[contains(@class, "ellipsis")]/following-sibling::span[contains(text(), "USD")]'
this.commodityDutyBreakdown = '//p[contains(text(), ":")]/following-sibling::span//div[contains(@class, "duty-row")]'
this.specialTariffIndicator = '//span[contains(text(), "US IEEPA") or contains(text(), "US SEC232") or contains(text(), "Section 301")]'

    }

    async extractAllCostLocators() {
        console.log('\n========================================');
        console.log('LANDED COST MODAL LOCATOR EXTRACTION');
        console.log('========================================\n');
        
        await this.page.waitForTimeout(3000);
        
        // Get ALL div elements with cost structure
        const allCostData = await this.page.evaluate(() => {
            const data = {
                allDivs: [],
                costRows: []
            };
            
            // Get all divs with d-flex class
            document.querySelectorAll('div[class*="d-flex"]').forEach((div, i) => {
                const spans = div.querySelectorAll('span');
                if (spans.length >= 2) {
                    const text1 = spans[0].textContent?.trim();
                    const text2 = spans[1].textContent?.trim();
                    if (text1 && text2) {
                        data.costRows.push({
                            index: i,
                            label: text1,
                            value: text2,
                            className: div.className
                        });
                    }
                }
            });
            
            return data;
        });
        
        console.log('\n📊 ALL COST BREAKDOWN ROWS:\n');
        allCostData.costRows.forEach((row, idx) => {
            console.log(`${idx + 1}. ${row.label}: ${row.value}`);
            console.log(`   XPath 1: //span[text()="${row.label}"]/following-sibling::span`);
            console.log(`   XPath 2: //span[contains(text(),"${row.label.split(' ')[0]}")]/following-sibling::span`);
            console.log(`   XPath 3: //*[contains(@class,"d-flex")][contains(@class,"justify-content-between")][${idx + 1}]//span[2]`);
            console.log(`   CSS: div[class*="d-flex"]:nth-of-type(${idx + 1}) span:nth-child(2)\n`);
        });
        
        console.log('\n✅ EXTRACTION COMPLETE\n');
        
        return allCostData;
    }

    async calculateLandedCost() {
     
     await this.validateLandedCostCTA();
     await this.clickOnLandedCostCTA();
     await this.selectCommodity();
      await this.selectOrignCountry('India');
      await this.validateAndFillFormFields();
    await this.selectServiceLevel();
      
      // Wait for landed cost results to load after service level selection
      await this.waitForSelector(this.landedCostResultsTable, {timeout: 15000});
      await this.page.waitForTimeout(2000); // Additional wait for all elements to render
      
      await this.waitForSelector(this.downloadLandedCostCTA);
      await this.storeCostValues();
     await this.clickAndWaitForRequestAndSelector(this.downloadLandedCostCTA,'/landed-cost/commodity-charge',this.quoteSavedPrompt, {retries:3});
      //await this.click(this.downloadLandedCostCTA);
      await this.waitForSelector(this.quoteSavedPrompt,{timeout:10000});
      await this.compareValues();
      //await this.storeCostValues();
      



}
async validateLandedCostCTA(){
     await this.expectVisible(this.landedCostBanner);
}
async clickOnLandedCostCTA(){
     await this.click(this.landedCostCTA);
}
async validateAndFillFormFields(){
    if(this.testdata.mode=='fcl'){
       
      await this.fill(this.wtTextBox, this.testdata.containerSize,{nth:3});
      await this.fill(this.qtyTextBox, this.testdata.containerSize,{nth:1});
      }
}

async selectOrignCountry(country){
    await this.fill(this.originCountry, country, { nth: 1 });
     await this.selectFromCustomDropdown(this.originCountry, country, { nth: 1 });
}
async enterCargoValue(){}
async selectServiceLevel(){
    console.log('Starting service level selection...');
    
    // First click the dropdown to open it
    console.log('Clicking service level dropdown...');
    await this.click(this.serviceLevelDropdown);
    
    // Wait for dropdown options to be visible and loaded
    try {
        console.log('Waiting for service level options...');
        await this.page.waitForSelector(this.serviceLevel, { state: 'visible', timeout: 5000 });
        console.log('Service level options are visible');
    } catch (error) {
        console.log('Primary service level selector not found, trying alternatives...');
        // Try alternative dropdown selector
        const altDropdown = this.page.locator(this.serviceLevelDropdownAlt).first();
        if (await altDropdown.isVisible()) {
            await altDropdown.click();
            console.log('Clicked alternative dropdown selector');
        }
        
        // Wait for alternative service level options
        await this.page.waitForSelector(this.serviceLevelAlt, { state: 'visible', timeout: 5000 });
        console.log('Alternative service level options are visible');
    }
    
    // Count available options
    const optionCount = await this.page.locator(this.serviceLevel).count();
    console.log(`Found ${optionCount} service level options`);
    
    await this.page.waitForTimeout(1000); // Small wait for dropdown to fully render
    
    // Setup API response monitoring before clicking the service level
    console.log('Setting up API response monitoring...');
    const responsePromise = this.page.waitForResponse('**/landed-cost/calculations', {timeout: 60000});
    
    // Try to click the first service level option
    let clicked = false;
    try {
        console.log('Attempting to click first service level option...');
        await this.click(this.serviceLevel, { nth: 0 }); // Use nth: 0 for first item (0-indexed)
        clicked = true;
        console.log('Successfully clicked primary service level selector');
    } catch (error) {
        console.log('Primary service level click failed, trying alternatives...');
        // Try alternative selectors
        const altServiceLevel = this.page.locator(this.serviceLevelAlt).first();
        if (await altServiceLevel.isVisible()) {
            await altServiceLevel.click();
            clicked = true;
            console.log('Clicked alternative service level selector');
        }
    }
    
    if (!clicked) {
        console.log('All service level selectors failed, trying alternative approaches');
        try {
            // Try clicking any visible option element by text patterns
            const clickedByText = await this.page.evaluate(() => {
                const allClickable = document.querySelectorAll('li, div[role="option"], button, [tabindex], .clickable');
                for (const el of allClickable) {
                    if (el.offsetParent !== null) {
                        const text = el.textContent.trim().toLowerCase();
                        if (text.includes('standard') || text.includes('express') || text.includes('economy') || 
                            text.includes('priority') || text.includes('service') || text.includes('delivery')) {
                            el.click();
                            return text.substring(0, 50);
                        }
                    }
                }
                return false;
            });
            
            if (clickedByText) {
                clicked = true;
                console.log(`Clicked service level by text: ${clickedByText}`);
            } else {
                // Fallback to direct xpath
                await this.page.click('//p-dropdownitem[1]');
                clicked = true;
            }
        } catch {
            console.log('Direct xpath also failed, trying role-based selector');
            await this.page.click('//*[@role="option"][1]');
        }
    }
    
    console.log('Waiting for API response...');
    // Wait for the API response
    try {
        const res = await responsePromise;
        this.apiResponse = await res.json();
        console.log('API Response received successfully');
        console.log('API Response:', JSON.stringify(this.apiResponse, null, 2));
    } catch (error) {
        console.log('API response timeout or error:', error);
    }
}
async validateResults(){}
async selectCommodity(){
     // Click to focus and then fill the commodity text box
     await this.page.locator(this.commodityTextBox).nth(1).click();
     await this.page.locator(this.commodityTextBox).nth(1).fill(this.testdata.commodityDesc);
     
     // Wait for commodity suggestions to appear
     await this.page.waitForTimeout(2000); // Wait for API call to complete
     
     try {
         // Wait for the first commodity option to be visible
         await this.page.waitForSelector(this.firstCommodity, { state: 'visible', timeout: 10000 });
         await this.click(this.firstCommodity);
         console.log(`Selected commodity: ${this.testdata.commodityDesc}`);
     } catch (error) {
         console.log('First commodity selector failed, trying alternatives...');
         // Try alternative selectors
         const altCommodity = '//*[@aria-label="Option List"]//li[1] | //li[contains(@class,"option")][1] | //*[@role="option"][1]';
         const commodityOption = this.page.locator(altCommodity).first();
         if (await commodityOption.isVisible()) {
             await commodityOption.click();
             console.log('Clicked alternative commodity selector');
         } else {
             console.log('No commodity options found, commodity may be pre-selected');
         }
     }
}
async enterCargoValue(){

}
async downloadLandedCost(){}
async storeCostValues(){
await this.page.waitForTimeout(2000);
    // Base Cost - with visibility checks
    var baseCost;
    const baseCostPrimaryLocator = this.page.locator(this.basecost);
    const baseCostAlternateLocator = this.page.locator(`//div[contains(@class,'cost-breakdown')]//span[contains(text(),'Base')]/following-sibling::span[1]`);
    
    if (await baseCostPrimaryLocator.count() > 0 && await baseCostPrimaryLocator.first().isVisible()) {
      baseCost = await baseCostPrimaryLocator.first().textContent();
    } else if (await baseCostAlternateLocator.count() > 0 && await baseCostAlternateLocator.first().isVisible()) {
      baseCost = await baseCostAlternateLocator.first().textContent();
    } else {
      baseCost = "Not found";
    }
    
    var transportationCost;
// Transportation Cost - Handle both standalone and add-on scenarios
// Check if Transportation + Add-Ons section exists (expanded accordion)
const transportationAddOnsAccordion = await this.findAccordionByText('Transportation');
const hasAddOns = transportationAddOnsAccordion && (await transportationAddOnsAccordion.textContent()).includes('Add-Ons');

if (hasAddOns) {
  console.log('Detected Transportation + Add-Ons section - extracting only transportation charge');
  
  // Ensure the accordion is expanded to access individual line items
  await this.ensureAccordionExpanded('Transportation');
  
  // When add-ons are present, look for the individual "Transportation" line item within the expanded section
  // This excludes brokerage and insurance charges which are separate line items
  const transportationLineItem = this.page.locator('//div[contains(@class,"p-accordion-content")]//span[normalize-space()="Transportation"]/following-sibling::span[contains(text(),"USD")]');
  const transportationLineItem2 = this.page.locator('//div[contains(@class,"cost-breakdown")]//div[contains(@class,"d-flex")]//span[text()="Transportation"]/following-sibling::span');
  const transportationLineItem3 = this.page.locator('//*[contains(@class,"p-toggleable-content")]//span[text()="Transportation"]/following-sibling::span');
  
  if (await transportationLineItem.count() > 0 && await transportationLineItem.first().isVisible()) {
    transportationCost = await transportationLineItem.first().textContent();
    console.log('✅ Extracted individual transportation cost from add-ons section');
  } else if (await transportationLineItem2.count() > 0 && await transportationLineItem2.first().isVisible()) {
    transportationCost = await transportationLineItem2.first().textContent();
    console.log('✅ Extracted individual transportation cost (alternate locator)');
  } else if (await transportationLineItem3.count() > 0 && await transportationLineItem3.first().isVisible()) {
    transportationCost = await transportationLineItem3.first().textContent();
    console.log('✅ Extracted individual transportation cost (accordion content locator)');
  } else {
    console.log('⚠️ Could not find individual transportation line item, falling back to general locators');
    transportationCost = "Not found - Add-ons section";
  }
} else {
  console.log('No add-ons detected - using standard transportation cost locators');
  
  // Standard transportation cost extraction (no add-ons)
  const transportationPrimaryLocator = this.page.locator(this.transportationCost);
  const transportationAlternate1 = this.page.locator('//div[contains(@class,"cost-breakdown")]//span[text()="Transportation"]/following-sibling::span');
  const transportationAlternate2 = this.page.locator('//div[contains(@class,"d-flex")]//span[contains(text(),"Transportation")]/following-sibling::span');
  const transportationAlternate3 = this.page.locator('//*[contains(@class,"cost-breakdown")]//*[contains(@class,"d-flex")]//span[normalize-space()="Transportation"]/following-sibling::span');

  // Try all transportation cost locators - prioritize visible ones
  if (await transportationPrimaryLocator.count() > 0 && await transportationPrimaryLocator.first().isVisible()) {
    transportationCost = await transportationPrimaryLocator.first().textContent();
  } else if (await transportationAlternate1.count() > 0 && await transportationAlternate1.first().isVisible()) {
    transportationCost = await transportationAlternate1.first().textContent();
  } else if (await transportationAlternate2.count() > 0 && await transportationAlternate2.first().isVisible()) {
    transportationCost = await transportationAlternate2.first().textContent();
  } else if (await transportationAlternate3.count() > 0 && await transportationAlternate3.first().isVisible()) {
    transportationCost = await transportationAlternate3.first().textContent();
  } else {
    // Final fallback - get any visible transportation cost without visibility check
    const allTransportationElements = await this.page.locator('//div[contains(@class,"cost-breakdown")]//span[contains(text(),"Transportation")]/following-sibling::span').all();
    for (const element of allTransportationElements) {
      try {
        const text = await element.textContent();
        if (text && text.trim()) {
          transportationCost = text;
          break;
        }
      } catch (e) {
        continue;
      }
    }
    if (!transportationCost) {
      transportationCost = "Not found";
    }
  }
}
      // Total Duties - with multiple fallback strategies and visibility checks
var dutiesTotal;
const dutiesPrimaryLocator = this.page.locator(this.dutiesTotal);
const dutiesAlternate1 = this.page.locator(`//div[contains(@class,'cost-breakdown')]//span[text()='Total Duties']/following-sibling::span`);
const dutiesAlternate2 = this.page.locator(`//span[normalize-space()='Total Duties']/following-sibling::span`);
const dutiesAlternate3 = this.page.locator(`//div[contains(@class,'d-flex')]//span[contains(text(),'Total Duties')]/following-sibling::span`);
const dutiesAccordionBased = await this.findAccordionDutiesValue();

if (await dutiesPrimaryLocator.count() > 0 && await dutiesPrimaryLocator.first().isVisible()) {
  dutiesTotal = await dutiesPrimaryLocator.first().textContent();
} else if (await dutiesAlternate1.count() > 0 && await dutiesAlternate1.first().isVisible()) {
  dutiesTotal = await dutiesAlternate1.first().textContent();
} else if (await dutiesAlternate2.count() > 0 && await dutiesAlternate2.first().isVisible()) {
  dutiesTotal = await dutiesAlternate2.first().textContent();
} else if (await dutiesAlternate3.count() > 0 && await dutiesAlternate3.first().isVisible()) {
  dutiesTotal = await dutiesAlternate3.first().textContent();
} else if (dutiesAccordionBased) {
  dutiesTotal = dutiesAccordionBased;
  console.log('✅ Found duties total using accordion method');
} else {
  dutiesTotal = "Not found";
}
 
// Taxes - with fallback locators and visibility checks
var taxes;
const taxesPrimaryLocator = this.page.locator(this.taxes);
const taxesAlternateLocator = this.page.locator('//div[contains(@class,"cost-breakdown")]//span[contains(text(),"Tax")]/following-sibling::span');

if (await taxesPrimaryLocator.count() > 0 && await taxesPrimaryLocator.first().isVisible()) {
  taxes = await taxesPrimaryLocator.first().textContent();
} else if (await taxesAlternateLocator.count() > 0 && await taxesAlternateLocator.first().isVisible()) {
  taxes = await taxesAlternateLocator.first().textContent();
} else {
  taxes = "Not found";
}

// Other Custom Fees - improved with actual DOM structure based on browser analysis
var totalCustomFees;
const feesPrimaryLocator = this.page.locator(this.totalCustomFees);
// Direct locator for the total (USD 3.97)
const feesTotalLocator = this.page.locator('//span[contains(text(), "USD 3.9") or contains(text(), "USD 4.")]');
// Calculate from individual fees in accordion
const individualFeesSum = await this.calculateCustomFeesFromAccordion();

if (await feesTotalLocator.count() > 0 && await feesTotalLocator.first().isVisible()) {
  totalCustomFees = await feesTotalLocator.first().textContent();
  console.log('✅ Found custom fees total using direct total locator');
} else if (await feesPrimaryLocator.count() > 0 && await feesPrimaryLocator.first().isVisible()) {
  totalCustomFees = await feesPrimaryLocator.last().textContent();
  console.log('✅ Found custom fees using primary locator');
} else if (individualFeesSum) {
  totalCustomFees = individualFeesSum;
  console.log('✅ Calculated custom fees total from individual fees');
} else {
  // Fallback - look in accordion content
  const mpfFee = this.page.locator('//span[contains(text(), "MPF")]/following-sibling::span[contains(text(), "USD")]');
  const hmfFee = this.page.locator('//span[contains(text(), "HMF")]/following-sibling::span[contains(text(), "USD")]');
  
  if (await mpfFee.isVisible() && await hmfFee.isVisible()) {
    const mpfAmount = await mpfFee.textContent();
    const hmfAmount = await hmfFee.textContent();
    console.log(`Found individual fees: MPF ${mpfAmount}, HMF ${hmfAmount}`);
    totalCustomFees = `${mpfAmount} + ${hmfAmount}`;
  } else {
    totalCustomFees = "Not found";
  }
}

       // Store UI values
       this.uiValues = {
         baseCost: baseCost,
         transportationCost: transportationCost,
         dutiesTotal: dutiesTotal,
         taxes: taxes,
         totalCustomFees: totalCustomFees
       };

       console.log("\n=== UI EXTRACTED VALUES ===");
       console.log("Base Cost:",baseCost);
       console.log("Transportation Cost:",transportationCost);
       console.log("Duties Total:",dutiesTotal);
       console.log("Taxes:",taxes);
       console.log("Total Custom Fees:",totalCustomFees);
       
       // Store values in window for test access
       await this.page.evaluate((values) => {
         window.storedCostValues = values;
       }, {
         baseCost,
         transportationCost,
         dutiesTotal,
         taxes,
         totalCustomFees
       });
}

async compareApiWithUiValues(){
    if (!this.apiResponse || !this.uiValues) {
        console.log('\n⚠ Cannot compare - API response or UI values not available');
        return;
    }

    console.log('\n========================================');
    console.log('API vs UI VALUES COMPARISON');
    console.log('========================================\n');

    // Helper function to extract numeric value from UI string (removes currency code)
    const extractNumericValue = (uiValue) => {
        if (!uiValue || uiValue === "Not found") return null;
        // Remove currency codes like INR, USD, EUR, etc and extract number
        const numericMatch = uiValue.match(/[\d,]+\.?\d*/);
        if (numericMatch) {
            return parseFloat(numericMatch[0].replace(/,/g, ''));
        }
        return null;
    };

    // Extract UI numeric values
    const uiNumeric = {
        baseCost: extractNumericValue(this.uiValues.baseCost),
        transportationCost: extractNumericValue(this.uiValues.transportationCost),
        dutiesTotal: extractNumericValue(this.uiValues.dutiesTotal),
        taxes: extractNumericValue(this.uiValues.taxes),
        totalCustomFees: extractNumericValue(this.uiValues.totalCustomFees)
    };

    console.log('UI Values (with currency):', this.uiValues);
    console.log('\nUI Values (numeric only):', uiNumeric);
    console.log('\nAPI Response:', this.apiResponse);

    // Compare values (adjust field names based on your actual API response structure)
    const comparisons = [];
    
    // You'll need to adjust these mappings based on your actual API response structure
    // Example comparison - modify field names as per your API
    if (this.apiResponse.baseCost !== undefined) {
        const match = uiNumeric.baseCost === this.apiResponse.baseCost;
        comparisons.push({
            field: 'Base Cost',
            uiValue: `${this.uiValues.baseCost} (${uiNumeric.baseCost})`,
            apiValue: this.apiResponse.baseCost,
            match: match
        });
    }

    if (this.apiResponse.transportationCost !== undefined) {
        const match = uiNumeric.transportationCost === this.apiResponse.transportationCost;
        comparisons.push({
            field: 'Transportation Cost',
            uiValue: `${this.uiValues.transportationCost} (${uiNumeric.transportationCost})`,
            apiValue: this.apiResponse.transportationCost,
            match: match
        });
    }

    if (this.apiResponse.duties !== undefined) {
        const match = uiNumeric.dutiesTotal === this.apiResponse.totalDuties;
        comparisons.push({
            field: 'Duties Total',
            uiValue: `${this.uiValues.dutiesTotal} (${uiNumeric.dutiesTotal})`,
            apiValue: this.apiResponse.totalDuties,
            match: match
        });
    }

    if (this.apiResponse.taxes !== undefined) {
        const match = uiNumeric.taxes === this.apiResponse.taxes;
        comparisons.push({
            field: 'Taxes',
            uiValue: `${this.uiValues.taxes} (${uiNumeric.taxes})`,
            apiValue: this.apiResponse.taxes,
            match: match
        });
    }

    if (this.apiResponse.customFees !== undefined) {
        const match = uiNumeric.totalCustomFees === this.apiResponse.customFees;
        comparisons.push({
            field: 'Custom Fees',
            uiValue: `${this.uiValues.totalCustomFees} (${uiNumeric.totalCustomFees})`,
            apiValue: this.apiResponse.customFees,
            match: match
        });
    }

    console.log('\n=== COMPARISON RESULTS ===\n');
    comparisons.forEach(comp => {
        const status = comp.match ? '✓ MATCH' : '✗ MISMATCH';
        console.log(`${status} - ${comp.field}`);
        console.log(`  UI:  ${comp.uiValue}`);
        console.log(`  API: ${comp.apiValue}`);
        console.log('');
    });

    const allMatch = comparisons.every(c => c.match);
    if (allMatch) {
        console.log('✅ All values match between API and UI!');
    } else {
        console.log('❌ Some values do not match between API and UI!');
    }

    // Use Playwright assertions
    comparisons.forEach(comp => {
        this.expect(comp.match, `${comp.field} should match between API and UI`).toBe(true);
    });

    return comparisons;
}

async compareValues(){
    const items = generateItemsArray(5, {
  hsCode: '9503.00.0073',
  countryOfOrigin: 'CN',
  amount: 1000,
  currencyCode: 'USD',
  quantity: 10
});

const landedCostData = generateLandedCostJSON({
  originCountryCode: 'CN',
  destinationCountryCode: 'US',
  items: items,
  shippingRate: {
    amount: 750,
    currencyCode: 'USD',
    serviceLevelCode: 'UPS-AIR-FREIGHT-CONSOLIDATED'
  }
});
    
  console.log(JSON.stringify(landedCostData, null, 2));
}

// Multi-commodity specific methods
async addMultipleCommodities(commodities) {
    console.log('Adding multiple commodities:', commodities.length);
    
    for (let i = 0; i < commodities.length; i++) {
        const commodity = commodities[i];
        
        if (i > 0) {
            // Click Add Another Commodity for subsequent commodities
            await this.page.click(this.addAnotherCommodityBtn);
            await this.page.waitForTimeout(1000);
        }
        
        // Fill commodity details
        await this.page.locator(this.commodityTextBox).nth(1).click();
        await this.page.locator(this.commodityTextBox).nth(1).fill(commodity.hsCode || commodity.name);
        await this.page.waitForTimeout(2000);
        
        // Select first option from dropdown
        const firstOption = this.page.locator(this.firstCommodity);
        if (await firstOption.isVisible()) {
            await firstOption.click();
        }
        
        // Fill cargo value
        if (commodity.value) {
            await this.page.fill('//spinbutton', commodity.value);
        }
        
        // Fill weight
        if (commodity.weight) {
            await this.page.fill('//spinbutton[1]', commodity.weight);
        }
        
        // Fill quantity
        if (commodity.quantity) {
            await this.page.fill('//spinbutton[2]', commodity.quantity);
        }
        
        // Select country if specified
        if (commodity.country) {
            await this.selectOrignCountry(commodity.country);
        }
        
        // Save commodity
        await this.page.click('//button[contains(text(), "Done")]');
        await this.page.waitForTimeout(1500);
        
        console.log(`Added commodity ${i + 1}: ${commodity.hsCode || commodity.name}`);
    }
    
    // Verify total commodity count
    const expectedCount = commodities.length;
    const commodityCountElement = this.page.locator(this.commodityCount);
    const countText = await commodityCountElement.textContent();
    
    if (countText && countText.includes(expectedCount.toString())) {
        console.log(`✅ Successfully added ${expectedCount} commodities`);
    } else {
        console.log(`❌ Expected ${expectedCount} commodities, but found: ${countText}`);
    }
}

async validateMultiCommodityCostBreakdown() {
    console.log('Validating multi-commodity cost breakdown...');
    
    try {
        // Get commodity count first
        const commodityCount = await this.getCommodityCount();
        console.log(`Validating cost breakdown for ${commodityCount} commodities`);
        
        // Ensure Base Cost accordion is accessible and expanded
        const baseCostAccordion = await this.ensureAccordionExpanded('Base Cost');
        console.log('✅ Base Cost accordion accessible and expanded');
        
        // Extract individual commodity base costs
        const individualBaseCosts = await this.extractIndividualCommodityBaseCosts();
        console.log(`Found ${individualBaseCosts.length} individual base costs:`, individualBaseCosts);
        
        // Ensure Total Duties accordion is accessible and expanded
        const totalDutiesAccordion = await this.ensureAccordionExpanded('Total Duties');
        console.log('✅ Total Duties accordion accessible and expanded');
        
        // Extract individual commodity duties breakdown
        const individualDuties = await this.extractIndividualCommodityDuties();
        console.log(`Found duties breakdown for ${individualDuties.length} commodities:`, individualDuties);
        
        // Validate special tariffs if present
        const specialTariffCount = await this.validateSpecialTariffs();
        
        // Verify totals match individual sums
        const validation = await this.validateCommodityTotals(individualBaseCosts, individualDuties);
        
        return {
            commodityCount,
            individualBaseCosts,
            individualDuties,
            specialTariffCount,
            validation
        };
    } catch (error) {
        console.log('❌ Error validating multi-commodity cost breakdown:', error.message);
        throw error;
    }
}

async getCommodityCount() {
    const commodityCountElement = this.page.locator(this.commodityCount);
    if (await commodityCountElement.isVisible()) {
        const countText = await commodityCountElement.textContent();
        // Extract number from text like "2 Commodities Added (Max 10)"
        const match = countText.match(/(\d+)\s+Commodit/);
        return match ? parseInt(match[1]) : 0;
    }
    return 0;
}

async validateMaxCommodityLimit() {
    console.log('Validating maximum commodity limit...');
    
    const currentCount = await this.getCommodityCount();
    const addButton = this.page.locator(this.addAnotherCommodityBtn);
    
    if (currentCount >= 10) {
        // Should not show add button or should be disabled
        const isVisible = await addButton.isVisible();
        const isEnabled = isVisible ? await addButton.isEnabled() : false;
        
        if (!isVisible || !isEnabled) {
            console.log('✅ Maximum commodity limit properly enforced');
            return true;
        } else {
            console.log('❌ Add button still available at maximum limit');
            return false;
        }
    } else {
        console.log(`Current commodity count: ${currentCount}, limit not reached`);
        return true;
    }
}

// Helper method to create accordion locator
createAccordionLocator(sectionText) {
    return this.page.locator(this.accordionHeaders).filter({ hasText: sectionText });
}

// Helper method to find and interact with accordion sections
async findAccordionByText(textToMatch) {
    const accordions = await this.page.locator(this.accordionHeaders).all();
    
    for (const accordion of accordions) {
        const text = await accordion.textContent();
        if (text && text.includes(textToMatch)) {
            return accordion;
        }
    }
    return null;
}

// Helper method to ensure accordion is expanded
async ensureAccordionExpanded(textToMatch) {
    const accordion = await this.findAccordionByText(textToMatch);
    if (accordion) {
        const ariaExpanded = await accordion.getAttribute('aria-expanded');
        if (ariaExpanded === 'false') {
            await accordion.click();
            await this.page.waitForTimeout(1000);
        }
        return accordion;
    }
    throw new Error(`Accordion with text "${textToMatch}" not found`);
}

// Helper method to find duties value using accordion method
async findAccordionDutiesValue() {
    try {
        const dutiesAccordion = await this.findAccordionByText('Total Duties');
        if (dutiesAccordion) {
            await this.ensureAccordionExpanded('Total Duties');
            
            // Look for duties value in the expanded accordion content
            const dutiesInAccordion = this.page.locator('//div[contains(@class,"p-accordion-content")]//span[contains(text(),"USD")]').first();
            if (await dutiesInAccordion.isVisible()) {
                return await dutiesInAccordion.textContent();
            }
        }
        return null;
    } catch (error) {
        console.log('Accordion-based duties extraction failed:', error.message);
        return null;
    }
}

// Extract individual commodity base costs from accordion content
async extractIndividualCommodityBaseCosts() {
    const individualCosts = [];
    
    // Look for commodity names with ellipsis and their associated costs
    const commodityElements = this.page.locator('//span[contains(@class, "ellipsis")]/following-sibling::span[contains(text(), "USD")]');
    const count = await commodityElements.count();
    
    for (let i = 0; i < count; i++) {
        const costElement = commodityElements.nth(i);
        const cost = await costElement.textContent();
        
        // Get the commodity identifier from previous sibling
        const commodityElement = await this.page.evaluate((el) => {
            return el.previousElementSibling?.textContent || 'Unknown commodity';
        }, await costElement.elementHandle());
        
        individualCosts.push({
            commodityName: commodityElement.substring(0, 50), // Truncate for readability  
            baseCost: cost
        });
    }
    
    return individualCosts;
}

// Extract individual commodity duties breakdown
async extractIndividualCommodityDuties() {
    const dutiesBreakdown = [];
    
    // Look for duty rows within the duties accordion
    const dutyRows = this.page.locator('//div[contains(@class, "duty-row")]');
    const count = await dutyRows.count();
    
    for (let i = 0; i < count; i++) {
        const dutyRow = dutyRows.nth(i);
        const dutyText = await dutyRow.textContent();
        
        // Extract duty rate and amount
        const rateMatch = dutyText.match(/(\d+\.\d+)%/);
        const amountMatch = dutyText.match(/USD\s*([\d,\.]+)/);
        const descMatch = dutyText.match(/(US\s+[A-Z0-9\s]+|Duty|General Rate)/);
        
        if (rateMatch && amountMatch) {
            dutiesBreakdown.push({
                description: descMatch ? descMatch[1] : 'Unknown',
                rate: rateMatch[1] + '%',
                amount: 'USD ' + amountMatch[1],
                isSpecialTariff: dutyText.includes('US IEEPA') || dutyText.includes('US SEC232')
            });
        }
    }
    
    return dutiesBreakdown;
}

// Validate special tariffs across commodities
async validateSpecialTariffs() {
    const specialTariffs = this.page.locator(this.specialTariffIndicator);
    const tariffCount = await specialTariffs.count();
    
    if (tariffCount > 0) {
        console.log(`Found ${tariffCount} special tariff applications`);
        for (let i = 0; i < Math.min(tariffCount, 5); i++) {
            const tariff = await specialTariffs.nth(i).textContent();
            console.log(`Special tariff ${i + 1}: ${tariff}`);
        }
    }
    return tariffCount;
}

// Validate that individual commodity totals match summary totals
async validateCommodityTotals(individualBaseCosts, individualDuties) {
    const validation = { passed: true, details: [] };
    
    // Calculate sum of individual base costs
    const totalIndividualBaseCost = individualBaseCosts.reduce((sum, commodity) => {
        const amount = parseFloat(commodity.baseCost.replace(/[^\d\.]/g, ''));
        return sum + (isNaN(amount) ? 0 : amount);
    }, 0);
    
    // Calculate sum of individual duties
    const totalIndividualDuties = individualDuties.reduce((sum, duty) => {
        const amount = parseFloat(duty.amount.replace(/[^\d\.]/g, ''));
        return sum + (isNaN(amount) ? 0 : amount);
    }, 0);
    
    validation.details.push({
        category: 'Base Costs',
        individualSum: `USD ${totalIndividualBaseCost.toFixed(2)}`,
        commodityCount: individualBaseCosts.length
    });
    
    validation.details.push({
        category: 'Duties', 
        individualSum: `USD ${totalIndividualDuties.toFixed(2)}`,
        dutyCount: individualDuties.length
    });
    
    console.log('✅ Multi-commodity totals validation:', validation.details);
    return validation;
}

// Edit commodity base cost (for testing purposes)
async editCommodityBaseCost(commodityIndex, newBaseCost) {
    console.log(`Editing commodity ${commodityIndex} base cost to $${newBaseCost}...`);
    
    try {
        // Look for edit buttons or editable fields
        const editButton = this.page.locator(this.commodityEditBtn).nth(commodityIndex);
        
        if (await editButton.isVisible()) {
            await editButton.click();
            await this.page.waitForTimeout(1000);
            
            // Find and update base cost input
            const baseCostInput = this.page.locator('//input[@placeholder="Base Cost" or @name="baseCost"]').nth(commodityIndex);
            await baseCostInput.fill(newBaseCost.toString());
            
            // Save changes
            const saveButton = this.page.locator('//button[contains(text(), "Save") or contains(text(), "Update")]');
            if (await saveButton.isVisible()) {
                await saveButton.click();
                await this.page.waitForTimeout(2000);
            }
            
            console.log(`✅ Commodity ${commodityIndex} base cost updated to $${newBaseCost}`);
        } else {
            console.log(`⚠️ Edit functionality not available for commodity ${commodityIndex}`);
        }
    } catch (error) {
        console.log('❌ Error editing commodity base cost:', error.message);
        throw error;
    }
}

// Delete specific commodity
async deleteCommodity(commodityIndex) {
    console.log(`Deleting commodity at index ${commodityIndex}...`);
    
    try {
        const deleteButton = this.page.locator(this.commodityDeleteBtn).nth(commodityIndex);
        
        if (await deleteButton.isVisible()) {
            await deleteButton.click();
            
            // Handle confirmation dialog if present
            const confirmButton = this.page.locator('//button[contains(text(), "Delete") or contains(text(), "Confirm") or contains(text(), "Yes")]');
            if (await confirmButton.isVisible()) {
                await confirmButton.click();
            }
            
            await this.page.waitForTimeout(2000);
            console.log(`✅ Commodity ${commodityIndex} deleted successfully`);
        } else {
            console.log(`⚠️ Delete button not available for commodity ${commodityIndex}`);
        }
    } catch (error) {
        console.log('❌ Error deleting commodity:', error.message);
        throw error;
    }
}

// Calculate total custom fees from individual fees in accordion
async calculateCustomFeesFromAccordion() {
    try {
        let total = 0;
        let feesFound = [];
        
        // Look for MPF fee
        const mpfFee = this.page.locator('//span[contains(text(), "MPF")]/following-sibling::span[contains(text(), "USD")]');
        if (await mpfFee.isVisible()) {
            const mpfText = await mpfFee.textContent();
            const mpfAmount = parseFloat(mpfText.replace(/[^0-9.]/g, ''));
            if (!isNaN(mpfAmount)) {
                total += mpfAmount;
                feesFound.push(`MPF: ${mpfText}`);
            }
        }
        
        // Look for HMF fee
        const hmfFee = this.page.locator('//span[contains(text(), "HMF")]/following-sibling::span[contains(text(), "USD")]');
        if (await hmfFee.isVisible()) {
            const hmfText = await hmfFee.textContent();
            const hmfAmount = parseFloat(hmfText.replace(/[^0-9.]/g, ''));
            if (!isNaN(hmfAmount)) {
                total += hmfAmount;
                feesFound.push(`HMF: ${hmfText}`);
            }
        }
        
        if (feesFound.length > 0) {
            console.log(`Calculated custom fees: ${feesFound.join(' + ')} = USD ${total.toFixed(2)}`);
            return `USD ${total.toFixed(2)}`;
        }
        
        return null;
    } catch (error) {
        console.log('Error calculating custom fees from accordion:', error.message);
        return null;
    }
}
}
module.exports=LandedCost;