import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';

const LoginPage=require("../../pages/login-page-tags")
const DBTiles=require("../../pages/dashboard-tiles")
//async function runTests('user') {
//async function runt(){
  test.describe('Direct Booking  Flow', function() {
  //const userType = user.userType;  // Set the userType for the current user
  //console.log("Running tests for user:", user.username, "with userType:", user.userType);

  // Loop through all cases in testDataQuote
  //testDataQuote.forEach((data) => {
    //test(`Dashboard tiles for  ${user.username}`, async ({ page }) => {
      test(`Dashboard tiles for `, async ({ page }) => {
        
      console.log("Running test case:for user:");

      //console.log(`Navigating to: ${page.url()}`);

      // Initialize pages with the userType

      const login = new LoginPage(page,'Pricing');
    const dashboard =new DBTiles(page, expect);
        
        await login.login();
        await dashboard.validateTiles();
        
       

      });
   // });
  });
  
  // Export the function so it can be used in the runner
  //module.exports = runTests
