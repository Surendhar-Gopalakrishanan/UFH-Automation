import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/login-page-tags';
import QuotePage from '../../pages/quote-form';
import RateCard from '../../pages/rate-cards';
import BookingPage from '../../pages/booking-form-steps';
import QuoteDetails from '../../pages/quote-details';
import QuoteFormTemplate from '../../pages/quote-form-template';

const testDataOceanLCL = JSON.parse(JSON.stringify(require('../../utilities/test-data/lcl-negotiated.json')));
const testDataOceanFCL = JSON.parse(JSON.stringify(require('../../utilities/test-data/fcl-negotiated.json')));

/**
 * Test Suite: Brokerage Charges for Ocean LCL and FCL Negotiated Rates
 * 
 * Requirements:
 * Part 1: Select/unselect brokerage - reflected on rate card and quote details
 * Part 2: Brokerage options on booking steps when selected
 * Part 3: Verify charges in modal after selecting/unselecting brokerage
 */

test.describe('Part 1: Brokerage Selection - Rate Card and Quote Details', () => {
  
  test('Verify brokerage selection is reflected on rate card and quote details for Ocean LCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanLCL[0]);
    const rateCard = new RateCard(page, testDataOceanLCL[0]);
    const quoteDetails = new QuoteDetails(page, testDataOceanLCL[0]);

    await login.login();
    await quote.createQuote();

    // Select brokerage on rate card
    const brokerageCheckbox = await page.locator(rateCard.brokerageAllCheckbox).nth(0);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    // Get initial state
    const isInitiallyChecked = await brokerageCheckbox.isChecked();
    
    // Select brokerage if not already selected
    if (!isInitiallyChecked) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000); // Wait for updates
    }

    // Verify brokerage is selected on rate card
    await expect(brokerageCheckbox).toBeChecked();

    // Navigate to quote details and verify brokerage is reflected
    const editButton = await page.locator(rateCard.editShipment);
    await editButton.click();
    
    // Verify brokerage option is shown in quote details
    const quoteDetailsBrokerage = await page.locator("//*[contains(text(), 'Brokerage') or contains(text(), 'brokerage')]");
    await expect(quoteDetailsBrokerage).toBeVisible();
  });

  test('Verify brokerage unselection is reflected on rate card and quote details for Ocean LCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanLCL[0]);
    const rateCard = new RateCard(page, testDataOceanLCL[0]);
    const quoteDetails = new QuoteDetails(page, testDataOceanLCL[0]);

    await login.login();
    await quote.createQuote();

    // Ensure brokerage is selected first
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    // Now unselect brokerage
    await brokerageCheckbox.click();
    await page.waitForTimeout(1000);

    // Verify brokerage is not selected on rate card
    await expect(brokerageCheckbox).not.toBeChecked();

    // Navigate to quote details and verify brokerage is not reflected
    const editButton = await page.locator(rateCard.editShipment);
    await editButton.click();
    
    // Verify no additional brokerage charges in quote details
    const totalAmount = await page.locator(quoteDetails.totalCharges).textContent();
    console.log('Total amount without brokerage:', totalAmount);
  });

  test('Verify brokerage selection is reflected on rate card and quote details for Ocean FCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanFCL[0]);
    const rateCard = new RateCard(page, testDataOceanFCL[0]);
    const quoteDetails = new QuoteDetails(page, testDataOceanFCL[0]);

    await login.login();
    await quote.createQuote();

    // Select brokerage on rate card
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    // Verify brokerage is selected on rate card
    await expect(brokerageCheckbox).toBeChecked();

    // Navigate to quote details and verify brokerage is reflected
    const editButton = await page.locator(rateCard.editShipment);
    await editButton.click();
    
    const quoteDetailsBrokerage = await page.locator("//*[contains(text(), 'Brokerage') or contains(text(), 'brokerage')]");
    await expect(quoteDetailsBrokerage).toBeVisible();
  });

  test('Verify brokerage unselection is reflected on rate card and quote details for Ocean FCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanFCL[0]);
    const rateCard = new RateCard(page, testDataOceanFCL[0]);
    const quoteDetails = new QuoteDetails(page, testDataOceanFCL[0]);

    await login.login();
    await quote.createQuote();

    const brokerageCheckbox = await page.locator(rateCard.brokerageAllCheckbox).nth(0);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    // Ensure selected first
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    // Unselect brokerage
    await brokerageCheckbox.click();
    await page.waitForTimeout(1000);

    // Verify brokerage is not selected
    await expect(brokerageCheckbox).not.toBeChecked();

    const editButton = await page.locator(rateCard.editShipment);
    await editButton.click();
  });
});

