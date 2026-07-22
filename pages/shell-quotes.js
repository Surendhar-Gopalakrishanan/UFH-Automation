
class ShellQuotes {

  constructor(page, expect, data) {
    this.page = page;
    this.expect = expect;
    this.data = data;
    this.listOfRateCards = '//upsgff-rate-card'
    this.incompletePricingLabel = '//div[1]//div//span[@automationdata_id="txt-incomplete-pricing-id"]'
    this.marketRateText = ".fs-12.mt-2.mt-lg-1.text-grey.fw-500.ng-star-inserted";
    this.resultsLabel = '//*[@automationdata_id="txt-results-id"]'
    this.priceOnrateCard = '//div//div//span[@aria-label="Current price"]'
    this.editPricingRate = '#rate3'
    this.postPricingAmount = '.total-price span'
    this.displayePriceAsFilter = '//*[@automationdata_id="placeholder-display-id"]'
    this.shipmentTotalFilter = '//*[@automationdata_id="placeholder-display-id"]//li[@aria-label="Shipment Total"]'
    this.portOfLoadError = '.error-message'
    this.conformalCardFoundIndex = 0;
    this.Price = 5000;
    this.originalPrice = 0;
    this.finalAmount = 0;
  }

  async verifyShellQuotes() {
    // wait for results to be displayed
    await this.waitForResults();
    await this.setDisplayePriceAsFilter();
    // select shell quotes for conformal or non conformal rate card based on test data - shellQuoteFlow parameter
    await this.verifyMarketRateLabel();
    // complete pricing flow by editing amount
    await this.completePricingFlow();
    // verify that custom rate label is displayed and amount is updated correctly
    await this.verifyCustomRateLabelAndAmount();
  }
  // select shipment total from display price as filter so that amount can be compared correctly
  async setDisplayePriceAsFilter() {
    await this.page.locator(this.displayePriceAsFilter).click();
    await this.page.locator(this.shipmentTotalFilter).click();
  }
  async verifyMarketRateLabel() {
    const cards = await this.page.locator(this.listOfRateCards).all()
    console.log('Total rate cards: ' + cards.length)

    // iterate all cards and look for a conformal rate (shows an amount)
    for (let card of cards) {
      if (this.data.shellQuoteFlow === 'Conformal Rate') {
        if (await card.locator('//div//div[@data-rate-type="Market Rate"]').isVisible()) {
          this.conformalCardFoundIndex = cards.indexOf(card);
          this.originalPrice = await card.locator(this.priceOnrateCard).innerText();
          console.log(`Conformal rate card found and original price is ${this.originalPrice}`);
          //save all buttons for this rate card
          const buttons = card.locator('//div//div[4]//div[@class="rate-card__actions ng-star-inserted"]//button')
          const buttonCount = await buttons.count();
          for (let i = 0; i < buttonCount; i++) {
            console.log('Button found: ' + await buttons.nth(i).innerText());

            await buttons.nth(i).click();
            break;
          }
        }

      }
      // Clicking on edit price of incomplete pricing rate card
      else {
        if (await card.locator(this.incompletePricingLabel).isVisible()) {
          this.conformalCardFoundIndex = cards.indexOf(card);
          console.log('Non Conformal rate card found');
          //save all buttons for this rate card
          const buttons = card.locator('//div//div[4]//div[@class="rate-card__actions ng-star-inserted"]//button')
          const buttonCount = await buttons.count();
          for (let i = 0; i < buttonCount; i++) {
            console.log('Button found: ' + await buttons.nth(i).innerText());

            await buttons.nth(i).click();
            break;
          }
        }
        break;
      }
      break;
    }
  }
// verify that custom rate label is displayed and amount is updated correctly
  async verifyCustomRateLabelAndAmount() {
    await this.waitForResults();
    const cards = await this.page.locator(this.listOfRateCards).all()
    console.log('Total rate cards: ' + cards.length)

    // iterate all cards and capture final amount displayed on the custom rate card
    for (let card of cards) {
      // Navigate to the card that we had edited earlier
      if (cards.indexOf(card) === this.conformalCardFoundIndex) {
        if (await card.locator('//div//div[@data-rate-type="Custom Rate"]').isVisible()) {
          console.log('Custom Rate label is displayed');
          // save the final amount displayed on the custom rate card
          this.finalAmount = await card.locator(this.priceOnrateCard).innerText();
          console.log(`Final amount after custom rate is applied: ${this.finalAmount}`);
          if (this.data.shellQuoteFlow === 'Conformal Rate') {
            this.expect(this.finalAmount).not.toBe(this.originalPrice);
            await this.comparePriceAfterEditAndFinalPrice();
          //  await this.compareOriginalAndPostEditPrice();
          }
          else {
            await this.comparePriceAfterEditAndFinalPrice();
          }
          //save all buttons for this rate card and verify Edit Price is disabled
          const buttons = card.locator('//div//div[4]//div[@class="rate-card__actions ng-star-inserted"]//button')
          const buttonCount = await buttons.count();
          for (let i = 0; i < buttonCount; i++) {
            const buttonName = await buttons.nth(i).innerText()
            console.log('Button found: ' + buttonName);
            if (buttonName === 'Edit Price') {
              await this.expect(buttons.nth(i)).toBeDisabled();
              break;
            }
          }
          break;
        }

      }
    }
    // scroll back to top so that upsers logout is visible
    await this.page.mouse.wheel(0, -10_000);
  }
  async waitForResults() {
    await this.page.waitForSelector(this.resultsLabel, { state: 'visible' });
    await this.page.locator('.rate-card__header').first().waitFor({ state: 'attached' });

  }
  async completePricingFlow() {
    await this.page.waitForTimeout(5000)
    // Edit amount of any 1 charge from the charges available
    await this.page.locator(this.editPricingRate).nth(0).fill(this.Price.toString());
    // In case port of load and port of discharge is missing then add those details
    await this.page.locator('//*[@id="portOfLoad"]').fill('Atlanta');
    await this.page.getByLabel('Atlanta').first().click();
    if (await this.page.locator(this.portOfLoadError).isVisible()) {
      await this.page.locator('//*[@id="portOfLoad"]')
      await this.page.getByLabel('Atlanta').first().click();
    }
    // capture final amount after edit
    this.postPricingAmount = await this.page.locator(this.postPricingAmount).nth(1).innerText();
    console.log(`Post pricing amount is ${this.postPricingAmount}`);
    // go thorugh all the pricing steps
    await this.page.getByRole('button', { name: 'Continue' }).click();
    await this.page.waitForTimeout(5000)
    await this.page.getByRole('button', { name: 'Continue' }).click();
    await this.page.waitForTimeout(5000)
    await this.page.getByRole('button', { name: 'Continue' }).click();
    await this.page.waitForTimeout(5000)
    await this.page.getByRole('button', { name: 'Confirm' }).click();
  }
  // verify that final price matches post edit price
  async comparePriceAfterEditAndFinalPrice() {

    let finalPriceValue = this.finalAmount.split(' ')
    let finalPriceVal = finalPriceValue[1].replace(',', '');
    let postPricingAmountValue = this.postPricingAmount.split(' ')
    let postPricingAmountVal = postPricingAmountValue[1].replace(',', '');
    finalPriceVal = parseFloat(finalPriceVal);
    postPricingAmountVal = parseFloat(postPricingAmountVal);

    this.expect(finalPriceVal).toBe(postPricingAmountVal);

  }
  // verify that original price is less than post edit price
  async compareOriginalAndPostEditPrice() {
    let originalPriceValue = this.originalPrice.split(' ')
    let originalPriceVal = originalPriceValue[1].replace(',', '');
    let postPricingAmountValue = this.postPricingAmount.split(' ')
    let postPricingAmountVal = postPricingAmountValue[1].replace(',', '');
    originalPriceValue = parseFloat(originalPriceVal);
    postPricingAmountValue = parseFloat(postPricingAmountVal);
    console.log(`Original price value: ${originalPriceVal}`);
    console.log(`Post pricing amount value: ${postPricingAmountVal}`);
    this.expect(originalPriceVal < postPricingAmountVal).toBeTruthy();
  }
}
module.exports = ShellQuotes;
