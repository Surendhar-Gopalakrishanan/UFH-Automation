const { test, expect } = require('@playwright/test');

test.describe('UPS Forwarding Hub - Air Quote Creation', () => {
  test('Create an air freight quote', async ({ page }) => {
    // Navigate to UPS Forwarding Hub
    await page.goto('https://scsappsuat.ups.com');
    
    // Wait for page to load
    await page.waitForTimeout(3000);
    
    // Click on Air Freight "Get a Quote" button
    await page.locator('#air').getByRole('button', { name: 'Get a Quote' }).click();
    await page.waitForTimeout(1000);
    
    // Step 1: Enter Route - Origin
    await page.getByRole('button', { name: 'Enter a Location' }).first().click();
    await page.waitForTimeout(500);
    
    // Select origin country
    await page.locator('#fromCountry').fill('United States');
    await page.waitForTimeout(1000);
    await page.getByRole('option', { name: 'United States Of America' }).click();
    
    // Enter origin zip code
    await page.locator('upsgff-source-address-selection').filter({ hasText: 'Ship From Country/' })
      .getByLabel('Enter City, State or Zip Code').fill('10001');
    await page.waitForTimeout(2000);
    await page.getByRole('option', { name: /NEW YORK/ }).first().click();
    
    // Step 1: Enter Route - Destination
    await page.getByRole('button', { name: 'Enter a Location' }).click();
    await page.waitForTimeout(1000);
    
    // Select destination country
    await page.getByRole('option', { name: 'United States Of America' }).click();
    
    // Enter destination zip code
    await page.locator('ups-gff-source-type-selection').filter({ hasText: 'Log In UPS Delivers To' })
      .getByLabel('Enter City, State or Zip Code').fill('90001');
    await page.waitForTimeout(2000);
    await page.getByRole('option', { name: 'LOS ANGELES, CA' }).click();
    
    // Continue to Step 2: Terms
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(2000);
    
    // Step 2: Payment Terms (Prepaid is selected by default)
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(2000);
    
    // Step 3: Cargo Details
    // Fill commodity description
    await page.locator('#comDesc').fill('General');
    await page.waitForTimeout(2000);
    await page.locator('[role="option"]').first().click();
    
    // Fill cargo value
    await page.locator('#cargoValue').fill('10000');
    
    // Fill cargo dimensions and weight
    await page.locator('#inputPieces0').fill('10');
    await page.locator('#inputWeightPerPiece0').fill('50');
    await page.locator('#inputLength0').fill('40');
    await page.locator('#inputWidth0').fill('30');
    await page.locator('#inputHeight0').fill('30');
    await page.waitForTimeout(1000);
    
    // Continue to Step 4: Hazmat
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(2000);
    
    // Step 4: Select General Cargo (no hazmat)
    await page.locator('label[for*="general_cargo"]').click();
    await page.waitForTimeout(1000);
    
    // Submit the quote
    await page.locator('button:has-text("Submit")').click();
    await page.waitForTimeout(5000);
    
    // Verify we're on the results page
    const pageTitle = await page.title();
    expect(pageTitle).toContain('UPS Forwarding Hub');
    
    // Check for quote results or instant rate unavailable message
    const hasResults = await page.locator('text=Instant Rate, text=Quote, text=Edit Shipment').first().isVisible();
    expect(hasResults).toBeTruthy();
  });
});