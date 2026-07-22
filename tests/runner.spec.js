import { test, chromium, browser } from '@playwright/test';

 //import runIAFTests from '../tests/bookings/air/iaf.spec';
  // //import runHighVal from '../tests/highvaluauthorisation/high-value-auth.spec';
  //import runNAAFTests from '../tests/bookings/air/naaf.spec'; // Import the test file with runTests function
   //import runFCLTests from '../tests/bookings/ocean/fcl.spec';
   //import runLCLTests from '../tests/bookings/ocean/lcl.spec';
// import runMultilaneLCLTests from '../tests/multilane/lcl-multilane.spec';
// import runMultilaneVIATests from '../tests/multilane/multilane-via-text.spec';
// import runMultilaneFCLTests from '../tests/multilane/fcl-multilane.spec';
 //import runCustomQuoteTests from '../tests/custom-quotes/custom-quote.spec';
// import runNewTemplateTests from '../tests/templates/create-new-template.spec'
 //import runDocumentArchivalTests from '../tests/independent-features/document-archival.spec';
//import runSTF from '../tests/independent-features/stackable-tiltable-forklift.spec';
//import runPromoDiscounts from '../tests/discounts/promoDiscounts.spec';
//import runOnlineDiscounts from '../tests/discounts/onlineDiscounts.spec'
import userData from '../utilities/test-data/login-data.json';
//import runDynamicPrice from '../tests/bookings/dynamic-pice.spec'

//const envType = 'UAT'
// Loop through the users in the userData array
userData.forEach(user => {
  test.describe(`Running tests for ${user.username} (${user.userType})`, () => {

    let browser;
    let context;
    let page;
    
    //runMultilaneVIATests(user); 
    //runHighVal(user);
    //runLCLTests(user); 
  //runFCLTests(user);
  //runIAFTests(user);
  //runNAAFTests(user);
    //runCustomQuoteTests(user)
   //  runNewTemplateTests(user)
    //runDocumentArchivalTests(user)
    //runSTF(user)
   //runPromoDiscounts(user)
   //runOnlineDiscounts(user)
    //runDynamicPrice(user)
    runTests(user)

  });

  
});