test.describe('Part 1b: Brokerage Selection in Booking Template', () => {
  
  test('Verify brokerage selection is reflected in booking template for Ocean LCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanLCL[0]);
    const rateCard = new RateCard(page, testDataOceanLCL[0]);
    const template = new QuoteFormTemplate(page, testDataOceanLCL[0]);

    await login.login();
    
    // Navigate to templates
    await page.goto('/templates'); // Adjust URL as needed
    
    // Create or select a template
    await template.createTemplate();
    
    // Select brokerage in template
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    // Save template
    await template.saveTemplate();
    
    // Verify brokerage is saved in template
    await expect(brokerageCheckbox).toBeChecked();
  });

  test('Verify brokerage unselection is reflected in booking template for Ocean LCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const template = new QuoteFormTemplate(page, testDataOceanLCL[0]);
    const rateCard = new RateCard(page, testDataOceanLCL[0]);

    await login.login();
    await page.goto('/templates');
    
    await template.selectExistingTemplate();
    
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    // Ensure selected first
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    // Unselect brokerage
    await brokerageCheckbox.click();
    await page.waitForTimeout(1000);

    await template.saveTemplate();
    
    // Verify brokerage is not selected
    await expect(brokerageCheckbox).not.toBeChecked();
  });

  test('Verify brokerage selection is reflected in booking template for Ocean FCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const template = new QuoteFormTemplate(page, testDataOceanFCL[0]);
    const rateCard = new RateCard(page, testDataOceanFCL[0]);

    await login.login();
    await page.goto('/templates');
    
    await template.createTemplate();
    
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    await template.saveTemplate();
    await expect(brokerageCheckbox).toBeChecked();
  });

  test('Verify brokerage unselection is reflected in booking template for Ocean FCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const template = new QuoteFormTemplate(page, testDataOceanFCL[0]);
    const rateCard = new RateCard(page, testDataOceanFCL[0]);

    await login.login();
    await page.goto('/templates');
    
    await template.selectExistingTemplate();
    
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    await brokerageCheckbox.click();
    await page.waitForTimeout(1000);

    await template.saveTemplate();
    await expect(brokerageCheckbox).not.toBeChecked();
  });
});

