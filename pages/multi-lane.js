class Multilane{
    constructor(page,expect,data)
    {
        this.page=page;
        this.expect=expect;
        this.testdata=data;
         this.multilaneOriginFilterRateCard = '//*[@inputid="oceanOriginRamp"]'
    this.multilaneDestinationFilterRateCard = '//*[@inputid="oceanDestinationRamp"]'
    this.multilaneDropdownValues = '//*[@class="p-multiselect-label"]'
    this.multilaneNoOfRateCards = '//app-horizontal-rate-card'
    this.multilaneNextCTA = "//*[contains(text(),' Next 5 ')]"
    this.multilanePreviousCTA = "//*[contains(text(),' Previous 5 ')]"

    this.multilaneOriginFilterRateCard = '//*[@inputid="oceanOriginRamp"]'
    this.multilaneDestinationFilterRateCard = '//*[@inputid="oceanDestinationRamp"]'
    this.multilaneDropdownValues = '//*[@class="p-multiselect-label"]'
    this.multilaneNoOfRateCards = '//app-horizontal-rate-card'
    this.multilaneNextCTA = "//*[contains(text(),' Next 5 ')]"
    this.multilanePreviousCTA = "//*[contains(text(),' Previous 5 ')]"
    this.sortAndFilter='button[automationdata_id="cta-sort-filter-id"]'
    }

    async validateMultilaneRateCardFilter() {
      await this.page.locator(this.sortAndFilter).click()
    await this.page.locator(this.multilaneOriginFilterRateCard).click()
      await this.page.waitForTimeout(1000); 
   await this.page.locator(this.multilaneOriginFilterRateCard).click()
    await this.page.locator(this.multilaneDestinationFilterRateCard).click()
    const dropdownValues = await this.page.locator(this.multilaneDropdownValues)
    const count = await dropdownValues.count();
    for (let i = 0; i < count; ++i) {
      console.log(await dropdownValues.nth(i).textContent());
      if (i == 0) {
        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'DTA') {
          const originPorts = await dropdownValues.nth(i).textContent()
          //await expect(`${originPorts}`).toEqual(expect.stringContaining('USATL (ATLANTA, US), USBOS (BOSTON, US)'));
          await this.expect(`${originPorts}`).toEqual(this.expect.stringContaining(this.testdata.originPortFilterValue));

        }
        else {
          const originPorts1 = await dropdownValues.nth(i).textContent()
          //await expect(`${originPorts1}`).toEqual(expect.stringContaining('USATL (ATLANTA, US), USFBN (FAIRBURN, US)'));
          await this.expect(`${originPorts1}`).toEqual(this.expect.stringContaining(this.testdata.originPortFilterValue));
        }

      }
      else {
        if (this.testdata.movementType == 'DTD' || this.testdata.movementType == 'ATD') {
          const originPorts2 = await dropdownValues.nth(i).textContent()
          // await expect(`${originPorts2}`).toEqual(expect.stringContaining('CNSHA (SHANGHAI, CN), JPTYO (TOKYO, JP)'));
          await this.expect(`${originPorts2}`).toEqual(this.expect.stringContaining(this.testdata.destinationPortFilterValue));
        }
        else {
          const originPorts3 = await dropdownValues.nth(i).textContent()
          //await expect(`${originPorts3}`).toEqual(expect.stringContaining('JPTYO (TOKYO, JP), JPYOK (YOKOHAMA, JP)'));
          await this.expect(`${originPorts3}`).toEqual(this.expect.stringContaining(this.testdata.destinationPortFilterValue));
        }
      }
    }
    
  }
  async validateMultilaneRatecardList() {
    const numberOfRateCards = await this.page.locator(this.multilaneNoOfRateCards)
    const count = numberOfRateCards.count()
    /*if(this.testdata.productType == 'LCL')
      {
        expect(count===8,"count is correct","count is incorrect")
  console.log(`count of lcl cards is ${count}`)
  await this.validateMultilanePagination()
      }
      else{
        expect(count===4,"count is correct","count is incorrect")
        console.log(`count of fcl cards is ${count}`)
      }*/
    if (count > 5) {
      this.validateMultilanePagination()
    }

  }
  async validateMultilanePagination() {
    //validate Next cta is displayed
    //Validate previous cta is displayed
    await this.page.locator(this.multilaneNextCTA).nth(1).click()
    await this.page.locator(this.multilanePreviousCTA).nth(1).click()

  }
}
module.exports=Multilane;