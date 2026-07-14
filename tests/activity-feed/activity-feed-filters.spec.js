import { test, expect } from '@playwright/test';
const LoginPage = require("../../pages/login-page-tags");


test('Filter By AIR Mode',async({page})=>{

  //Locators
  const login = new LoginPage(page,'Upser');
  const dash = page.locator("[alt='Dashboard']");
  const act = page.locator("//span[text()='Activity Feed']");

  await login.login();
  await dash.click();
  await act.click();


  //Locate the dropdown with Air mode
  await page.click('.p-multiselect-label-container');
  await page.waitForSelector('.p-multiselect-panel');
  await page.click('.p-multiselect-item >> text=Air');
  await page.click('body');
  const selected = await page.textContent('.p-multiselect-label');
  console.log('Selected:', selected.trim());

  //Waiting for the element - so fetching first element - it will help to visible all other elements
  console.log(await page.locator("#quoteName").nth(0).textContent());

  //Iterate all the text and print on the console
  const mulQuote = await page.locator("#quoteName").allTextContents();
  console.log(mulQuote);

  //Iterate all text and check if any one text contains fcl or lcl or pref -- if present -store true
  const otherMode =  mulQuote.some(text=>text.toLowerCase().includes(["fcl","lcl","pref"]));
  

  // Check is it both are true or false?
  expect(otherMode).toBeFalsy(); 

})

test.skip('Filter By OCEAN FCL Mode',async({page})=>{

  //Locators
  const login = new LoginPage(page,'Upser');
  const dash = page.locator("[alt='Dashboard']");
  const act = page.locator("//span[text()='Activity Feed']");

  await login.login();
  await dash.click();
  await act.click();


  //Locate the dropdown with Ocean FCL mode
  await page.click('.p-multiselect-label-container');
  await page.waitForSelector('.p-multiselect-panel');
  await page.click('.p-multiselect-item >> text=Ocean FCL');
  await page.click('body');
  const selected = await page.textContent('.p-multiselect-label');
  console.log('Selected:', selected.trim());

  //Waiting for the element - so fetching first element - it will help to visible all other elements
  console.log(await page.locator("#quoteName").nth(0).textContent());

  //Iterate all the text and print on the console
  const mulQuote = await page.locator("#quoteName").allTextContents();
  console.log(mulQuote);

  //Iterate all text and check if any one text contains air or lcl or pref -- if present -store true
  const otherMode =  mulQuote.some(text=>text.toLowerCase().includes(["air","lcl","pref"]));

  // Check is it both are true or false?
  expect(otherMode).toBeFalsy(); 

})

test.skip('Filter By OCEAN LCL Mode',async({page})=>{

  //Locators
  const login = new LoginPage(page,'Upser');
  const dash = page.locator("[alt='Dashboard']");
  const act = page.locator("//span[text()='Activity Feed']");

  await login.login();
  await dash.click();
  await act.click();


  //Locate the dropdown with Ocean LCL mode
  await page.click('.p-multiselect-label-container');
  await page.waitForSelector('.p-multiselect-panel');
  await page.click('.p-multiselect-item >> text=Ocean LCL');
  await page.click('body');
  const selected = await page.textContent('.p-multiselect-label');
  console.log('Selected:', selected.trim());

  //Waiting for the element - so fetching first element - it will help to visible all other elements
  console.log(await page.locator("#quoteName").nth(0).textContent());

  //Iterate all the text and print on the console
  const mulQuote = await page.locator("#quoteName").allTextContents();
  console.log(mulQuote);

  //Iterate all text and check if any one text contains air or lcl or pref -- if present -store true
  const otherMode =  mulQuote.some(text=>text.toLowerCase().includes(["air","fcl","pref"]));
  
  // Check is it both are true or false?
  expect(otherMode).toBeFalsy(); 

})

test('Filter By PREFERRED LCL Mode',async({page})=>{

  //Locators
  const login = new LoginPage(page,'Upser');
  const dash = page.locator("[alt='Dashboard']");
  const act = page.locator("//span[text()='Activity Feed']");

  await login.login();
  await dash.click();
  await act.click();


  //Locate the dropdown with Ocean LCL mode
  await page.click('.p-multiselect-label-container');
  await page.waitForSelector('.p-multiselect-panel');
  await page.click('.p-multiselect-item >> text=Preferred LCL');
  await page.click('body');
  const selected = await page.textContent('.p-multiselect-label');
  console.log('Selected:', selected.trim());

  //Waiting for the element - so fetching first element - it will help to visible all other elements
  console.log(await page.locator("#quoteName").nth(0).textContent());

  //Iterate all the text and print on the console
  const mulQuote = await page.locator("#quoteName").allTextContents();
  console.log(mulQuote);

  //Iterate all text and check if any one text contains air or lcl or pref -- if present -store true
  const otherMode =  mulQuote.some(text=>text.toLowerCase().includes(["air","fcl","pref"]));
 
  // Check is it both are true or false?
  expect(otherMode).toBeFalsy(); 

})


