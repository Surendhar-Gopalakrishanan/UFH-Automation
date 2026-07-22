const userData = JSON.parse(JSON.stringify(require('../utilities/test-data/login-data.json')));
const { time } = require('console');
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
        this.lassoLoginEmail = '//*[@id="username"]';
        this.lassoPWD = '//*[@id="password"]';
        this.loginButton = '//*[@class="upsgff-cta_link upsgff-login"]'
        this.lassoSubmitButton = '//*[@id="submitBtn"]';
        this.myProfile='profileDropdown-lg';
        this.usePasswordLink='//*[@id="redirectToIdpLink"]'
        this.continueButton="//*[contains(text(),'Continue')]"
        this.refreshButton="//button[contains(text(),'Refresh') or contains(text(),'refresh') or @aria-label='Refresh' or contains(@class,'refresh')]"
        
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
                await this.page.waitForTimeout(1000); 
                await this.page.context().clearCookies();
                await this.page.goto('/');
                await this.page.reload();
                await this.page.waitForLoadState('load');
                 
                
                if(userType!='Guest'){
               //s console.log("creds  "+user.username + user.password)
                await this.setData(user.username, user.password);
            }}
        }
    }
    catch(err)
    {
        console.log("error:",err)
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
     console.log('usertype inlogin ' + this.userType);
     //const env='UAT'
     const userType=this.userType;

     // console.log("user type in login : "+ userType)
        
        await this.setCredentialAndLaunchBrowser(userType);

        if ((userType == 'Upser' || userType == 'Sales' || userType == 'Pricing')) {
            await this.page.click(this.upserLoginButton);
            await this.page.waitForTimeout(3000)
          if(await this.page.locator(this.upserOtherAccount).isVisible({timeout:5000}))
       {
        await this.page.locator(this.upserOtherAccount).click();
       }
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
           // await this.page.click(this.lassoSubmitButton);
            
            // Handle refresh button if application needs to reload
            await this.handleRefreshButton();
        }
        else if(userType =='GUEST')
        {}
    }

    async loginAsPricing()
    {
        await this.setCredentialAndLaunchBrowser('Pricing');
        await this.page.click(this.upserLoginButton);
        await this.page.waitForTimeout(3000)    
       if(await this.page.locator(this.upserOtherAccount).isVisible({timeout:5000}))
       {
        await this.page.locator(this.upserOtherAccount).click();
       }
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
        // if((await this.page.locator("//*[contains(text(),('sign out'))]")).isVisible())
         //  {
         //   await this.page.locator('.table').click();
         //  }
    }

    async upsersLogout()
    {
        await this.page.getByText('UPSers Employee Logout').click();
        await this.page.locator('.table-row').click();
    }

    async handleRefreshButton() {
        try {
            let maxAttempts = 10;
            let attempt = 0;
            
            while (attempt < maxAttempts) {
                await this.page.waitForTimeout(2000);
                
                // Check if refresh button is visible
                const refreshBtn = this.page.locator(this.refreshButton).first();
                const isVisible = await refreshBtn.isVisible().catch(() => false);
                
                if (isVisible) {
                    console.log(`Clicking refresh button - Attempt ${attempt + 1}`);
                    await refreshBtn.click();
                    attempt++;
                    await this.page.waitForTimeout(3000);
                } else {
                    console.log('Application loaded successfully, no refresh button found');
                    break;
                }
            }
        } catch (err) {
            console.log('No refresh button found or error:', err.message);
        }
    }
 
}
module.exports = LoginPage;