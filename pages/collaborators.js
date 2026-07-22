import { test, expect } from '@playwright/test';
const fs = require('fs');
const path = require('path');
const sql = require('mssql');
const readWriteFile = require("../utilities/configs/read-write-json")
const details = require("./quote-details")
const LoginPage=require("../pages/login-page-tags")
import QuotePage from './quote-form';
import RateCard from './rate-cards';
import QuoteDetails from './quote-details';
const dbquery = require('../utilities/database/queries');

const testDataCollab = JSON.parse(JSON.stringify(require('../utilities/test-data/collaborators.json')));

//import { readwritejson } from '../utilities/configs/readwritejson.js';

class Collaborators {


  constructor(page) {

    this.page = page
    //this.testdata = testdata
    this.searchContact = "//*[@id='firstOrLastName']"
    this.createNewContactLink = "//*[contains(text(),'Create a new contact')]"
    this.nameOfContact = "//*[@id='manualContactName']"
    this.email = "//*[@id='manualEmail']"
    this.permissionsDrpdwn = "//*[@formcontrolname='permissions']"
    this.addContactBtn = "//*[contains(text(),'Add Contact')]"
    this.noContactFound = "//*[contains(text(),'No contacts found')]"
    this.sendInvite = "//*[contains(text(),'Send Invite')]"
    this.addedCollabs = "//*[contains(@class, 'upsgff-collab-personal-details')]"
    this.accept="(//*[@automationdata_id='shareacceptid'])[1]"
    this.viewAll="//*[contains(@class,'view-all')]"
    this.acceptBtn="//a[@class='check-circle']"
    this.closeIcon="//*[@class='upsscs-icon-cross']"
    this.details="//*[@automationdata_id='detailbuttonid']"
    this.searchShipment="//*[@id='ShipmentNumberAC']"




  }

 async searchContactForCollab(collaborator) {
  try {
    await this.page.locator(this.searchContact).fill(collaborator.email);
    await this.page.waitForTimeout(2000);

    if (await this.page.locator(this.noContactFound).isVisible()) {
      await this.createNewContact(collaborator);
    } else {
      await this.page.locator(this.searchContact).press('ArrowDown');
      await this.page.waitForTimeout(2000);
      await this.page.locator(this.searchContact).press('Enter');
    }
  } catch (err) {
    console.error('Exception while searching for contacts', err);
  }
}



  async createNewContact(collaborator) {
  try {
    await this.page.locator(this.createNewContact).click();
    await this.page.fill(this.nameOfContact, collaborator.name);
    await this.page.fill(this.email, collaborator.email);
    await this.page.locator(this.permissionsDrpdwn).click();
    await this.page.waitForTimeout(1000);

    const permissionOption = `//li[contains(@class, "p-dropdown-item")][.//*[contains(text(), '${collaborator.permissions}')]]`;
    await this.page.locator(permissionOption).click();

    await this.page.locator(this.addContactBtn).click();
  } catch (err) {
    console.error('Error creating new contact:', err);
  }
}


async addCollaborator() {
  const collaborators = Object.entries(this.testDataCollab)
    .filter(([key, value]) => key.startsWith('collaborator'))
    .map(([key, value]) => value);

  for (const collaborator of collaborators) {
    await this.searchContactForCollab(collaborator);
  }
}




  async sendInviteAndValidateAddedContact() {

    try {
      await this.page.locator(this.sendInvite).click();
      const numberOfCollabs = this.page.locator(this.addedCollabs);
      const collabsEmail = await numberOfCollabs.allTextContents();
      const newAddedCoolab = rowTexts.some(text => text.includes(this.testDataCollab.contactEmail));
      expect(newAddedCoolab).toBe(true);
    }
    catch (err) {
      console.error('Exception while validating added collaborator', err);
    }

  }

  async acceptInvite()
  {
    await this.page.locator(this.viewAll).click()
    await this.page.locator(this.acceptBtn).first().click()
    await this.page.locator(this.closeIcon).first().click()
  }

  async validateDetailsPage()
  {
    await this.page.locator(this.details).click()
  }

  async searchShipmentOnDashboard()
  {
    await this.page.locator(this.searchShipment).fill(quoteid)
     await this.page.locator(this.searchShipment).press('ArrowDown');
     await this.page.locator(this.searchShipment).press('Enter');
  }


  async acceptInviteForAllCollaborators()
  {
    await this.page.pause()
    for (const key in testDataCollab) {
      console.log("keyyyy :" +key)
  if (key.startsWith('collaborator')) {
    console.log("keyyyy2 :" +testDataCollab[key])
    const user = testDataCollab[key];
     console.log("keyyyy3 :" +user.userType)
    const login = new LoginPage(this.page, user.userType);
    await login.login(); 
  }
}
  }

}

module.exports = Collaborators;