import { test, expect } from '@playwright/test';
const LoginPage = require("../../pages/login-page-tags");


test('Search Quote ID: Air Frieght', async({page})=>{


  //Locators
  const login = new LoginPage(page,'Upser');
  const dash = page.locator("[alt='Dashboard']");
  const act = page.locator("//span[text()='Activity Feed']");

  const searchQuote =page.locator("input[placeholder*='Search by Shipme']");

  //Quote Data
  const airQuoteID = "237250158";

  await login.login();
  await dash.click();
  await act.click();
  await searchQuote.last().fill(airQuoteID);
  

  const text = await page.locator("//li[@role='option']").textContent();
  console.log(text);

  expect(page.locator("//li[@role='option']")).toContainText("Air Freight");
  

})

test('Search Quote ID: Ocean FCL', async({page})=>{


  //Locators
  const login = new LoginPage(page,'Upser');
  const dash = page.locator("[alt='Dashboard']");
  const act = page.locator("//span[text()='Activity Feed']");

  const searchQuote =page.locator("input[placeholder*='Search by Shipme']");

  //Quote Data
  const fclQuoteID = "439631733";

  await login.login();
  await dash.click();
  await act.click();
  await searchQuote.last().fill(fclQuoteID);
  

  const text = await page.locator("//li[@role='option']").textContent();
  console.log(text);

  expect(page.locator("//li[@role='option']")).toContainText("Ocean FCL");
  

})

test('Search Quote ID: Ocean LCL', async({page})=>{


  //Locators
  const login = new LoginPage(page,'Upser');
  const dash = page.locator("[alt='Dashboard']");
  const act = page.locator("//span[text()='Activity Feed']");

  const searchQuote =page.locator("input[placeholder*='Search by Shipme']");

  //Quote Data
  const lclQuoteID = "995570366";

  await login.login();
  await dash.click();
  await act.click();
  await searchQuote.last().fill(lclQuoteID);
  

  const text = await page.locator("//li[@role='option']").textContent();
  console.log(text);

  expect(page.locator("//li[@role='option']")).toContainText("Ocean LCL");
  

})

test.only('Search Quote ID: Preferred LCL', async({page})=>{


  //Locators
  const login = new LoginPage(page,'Upser');
  const dash = page.locator("[alt='Dashboard']");
  const act = page.locator("//span[text()='Activity Feed']");

  const searchQuote =page.locator("input[placeholder*='Search by Shipme']");

  //Quote Data
  const plclQuoteID = "536759959";

  await login.login();
  await dash.click();
  await act.click();
  await searchQuote.last().fill(plclQuoteID);
  

  const text = await page.locator("//li[@role='option']").textContent();

  expect(page.locator("//li[@role='option']")).toContainText("Ocean LCL");

  await page.locator("//li[@role='option']").click();


  const serviceLevel = await page.locator("//p[text()='Preferred LCL']").first().textContent();
  console.log(serviceLevel);
  
  expect(page.locator("//p[text()='Preferred LCL']").first()).toContainText("Preferred LCL");

  
  

})


