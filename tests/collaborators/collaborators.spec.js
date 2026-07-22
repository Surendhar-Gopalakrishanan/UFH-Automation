import { test, expect } from '@playwright/test';
import { rawListeners } from 'process';
const Collaborators=require("../../pages/collaborators")


async function runTests() {
    //const userType = user.userType;  // Set the userType for the current user
    //console.log("Running tests for user:", user.username, "with userType:", user.userType);
  
    test(`Collaborators`, async ({ page })=> {

        const collab = new Collaborators(page);
       
        // Perform the login and booking steps
        await collab.acceptInviteForAllCollaborators()
    });
    
  }
  
  // Export the function so it can be used in the runner
  module.exports = runTests;



