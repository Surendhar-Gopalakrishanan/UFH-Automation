const userData = JSON.parse(JSON.stringify(require('../utilities/testdata/login-data.json')));



class IAFPromo {

    
    //Call constructor and intialize all elements used on login page
    constructor(page,expect,data) {
        this.page = page;
        this.expect=expect;
        this.data=data;
       // this.envType=envType;
        this.promoTextBox = '//*[@formcontrolname="promoCode"]';
        //this.upserLoginButton='//*[@class="upsscs-webLink"]';
        this.promoApplyCTA = '//*[contains(text(),"Apply")]';
        this.promoAppliedText = '//*[contains(text(),"Promo Applied")]';
        this.promoAppliedLabel = '//*[contains(text(),"Promo Code \"tryufh20\" Applied ")]';
        this.promoValue='TryUfh20';
    }
    async enterAndApplyPromoCode()
    {
        await this.page.locator(this.promoTextBox).fill(this.promoValue)
        await this.page.locator(this.promoApplyCTA).click()
        await this.expect(this.page.locator(this.promoAppliedText)).toBeVisible()
    }
}
module.exports=IAFPromo;