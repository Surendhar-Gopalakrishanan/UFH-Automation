 const dcdata = JSON.parse(JSON.stringify(require('../utilities/testdata/Delegate-name-email.json')));
class DelegatorDashboardPage {
  constructor(page ,expect) {
    this.page = page
    
    this.dcdata=dcdata
    //this.permissions = permissions
  
    this.expect = expect
    this.addressYes = '//*[@inputid="address visibility yes"]'
    this.ratesYes = '//*[@inputid="rate visibility yes"]'
    this.accountYes = '//*[@inputid="account visibility yes"]'
    this.maskAccountLink = '//*[@inputid="masking"]'
    this.requestBooking = "//*[contains(text(),'Request Booking')]"
    this.userInviteHeader = "//h2[contains(text(),' Invite An Authorized User ')]"
  }


  async inviteDelegate(combo) {
    // Fill in invite form, set permissions, submit
    await this.switchToAuthorizedUserProfile()
    await this.page.getByLabel('Invite new').click();
    await this.page.getByLabel('Enter email address').click();
    await this.page.getByLabel('Enter email address').fill(this.dcdata.emailOfDelegate);
    await this.setPermissions(combo)

    //await this.page.getByText('Authorized Users Invite An').click();
    if (combo.masked == true && combo.account == true) {
      await this.page.waitForSelector('//label[@for="masking"]');
      await this.page.locator('p-checkbox div').nth(5).click({ force: true });
    }
    else if (combo.masked == false && combo.account == true) {

      await this.page.waitForSelector('//label[@for="masking"]');
      await this.page.locator('p-checkbox div').nth(5).click({ force: true });
    }
    else {

      await this.page.locator('p-checkbox div').nth(2).click({ force: true });
    }
    await this.page.getByRole('button', { name: 'Send Invite' }).click();
    await this.page.waitForTimeout(10000)
    if (await this.page.locator(this.userInviteHeader).isVisible()) {

      await this.revokeDelegate()
      await this.inviteDelegate(combo)
    }
    else {
      await this.verifyActivePendingInviteList(this.dcdata.emailOfDelegate)

    }
  }
  async revokeDelegate() {
    // Locate delegate row and click "Revoke"
    await this.switchToAuthorizedUserProfile()
    await this.page.waitForTimeout(10000)
    if (await this.page.locator(`//*[@automationdata_id="PENDING_INVITE"]//child::span[contains(@title,'${this.dcdata.emailOfDelegate}')]`).isVisible()) {
      await this.page.locator(`//*[@automationdata_id="PENDING_INVITE"]//child::span[contains(@title,'${this.dcdata.emailOfDelegate}')]//parent::*//parent::*//parent::*//following-sibling::div//button`).click()
      await this.expect(this.page.getByRole('button', { name: 'Yes, revoke invite' })).toBeVisible();
      await this.page.getByRole('button', { name: 'Yes, revoke invite' }).click();
      await this.validateToastMessages(this.dcdata.emailOfDelegate, this.dcdata.nameOfDelegate,"inviteRevoked")
    }
    else {
      //ACTIVE_TEAM
      await this.page.locator(`//*[@automationdata_id="ACTIVE_TEAM"]//child::span[contains(@title,'${this.dcdata.emailOfDelegate}')]//parent::*//parent::*//parent::*//following-sibling::div//span[contains(@class,'upsscs-icon-useraccepted')]`).click()
      await this.page.getByRole('button', { name: ' Remove authorized user ' }).click();
      await this.expect(this.page.getByRole('button', { name: 'Yes, remove user' })).toBeVisible();
      await this.page.getByRole('button', { name: 'Yes, remove user' }).click();
    }

  }
  async switchToAuthorizedUserProfile() {
    await this.page.getByLabel('My Profile').nth(0).click();
    await this.page.getByLabel('My Authorized Users').locator('a').click();
  }
  async setPermissions(combo) {
    if (combo.addressBook == true && combo.rates == true && combo.account == true && combo.masked == true) {
      await this.setAddressBookYes()
      await this.setAccountYes()
      await this.setRatesYes()
      await this.setMaskAccount()


    }
    else if (combo.addressBook == false && combo.rates == false && combo.account == false && combo.masked == false) {

    }
    else if (combo.addressBook == true && combo.rates == false && combo.account == false && combo.masked == false) {
      await this.setAddressBookYes()
    }
    else if (combo.addressBook == false && combo.rates == false && combo.account == true && combo.masked == true) {
      await this.setAccountYes()
      await this.setMaskAccount()
    }

    else if (combo.addressBook == false && combo.rates == false && combo.account == true && combo.masked == false) {
      await this.setAccountYes()
    }
    else if (combo.addressBook == false && combo.rates == true && combo.account == false && combo.masked == false) {
      await this.setRatesYes()
    }
    else if (combo.addressBook == false && combo.rates == true && combo.account == true && combo.masked == false) {
      await this.setRatesYes()
      await this.setAccountYes()
    }
    else if (combo.addressBook == true && combo.rates == true && combo.account == true && combo.masked == false) {
      await this.setAccountYes()
      await this.setRatesYes()
      await this.setAccountYes()
    }
    else if (combo.addressBook == true && combo.rates == false && combo.account == true && combo.masked == true) {
      await this.setAddressBookYes()
      await this.setAccountYes()
      await this.setMaskAccount()
    }
    else if (combo.addressBook == true && combo.rates == false && combo.account == true && combo.masked == false) {
      await this.setAddressBookYes()
      await this.setAccountYes()

    }
    else if (combo.addressBook == true && combo.rates == true && combo.account == false && combo.masked == false) {
      await this.setAddressBookYes()
      await this.setRatesYes()

    }
    else { }

  }
  async setAddressBookYes() {
    await this.page.locator(this.addressYes).click()
  }
  async setRatesYes() {
    await this.page.locator(this.ratesYes).click()
  }
  async setAccountYes() {
    await this.page.locator(this.accountYes).click()
  }
  async setMaskAccount() {

    const locator1 = await this.page.locator('p-checkbox div input').nth(0)
    await locator1.dispatchEvent('click');
    await this.page.waitForSelector("//*[contains(text(),'Only account numbers will be masked, addresses linked would remain visible')]");
    await this.expect(this.page.locator("//*[contains(text(),'Only account numbers will be masked, addresses linked would remain visible')]")).toBeVisible();
  }
  async validateUpserEmailInviteError() {

    await this.page.waitForSelector("//*[@aria-label='My Profile']")
    await this.page.getByLabel('My Profile').click();
    await this.page.getByLabel('My Authorized Users').locator('a').click();
    await this.page.getByLabel('Invite new').click();
    await this.page.getByLabel('Enter email address').click();
    await this.page.getByLabel('Enter email address').fill(this.dcdata.emailOfUpser);
    await this.setAddressBookYes()
    await this.expect(this.page.locator("//*[contains(text(),'Invalid email address. UPS Employee IDs cannot be authorized users.')]")).toBeVisible();

  }
  async verifylogDownload() {
    await this.switchToAuthorizedUserProfile()
    const responsePromise = this.page.waitForResponse(response => response.url().includes("auditlog"));
    await this.page.locator('//*[@automationdata_id="link_downloadLogs"]').click();
    const response = await responsePromise;
    console.log(response.status)

    await this.expect(response.ok()).toBeTruthy();
  }
  async verifyActivePendingInviteList() {

    await this.expect(this.page.locator(`//*[@automationdata_id="PENDING_INVITE"]//child::span[contains(@title,'${this.dcdata.emailOfDelegate}')]`)).toBeVisible()
  }
  async verifyAuthrizedUserListView() {

  }
  async verifyResendInvite()
  {
await this.switchToAuthorizedUserProfile()
await this.page.locator('div').filter({ hasText: /^Resend$/ }).nth(1).click();
  await this.page.getByRole('button', { name: 'Yes, resend invite' }).click();
 await this.validateToastMessages(this.dcdata.emailOfDelegate,this.dcdata.nameOfDelegate,"inviteSent")
  

  }
  async validateToastMessages(email, username, status)
  {
    if(status==="inviteSent")
    {
      await this.expect(this.page.locator('p-toastitem')).toMatchAriaSnapshot(`
    - heading "Invite Sent" [level=6]
    - paragraph:
      - text: Your invite to
      - strong: ${username}
      - text: (
      - strong: ${email}
      - text: ) has been sent successfully. The invite will expire in 7 days.
    - button "Close"
    `);
    }
    else if(status==="inviteAccepted")
    {}
    else if(status==="inviteDenied")
    {
    }
    else if(status==="inviteRevoked"){
       await this.expect(this.page.locator('p-toastitem')).toMatchAriaSnapshot(`
    - heading "User invite to ${username} revoked" [level=6]:
      - strong: ${username}
    - paragraph:
      - text: User invite to
      - strong: ${username}
      - text: (
      - strong: ${email}
      - text: ) has been revoked successfully.
    - button "Close"
    `);
    }
    else {console.log("toast not captured")}
  }
}
module.exports = DelegatorDashboardPage;