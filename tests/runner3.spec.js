import { test, chromium, browser } from '@playwright/test';


//    import runIAFTests from './bookings/air/iaf.spec';
//   // //import runHighVal from '../tests/highvaluauthorisation/high-value-auth.spec';
//  import runNAAFTests from './bookings/air/naaf.spec'; // Import the test file with runTests function
//  import runFCLTests from './bookings/ocean/fcl.spec';
//  import runLCLTests from './bookings/ocean/lcl.spec';
// import runMultilaneLCLTests from '../tests/multilane/lcl-multilane.spec';
// import runMultilaneVIATests from '../tests/multilane/multilane-via-text.spec';
// import runMultilaneFCLTests from '../tests/multilane/fcl-multilane.spec';
// import runCustomQuoteTests from '../tests/custom-quotes/custom-quote.spec';/
// import runNewTemplateTests from '../tests/templates/create-new-template.spec'
// import runDocumentArchivalTests from '../tests/independent-features/document-archival.spec';
// import runSTF from '../tests/independent-features/stackable-tiltable-forklift.spec';
//import runPromoDiscounts from '../tests/discounts/promo-discounts.spec';
//import runOnlineDiscounts from '../tests/discounts/onlineDiscounts.spec'
//import runCollaborators from '../tests/collaborators/collaborators.spec'
import userData from '../utilities/test-data/login-data-lasso.json';
//import runDynamicPrice from '../tests/bookings/dynamic-price.spec'

userData.forEach(user => {
  test.describe(`Running tests for ${user.username} (${user.userType})`, () => {
  //test.describe(`Running tests `, () => {
    let browser;
    let context;
    let page;
    
    //runMultilaneVIATests(user); 
    //runHighVal(user);
    //  runLCLTests(user); 
    // runFCLTests(user);
    //  runIAFTests(user);
    // runNAAFTests(user);
     //runCustomQuoteTests(user)
   //  runNewTemplateTests(user)
    //runDocumentArchivalTests(user)
    //runSTF(user)
   //runPromoDiscounts(user)
   //runOnlineDiscounts(user)
    //runDynamicPrice(user)
    //runCollaborators()

  });

  
});