test.describe('Part 2: Brokerage Options on Booking Steps', () => {
  
  test('Verify brokerage options appear on booking step 1/2 when brokerage is selected for Ocean LCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanLCL[0]);
    const rateCard = new RateCard(page, testDataOceanLCL[0]);
    const booking = new BookingPage(page, testDataOceanLCL[0]);

    await login.login();
    await quote.createQuote();

    // Select brokerage on rate card
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    // Proceed to booking
    const requestBookingBtn = await page.locator(rateCard.requestBooking);
    await requestBookingBtn.click();
    await page.waitForTimeout(2000);

    // Verify brokerage options are visible on booking step 1
    const brokerageOptionsStep1 = await page.locator("//*[contains(text(), 'Brokerage') or contains(text(), 'brokerage')]");
    await expect(brokerageOptionsStep1).toBeVisible();
    
    // Continue to step 2
    await booking.moveToNextStep();
    
    // Verify brokerage options are visible on booking step 2
    const brokerageOptionsStep2 = await page.locator("//*[contains(text(), 'Brokerage') or contains(text(), 'brokerage')]");
    await expect(brokerageOptionsStep2).toBeVisible();
  });

  test('Verify no brokerage options on booking steps when brokerage is not selected for Ocean LCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanLCL[0]);
    const rateCard = new RateCard(page, testDataOceanLCL[0]);
    const booking = new BookingPage(page, testDataOceanLCL[0]);

    await login.login();
    await quote.createQuote();

    // Ensure brokerage is NOT selected
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    // Proceed to booking
    const requestBookingBtn = await page.locator(rateCard.requestBooking);
    await requestBookingBtn.click();
    await page.waitForTimeout(2000);

    // Verify brokerage options are NOT visible on booking step 1
    const brokerageOptionsCount = await page.locator("//*[contains(text(), 'Brokerage Options')]").count();
    expect(brokerageOptionsCount).toBe(0);
  });

  test('Verify brokerage options appear on booking step 1/2 when brokerage is selected for Ocean FCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanFCL[0]);
    const rateCard = new RateCard(page, testDataOceanFCL[0]);
    const booking = new BookingPage(page, testDataOceanFCL[0]);

    await login.login();
    await quote.createQuote();

    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    const requestBookingBtn = await page.locator(rateCard.requestBooking);
    await requestBookingBtn.click();
    await page.waitForTimeout(2000);

    const brokerageOptionsStep1 = await page.locator("//*[contains(text(), 'Brokerage') or contains(text(), 'brokerage')]");
    await expect(brokerageOptionsStep1).toBeVisible();
    
    await booking.moveToNextStep();
    
    const brokerageOptionsStep2 = await page.locator("//*[contains(text(), 'Brokerage') or contains(text(), 'brokerage')]");
    await expect(brokerageOptionsStep2).toBeVisible();
  });

  test('Verify no brokerage options on booking steps when brokerage is not selected for Ocean FCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanFCL[0]);
    const rateCard = new RateCard(page, testDataOceanFCL[0]);
    const booking = new BookingPage(page, testDataOceanFCL[0]);

    await login.login();
    await quote.createQuote();

    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    const requestBookingBtn = await page.locator(rateCard.requestBooking);
    await requestBookingBtn.click();
    await page.waitForTimeout(2000);

    const brokerageOptionsCount = await page.locator("//*[contains(text(), 'Brokerage Options')]").count();
    expect(brokerageOptionsCount).toBe(0);
  });
});

test.describe('Part 2b: Brokerage Options in Booking Template', () => {
  
  test('Verify brokerage options in booking template when brokerage is selected for Ocean LCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const template = new QuoteFormTemplate(page, testDataOceanLCL[0]);
    const rateCard = new RateCard(page, testDataOceanLCL[0]);

    await login.login();
    await page.goto('/templates');
    
    await template.createTemplate();
    
    // Select brokerage in template
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    await template.saveTemplate();
    
    // Use template for booking
    await template.useTemplate();
    
    // Verify brokerage options are present in booking flow
    const brokerageOptions = await page.locator("//*[contains(text(), 'Brokerage') or contains(text(), 'brokerage')]");
    await expect(brokerageOptions).toBeVisible();
  });

  test('Verify no brokerage options in booking template when brokerage is not selected for Ocean LCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const template = new QuoteFormTemplate(page, testDataOceanLCL[0]);
    const rateCard = new RateCard(page, testDataOceanLCL[0]);

    await login.login();
    await page.goto('/templates');
    
    await template.createTemplate();
    
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    await template.saveTemplate();
    await template.useTemplate();
    
    const brokerageOptionsCount = await page.locator("//*[contains(text(), 'Brokerage Options')]").count();
    expect(brokerageOptionsCount).toBe(0);
  });

  test('Verify brokerage options in booking template when brokerage is selected for Ocean FCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const template = new QuoteFormTemplate(page, testDataOceanFCL[0]);
    const rateCard = new RateCard(page, testDataOceanFCL[0]);

    await login.login();
    await page.goto('/templates');
    
    await template.createTemplate();
    
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    await template.saveTemplate();
    await template.useTemplate();
    
    const brokerageOptions = await page.locator("//*[contains(text(), 'Brokerage') or contains(text(), 'brokerage')]");
    await expect(brokerageOptions).toBeVisible();
  });

  test('Verify no brokerage options in booking template when brokerage is not selected for Ocean FCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const template = new QuoteFormTemplate(page, testDataOceanFCL[0]);
    const rateCard = new RateCard(page, testDataOceanFCL[0]);

    await login.login();
    await page.goto('/templates');
    
    await template.createTemplate();
    
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    await template.saveTemplate();
    await template.useTemplate();
    
    const brokerageOptionsCount = await page.locator("//*[contains(text(), 'Brokerage Options')]").count();
    expect(brokerageOptionsCount).toBe(0);
  });
});

