import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/login-page-tags';






let webConext;

/*  test.beforeAll(`login as  sales user`, async ({ browser }) => {
    //console.log("Running test case:", data.case, "for user:sales");

    //console.log(`Navigating to: ${page.url()}`);

    // Initialize pages with the userType
    const context = await browser.newContext();
    const page = await context.newPage();
    const login = new LoginPage(page, "Sales");
    await login.login();
    await context.storageState({ path: 'storageStateSales.json' });
    webConext=await browser.newContext({ storageState: 'storageStateSales.json' });


    })*/

    test.only('hi amrita',async({page})=>{
const login = new LoginPage(page, "Sales");
    await login.login()
await page.goto("https://scsappsuat.ups.com")
//await page.locator('.upgff-badge-display div span').textContent().then(text => console.log(text));


    })