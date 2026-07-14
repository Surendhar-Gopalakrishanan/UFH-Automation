
class ShellQuotes {
    constructor(page, expect,data) {
        this.page=page;
        this.expect= expect;
        this.data=data;
        this.listOfRateCards = '//app-horizontal-rate-card'
           this.marketRateText = ".fs-12.mt-2.mt-lg-1.text-grey.fw-500.ng-star-inserted";
    }
    async verifyShellQuotes() {
   await this.page.waitForTimeout(10000);
    await this.page.locator("//*[contains(text(),'Crunching')]").nth(1).waitFor({state:'hidden',timeout:50000})
    //Get list of all rate cards
    const listOfRateCards1 = await this.page.locator(this.listOfRateCards)
    const listOfRateCards = await listOfRateCards1.all()
    console.log(listOfRateCards.length)
    //Iterate thorugh each rate card
    //for (var i = 1; i <= listOfRateCards.length; i++) {
      for (var i = 1; i <= 1; i++) {
      // Validate if it is a conformal market quote
      const isRateTypeMarket = await this.page.locator('//app-horizontal-rate-card[' + i + ']/div/div[2]/div/div/p[contains(text(),"Market")]').nth(0).isVisible()
      if (isRateTypeMarket) {
        //Save all buttons label in an array
        const listOfButtonsInEachCard1 = this.page.locator('//app-horizontal-rate-card[' + i + ']/div/div[2]/div[2]/div/div')
        const listOfButtonsInEachCard = await listOfButtonsInEachCard1.all()
        console.log(listOfButtonsInEachCard)
        for (var j = 0; j < listOfButtonsInEachCard.length; j++) {
          if (listOfButtonsInEachCard.length == 0) {

          }
          else {

            const buttonlabel = await listOfButtonsInEachCard[j].all()
            const label = []
            for (var k = 0; k < buttonlabel.length; k++) {

              const test = await buttonlabel[k].innerText()
              console.log(test)
              label[k] = test
              console.log('button label is ' + test)
            }
            //valdate that array includes Book CTA
            if (label.includes('Book')) {
              console.log('It contains Book CTA')
              // click on edit pricing
              // for(var l=0; l<buttonlabel.length;l++)
              //  {
            }
            // const ctaName =await buttonlabel[l].innerText()
            for (var l = 0; l < buttonlabel.length; l++) {

              const ctaName = await buttonlabel[l].innerText()
              if (ctaName.includes('Edit Pricing')) {


                const editPricingCTA = await this.page.locator('//app-horizontal-rate-card[' + i + ']/div/div[2]/div[2]/div/div/div[2]').nth(0)
                await editPricingCTA.click()

                
                await this.page.waitForTimeout(5000)
                await this.page.locator('//*[@id="portOfLoad"]').fill('Atlanta');
                await this.page.getByLabel('Atlanta').first().click();
                await this.page.getByRole('button', { name: 'Continue' }).click();
                await this.page.waitForTimeout(5000)
                await this.page.getByRole('button', { name: 'Continue' }).click();
                await this.page.waitForTimeout(5000)
                await this.page.getByRole('button', { name: 'Continue' }).click();
                await this.page.waitForTimeout(5000)
                await this.page.getByRole('button', { name: 'Confirm' }).click();
              }
            }

          }
        }


        const listOfButtonsInEachCard2 = this.page.locator('//app-horizontal-rate-card[' + i + ']/div/div[2]/div[2]')
        const listOfButtonsInEachCardAfterPricing = await listOfButtonsInEachCard2.all()
        console.log(listOfButtonsInEachCardAfterPricing)
        for (var j = 0; j < listOfButtonsInEachCardAfterPricing.length; j++) {
          if (listOfButtonsInEachCardAfterPricing.length == 0) {

          }
          else {

            const buttonlabel = await listOfButtonsInEachCardAfterPricing[j].all()
            const label = []
            for (var k = 0; k < buttonlabel.length; k++) {

              const test = await buttonlabel[k].innerText()
              console.log(test)
              label[k] = test
              console.log('button label is ' + buttonlabel[0])
            }
            //valdate that array includes Book CTA
            if (label.includes('Book')) {
              console.log('It contains Book CTA After completing pricing')


            }
          }
        }
        //validate custom rate label
        const customRateLabel = await this.page.locator('//app-horizontal-rate-card[' + i + ']/div/div[2]/div/div/p[3]').nth(0).innerText()
        console.log("Label after completing pricing" + customRateLabel)
        //await this.expect( this.page.locator('//app-horizontal-rate-card['+i+']/div/div[2]/div/div/p[3]')).toContainText('Custom Rate')

      }




      else {
        const listOfButtonsInEachCard1 = this.page.locator('//app-horizontal-rate-card[' + i + ']/div/div[2]/div[2]')
        const listOfButtonsInEachCard = await listOfButtonsInEachCard1.all()
        console.log(listOfButtonsInEachCard)
        for (var j = 0; j < 1; j++) {
          if (listOfButtonsInEachCard.length == 0) {

          }
          else {

            const buttonlabel = await listOfButtonsInEachCard[j].all()
            const label = []
            for (var k = 0; k < buttonlabel.length; k++) {

              const test = await buttonlabel[k].innerText()
              console.log(test)
              label[k] = test
              console.log('button label is ' + buttonlabel[0])
            }
            //valdate that array includes Book CTA
            if (label.includes('Book')) {
              console.log('It contains Book CTA')
              // click on edit pricing

            }
            else {
              console.log("it is incompltete pricing case")
              for (var l = 0; l < buttonlabel.length; l++) {

                const ctaName = await buttonlabel[l].innerText()
                if (ctaName.includes('Edit Pricing')) {
                  await buttonlabel[l].click()
                  //await this.page.pause()
                  await this.page.waitForTimeout(10000)
                  await this.page.getByRole('button', { name: 'Continue' }).click();
                  await this.page.waitForTimeout(10000)
                  await this.page.getByRole('button', { name: 'Continue' }).click();
                  await this.page.waitForTimeout(10000)
                  await this.page.getByRole('button', { name: 'Continue' }).click();
                  await this.page.waitForTimeout(10000)
                  await this.page.getByRole('button', { name: 'Confirm' }).click();
                }

              }
            }

          }
        }
        // agian validate that book cta is available after complete pricing or not
        const listOfButtonsInEachCard2 = this.page.locator('//app-horizontal-rate-card[' + i + ']/div/div[2]/div[2]')
        const listOfButtonsInEachCardAfterPricing = await listOfButtonsInEachCard2.all()
        console.log(listOfButtonsInEachCardAfterPricing)
        for (var j = 0; j < listOfButtonsInEachCardAfterPricing.length; j++) {
          if (listOfButtonsInEachCardAfterPricing.length == 0) {

          }
          else {

            const buttonlabel = await listOfButtonsInEachCardAfterPricing[j].all()
            const label = []
            for (var k = 0; k < buttonlabel.length; k++) {

              const test = await buttonlabel[k].innerText()
              console.log(test)
              label[k] = test
              console.log('button label is ' + buttonlabel[0])
            }
            //valdate that array includes Book CTA
            if (label.includes('Book')) {
              console.log('It contains Book CTA After completing pricing')


            }
          }
        }
        //validate custom rate label
        const customRateLabel = await this.page.locator('//app-horizontal-rate-card[' + i + ']/div/div[2]/div/div/p[3]').nth(0).innerText()
        console.log("Label after completing priicng" + customRateLabel)
        //await this.expect( this.page.locator('//app-horizontal-rate-card['+i+']/div/div[2]/div/div/p[3]')).toContainText('Custom Rate')




      }
    }
   
  }
}
module.exports = ShellQuotes;
