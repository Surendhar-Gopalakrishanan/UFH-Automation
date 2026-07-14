const userData = JSON.parse(JSON.stringify(require('../utilities/testdata/login-data.json')));
const { UserType } = require('../utilities/configs/config');
let url;

class LoginPage {

    
    //Call constructor and intialize all elements used on login page
    constructor(page, userType) {
        this.data = userData;
        this.page = page;
        this.userType=userType;
       // this.envType=envType;
        this.upserLoginButton = '//*[@id="ups-headerWrap"]/div[2]/div/span[3]/a';
        //this.upserLoginButton='//*[@class="upsscs-webLink"]';
        this.upserOtherAccount = '#otherTileText';
        this.upserSubmitButton = '#submitButton';
        this.upserNextButton = '#idSIButton9';
        this.upserLoginEmail = '//*[@id="i0116"]';
        this.upserPWD = '//*[@id="passwordInput"]';
        this.workID='//*[@id="aadTileTitle"]'
        this.lassoLoginEmail = '//*[@id="email"]';
        this.lassoPWD = '//*[@id="pwd"]';
        this.loginButton = '//*[@class="upsgff-cta_link upsgff-login"]'
        this.lassoSubmitButton = '//*[@id="submitBtn"]';
        this.myProfile='profileDropdown-lg';
        this.usePasswordLink='//*[@id="redirectToIdpLink"]'
        
        //*[contains(text(),"Use your password instead")]'
        

    }
    // This method will take user type and env input and will fetch url, username and password from data json file
    async setCredentialAndLaunchBrowser(userType) {
        //console.log("in cred: "+url)
        for (const user of this.data) {
            if ((user.userType) == userType) {
                //await this.page.goto(url, { timeout: 60000 });
                await this.page.goto('/')
                if(userType!='Guest'){
               //s console.log("creds  "+user.username + user.password)
                await this.setData(user.username, user.password);
            }}
        }
    }
   
    // This method will set username and password to be used for login
    async setData(username, password) {
        this.uname = username;
        this.pwd = password;
    }

    // This method will take usertype and env input from spec file and will execute based on the data given against these input values in data.json
    async login() {

     const env='UAT'
     const userType=this.userType;

     // console.log("user type in login : "+ userType)
        
        await this.setCredentialAndLaunchBrowser(userType);

        if ((userType == 'Upser' || userType == 'Sales' || userType == 'Pricing')) {
            await this.setCredentialAndLaunchBrowser(userType);
            await this.page.click(this.upserLoginButton);
            await this.page.click(this.upserLoginEmail);
            await this.page.fill(this.upserLoginEmail, this.uname);
            await this.page.click(this.upserNextButton);
            await this.page.waitForTimeout(5000)
            //console.log("yee222 : " + await this.page.locator(this.usePasswordLink).isVisible())
            if(await this.page.locator(this.usePasswordLink).isVisible())
            {
                
                console.log("yee222")
                await this.page.locator(this.usePasswordLink).click()


            }
            if(await this.page.locator(this.workID).isVisible())
            {
                console.log("yeeee")
                await this.page.locator(this.workID).click()
                await this.page.click(this.upserPWD);
                await this.page.fill(this.upserPWD, this.pwd);
                await this.page.click(this.upserSubmitButton);
            }
            else
            {
            // await this.page.click(this.upserLoginEmail);
            // await this.page.fill(this.upserLoginEmail, this.uname);
            // await this.page.click(this.upserNextButton);
            await this.page.click(this.upserPWD);
            await this.page.fill(this.upserPWD, this.pwd);
            await this.page.click(this.upserSubmitButton);
            }
        }
        else if (userType == 'Lasso' || userType=='Delegator' || userType=='Delegate') {

const isSessionActive=await this.verifySession()
if(isSessionActive)
{}

 else{           await this.page.click(this.loginButton);
            await this.page.click(this.lassoLoginEmail);
            await this.page.fill(this.lassoLoginEmail, this.uname);
            await this.page.click(this.lassoSubmitButton);
            await this.page.click(this.lassoPWD);
            await this.page.fill(this.lassoPWD, this.pwd);
            await this.page.click(this.lassoSubmitButton);
        }}
        else if(userType =='GUEST')
        {}
    }

    async loginAsPricing()
    {
        await this.setCredentialAndLaunchBrowser('Pricing');
        await this.page.click(this.upserLoginButton);
        await this.page.click(this.upserLoginEmail);
        await this.page.fill(this.upserLoginEmail, this.uname);
        await this.page.click(this.upserNextButton);
        if(await this.page.locator(this.workID).isVisible())
            {
                console.log("yeeee")
                await this.page.locator(this.workID).click()
                await this.page.click(this.upserPWD);
                await this.page.fill(this.upserPWD, this.pwd);
                await this.page.click(this.upserSubmitButton);
            }
            else
            {
            // await this.page.click(this.upserLoginEmail);
            // await this.page.fill(this.upserLoginEmail, this.uname);
            // await this.page.click(this.upserNextButton);
            await this.page.click(this.upserPWD);
            await this.page.fill(this.upserPWD, this.pwd);
            await this.page.click(this.upserSubmitButton);
            }
        // await this.page.click(this.upserPWD);
        // await this.page.fill(this.upserPWD, this.pwd);
        // await this.page.click(this.upserSubmitButton);

    }
    

    async lassoLogout()
    {
        await this.page.waitForSelector('text="My Profile"'); 
        await this.page.getByLabel('primary').getByLabel('My Profile').nth(0).click();
        await this.page.getByLabel('Sign Out').locator('a').click();
        await this.page.waitForTimeout(5000)
    }

    async upsersLogout()
    {
        await this.page.getByText('UPSers Employee Logout').click();
        await this.page.locator('[data-test-id="gd000008780\\@ups\\.com"]').click();

    }
    async verifySession()
    {}
 
}
module.exports = LoginPage;