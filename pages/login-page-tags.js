const userData = JSON.parse(JSON.stringify(require('../utilities/testdata/login-data-lasso.json')));
const userDataPricing = JSON.parse(JSON.stringify(require('../utilities/testdata/login-pricing.json')));
const { UserType } = require('../utilities/configs/config');
let url;

class LoginPage {

    
    //Call constructor and intialize all elements used on login page
    constructor(page, userType) {
        this.data = [...userData, ...userDataPricing];
        this.page = page;
        this.userType=userType;
       // this.envType=envType;
        this.upserLoginButton = '//*[@id="ups-headerWrap"]/div[2]/div/span[3]/a';
        //this.upserLoginButton='//*[@class="upsscs-webLink"]';
        this.upserOtherAccount = '#otherTileText';
        this.upserSubmitButton = '#submitButton';
        this.upserNextButton = '#idSIButton9';
        this.upserLoginEmail = '//*[@id="i0116"]';
        this.upserPWD = '#passwordInput'; //modified
        this.workID='//*[@id="aadTileTitle"]'
        this.lassoLoginEmail = '//*[@id="username"]';
        this.lassoPWD = '//*[@id="pwd"]';
        this.loginButton = '//*[@class="upsgff-cta_link upsgff-login"]'
        this.lassoSubmitButton = '//*[@id="submitBtn"]';
        this.myProfile='profileDropdown-lg';
        this.usePasswordLink='//*[@id="redirectToIdpLink"]'
        this.continueButton="//*[contains(text(),'Continue')]"
        
        //*[contains(text(),"Use your password instead")]'
        

    }
    // This method will take user type and env input and will fetch url, username and password from data json file
    async setCredentialAndLaunchBrowser(userType) {

        try{
        //console.log("in cred: "+url)
        for (const user of this.data) {
            if ((user.userType) == userType) {
                //await this.page.goto(url, { timeout: 60000 });
                //console.log('PAGE OBJECT:', this.page); 
                console.log("user type in setCredential: "+ userType)   
                console.log("DEBUG: Navigating to login page...");
                await this.page.goto('https://scsappsuat.ups.com/forwardinghub/us/en/accounts/profile/preferences?tx=17806725804330520&params=%7B%22fromProfile%22:true,%22tab%22:0%7D', { waitUntil: 'networkidle', timeout: 30000 });
                console.log("DEBUG: Navigation complete, current URL: " + this.page.url());
                console.log("DEBUG: Waiting for login button to appear...");
                await this.page.waitForSelector(this.upserLoginButton, { timeout: 10000 });
                console.log("DEBUG: Login button found!");
                if(userType!='Guest'){
                    console.log("url is : "+ this.page.url()); //modified
               //s console.log("creds  "+user.username + user.password)
                await this.setData(user.username, user.password);
            }}
        }
    }
    catch(err)
    {
        console.log("error in setCredentialAndLaunchBrowser:",err);
        throw err;
    }
    
    }
   
    // This method will set username and password to be used for login
    async setData(username, password) {
        this.uname = username;
        this.pwd = password;
    }

    // This method will take usertype and env input from spec file and will execute based on the data given against these input values in data.json
    async login() {

        // let envType;
        
        // envType = process.env.ENV_TYPE || 'QA';

        // console.log('env tyoe '+envType);
        // if (envType === 'UAT') {
        //     console.log('Running test in uat environment');
        //     url='https://scsappsuat.ups.com/forwardinghub/us/en/index';
        //     //await page.goto('https://scsappsuat.ups.com/forwardinghub/us/en/index');
        //   } else if (envType === 'QA') {
        //     console.log('Running test in production environment');
        //     url='https://scsappsqa.ups.com/forwardinghub/us/en/index';
        //     //await page.goto('https://scsappsqa.ups.com/forwardinghub/us/en/index');
        //   } else {
        //     console.log('Running test in development environment');
        //     url='https://scsappsqa.ups.com/forwardinghub/us/en/index';
        //     //await page.goto('https://scsappsuat.ups.com/forwardinghub/us/en/index');
        //   }
        // const env = process.env.env;
        // const userType = process.env.userType;
       // const env = this.envType
     //const userType = UserType.LASSO;
     //console.log('usertype inlogin ' + userType);
     //const env='UAT'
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
        


            await this.page.click(this.loginButton);
            await this.page.click(this.lassoLoginEmail);
            await this.page.fill(this.lassoLoginEmail, this.uname);
            await this.page.click(this.continueButton);
            await this.page.click(this.lassoPWD);
            await this.page.fill(this.lassoPWD, this.pwd);
            await this.page.click(this.lassoSubmitButton);
        }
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
 
}
module.exports = LoginPage;