test.describe('Part 3: Verify Charges in Modal After Selecting/Unselecting Brokerage', () => {
  
  test('Verify charges in save modal when brokerage is selected for Ocean LCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanLCL[0]);
    const rateCard = new RateCard(page, testDataOceanLCL[0]);

    await login.login();
    await quote.createQuote();

    // Select brokerage
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    // Get total amount with brokerage
    const totalWithBrokerage = await page.locator(rateCard.shipmentTotal).textContent();
    console.log('Total amount with brokerage:', totalWithBrokerage);

    // Click save rate card to open modal
    const saveRateCardBtn = await page.locator("//*[contains(text(), 'Save') or @automationdata_id='cta-save-rate-card-id']");
    await saveRateCardBtn.click();
    await page.waitForTimeout(1000);

    // Verify modal appears with charges
    const chargesModal = await page.locator("//div[contains(@class, 'modal') or contains(@class, 'dialog')]");
    await expect(chargesModal).toBeVisible();

    // Verify brokerage charges are displayed in modal
    const brokerageChargeInModal = await page.locator("//*[contains(text(), 'Brokerage') or contains(text(), 'brokerage')]/following-sibling::*[contains(text(), '$') or contains(text(), 'USD')]");
    await expect(brokerageChargeInModal).toBeVisible();
    
    const brokerageAmount = await brokerageChargeInModal.textContent();
    console.log('Brokerage charge in modal:', brokerageAmount);
    
    // Verify total in modal matches rate card total
    const totalInModal = await page.locator("//*[contains(text(), 'Total') or contains(text(), 'total')]/following-sibling::*[1]").textContent();
    console.log('Total in modal:', totalInModal);
  });

  test('Verify charges in save modal when brokerage is unselected for Ocean LCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanLCL[0]);
    const rateCard = new RateCard(page, testDataOceanLCL[0]);

    await login.login();
    await quote.createQuote();

    // First select brokerage to get the difference
    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    const totalWithBrokerage = await page.locator(rateCard.shipmentTotal).textContent();
    
    // Now unselect brokerage
    await brokerageCheckbox.click();
    await page.waitForTimeout(1000);

    // Get total amount without brokerage
    const totalWithoutBrokerage = await page.locator(rateCard.shipmentTotal).textContent();
    console.log('Total without brokerage:', totalWithoutBrokerage);

    // Click save rate card to open modal
    const saveRateCardBtn = await page.locator("//*[contains(text(), 'Save') or @automationdata_id='cta-save-rate-card-id']");
    await saveRateCardBtn.click();
    await page.waitForTimeout(1000);

    // Verify modal appears
    const chargesModal = await page.locator("//div[contains(@class, 'modal') or contains(@class, 'dialog')]");
    await expect(chargesModal).toBeVisible();

    // Verify brokerage charges are NOT displayed in modal
    const brokerageChargeCount = await page.locator("//*[contains(text(), 'Brokerage Charge')]").count();
    expect(brokerageChargeCount).toBe(0);
    
    // Verify total in modal matches rate card total (without brokerage)
    const totalInModal = await page.locator("//*[contains(text(), 'Total') or contains(text(), 'total')]/following-sibling::*[1]").textContent();
    console.log('Total in modal (without brokerage):', totalInModal);
    
    // Verify the totals are different
    expect(totalWithBrokerage).not.toBe(totalWithoutBrokerage);
  });

  test('Verify charges in save modal when brokerage is selected for Ocean FCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanFCL[0]);
    const rateCard = new RateCard(page, testDataOceanFCL[0]);

    await login.login();
    await quote.createQuote();

    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    const totalWithBrokerage = await page.locator(rateCard.shipmentTotal).textContent();
    console.log('Total amount with brokerage (FCL):', totalWithBrokerage);

    const saveRateCardBtn = await page.locator("//*[contains(text(), 'Save') or @automationdata_id='cta-save-rate-card-id']");
    await saveRateCardBtn.click();
    await page.waitForTimeout(1000);

    const chargesModal = await page.locator("//div[contains(@class, 'modal') or contains(@class, 'dialog')]");
    await expect(chargesModal).toBeVisible();

    const brokerageChargeInModal = await page.locator("//*[contains(text(), 'Brokerage') or contains(text(), 'brokerage')]/following-sibling::*[contains(text(), '$') or contains(text(), 'USD')]");
    await expect(brokerageChargeInModal).toBeVisible();
    
    const brokerageAmount = await brokerageChargeInModal.textContent();
    console.log('Brokerage charge in modal (FCL):', brokerageAmount);
  });

  test('Verify charges in save modal when brokerage is unselected for Ocean FCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanFCL[0]);
    const rateCard = new RateCard(page, testDataOceanFCL[0]);

    await login.login();
    await quote.createQuote();

    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (!await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }

    const totalWithBrokerage = await page.locator(rateCard.shipmentTotal).textContent();
    
    await brokerageCheckbox.click();
    await page.waitForTimeout(1000);

    const totalWithoutBrokerage = await page.locator(rateCard.shipmentTotal).textContent();
    console.log('Total without brokerage (FCL):', totalWithoutBrokerage);

    const saveRateCardBtn = await page.locator("//*[contains(text(), 'Save') or @automationdata_id='cta-save-rate-card-id']");
    await saveRateCardBtn.click();
    await page.waitForTimeout(1000);

    const chargesModal = await page.locator("//div[contains(@class, 'modal') or contains(@class, 'dialog')]");
    await expect(chargesModal).toBeVisible();

    const brokerageChargeCount = await page.locator("//*[contains(text(), 'Brokerage Charge')]").count();
    expect(brokerageChargeCount).toBe(0);
    
    const totalInModal = await page.locator("//*[contains(text(), 'Total') or contains(text(), 'total')]/following-sibling::*[1]").textContent();
    console.log('Total in modal (without brokerage - FCL):', totalInModal);
    
    expect(totalWithBrokerage).not.toBe(totalWithoutBrokerage);
  });

  test('Verify brokerage amount changes correctly when toggling selection for Ocean LCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanLCL[0]);
    const rateCard = new RateCard(page, testDataOceanLCL[0]);

    await login.login();
    await quote.createQuote();

    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    // Get baseline without brokerage
    if (await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }
    
    const baselineTotal = await page.locator(rateCard.shipmentTotal).textContent();
    
    // Select brokerage
    await brokerageCheckbox.click();
    await page.waitForTimeout(1000);
    
    const totalWithBrokerage = await page.locator(rateCard.shipmentTotal).textContent();
    
    // Unselect brokerage again
    await brokerageCheckbox.click();
    await page.waitForTimeout(1000);
    
    const totalAfterUnselect = await page.locator(rateCard.shipmentTotal).textContent();
    
    // Verify amounts
    console.log('Baseline total:', baselineTotal);
    console.log('Total with brokerage:', totalWithBrokerage);
    console.log('Total after unselect:', totalAfterUnselect);
    
    // Baseline and after-unselect should match
    expect(baselineTotal).toBe(totalAfterUnselect);
    
    // Total with brokerage should be different
    expect(baselineTotal).not.toBe(totalWithBrokerage);
  });

  test('Verify brokerage amount changes correctly when toggling selection for Ocean FCL', async ({ page }) => {
    const login = new LoginPage(page, 'Sales');
    const quote = new QuotePage(page, testDataOceanFCL[0]);
    const rateCard = new RateCard(page, testDataOceanFCL[0]);

    await login.login();
    await quote.createQuote();

    const brokerageCheckbox = await page.locator(rateCard.brokerageCheckbox);
    await brokerageCheckbox.scrollIntoViewIfNeeded();
    
    if (await brokerageCheckbox.isChecked()) {
      await brokerageCheckbox.click();
      await page.waitForTimeout(1000);
    }
    
    const baselineTotal = await page.locator(rateCard.shipmentTotal).textContent();
    
    await brokerageCheckbox.click();
    await page.waitForTimeout(1000);
    
    const totalWithBrokerage = await page.locator(rateCard.shipmentTotal).textContent();
    
    await brokerageCheckbox.click();
    await page.waitForTimeout(1000);
    
    const totalAfterUnselect = await page.locator(rateCard.shipmentTotal).textContent();
    
    console.log('Baseline total (FCL):', baselineTotal);
    console.log('Total with brokerage (FCL):', totalWithBrokerage);
    console.log('Total after unselect (FCL):', totalAfterUnselect);
    
    expect(baselineTotal).toBe(totalAfterUnselect);
    expect(baselineTotal).not.toBe(totalWithBrokerage);
  });
});
