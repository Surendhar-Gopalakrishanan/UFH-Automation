
const dcdata = JSON.parse(JSON.stringify(require('../utilities/testdata/Delegate-name-email.json')));
class DelegateDashboardPage {
    constructor(page, expect, permissions) {
        this.page = page
        this.dcdata = dcdata
        this.permissions = permissions
        this.expect = expect
        this.addressBookOriginDisabled = '//*[@automationdata_id="addressbookoriginid" and @disabled]'
        this.addressBookOriginEnabled = '//*[@automationdata_id="addressbookoriginid"]'
        this.addressBookTab = "//span[contains(text(),'Addresses')]"
        this.addressTabVisibility = "//*[contains(text(),' My Saved Addresses ')]"
        this.closeAddressModal = "//span[@class='upsscs-icon-cross']"
        this.ratesYes = '//*[@inputid="rate visibility yes"]'
        this.linkAccountOrigin = '//*[@automationdata_id="linkedaccountorignid"]/div[contains(@class, "upsgff-disabled-effect")]'
        this.linkAccountDestination = '//*[@automationdata_id="linkedaccountdestinationid"]/div[contains(@class, "upsgff-disabled-effect")]'
        this.linkAccountOriginPermissionYes = '//*[@automationdata_id="linkedaccountorignid"] [contains(@class, "ng-valid")]'
        this.linkAccountDestinationPermissionYes = '//*[@automationdata_id="linkedaccountdestinationid"] [contains(@class, "ng-valid")]'
        this.linkedAccountText = '//li[@role="option"]/div'
        this.linkAccountOption = '//*[@aria-label="Bill to Account"]'
        this.shipmentTotalOnRateCard = '//*[contains(@class,"price-container")]/div/p[2]'
        this.editShipment = "//*[contains(text(),'Edit Shipment')]"
        this.requestBook = "//*[text()='Book ']"
        this.maskedConsigneeAccountNumberOnBookingStep2 = "//*[@name='nulliyayoramfo']"
        this.maskedChargesOnCHargeSummary = "//*[@id='quoteAmount']/following-sibling::span"
        this.maskedAccountNumberInQuoteDetails = "//*[contains(text(),'Consignee Account Number')]/parent::dt/following-sibling::dd/p"
        this.maskedrateOnActivityFeed = '//*[@class="upsscs-readerTxt"][2]'
        this.maskedChargesOnQuoteDetails = '.breakup-container div dd p span'
        this.requestBooking = "//*[contains(text(),'Request Booking')]"
        this.noOfDelegates = '//*[@automationdata_id="TEAM_MEMBERSHIPS"]/div'
        this.noOfInactiveUsers = '//*[@automationdata_id="INACTIVE_TEAM"]/div'
        this.noOfPendingUsers = '//*[@automationdata_id="PENDING_TEAM"]/div'
    }

    async acceptInvite() {

        await this.page.getByLabel('My Profile').click();
        await this.page.getByLabel('My Authorized Users').locator('a').click();
        //await expect(this.page.getByRole('heading', { name: 'You have 1 new invites' })).toBeVisible();
        await this.page.getByLabel('Accept').click();

    }
    async acceptInviteFromDashboard() {
        await this.page.getByRole('link', { name: 'Dashboard' }).click();
        await this.page.getByRole('button', { name: ' Action needed. You’ve' }).click();
        await this.expect(this.page.getByLabel('Action needed. You’ve')).toContainText(this.dcdata.emailOfDelegator)
        await this.page.getByLabel('Accept').click();

    }


    async validatePermissionsOnQuotePage(combo) {
        await this.switchToDelegatorProfile(this.dcdata.nameOfDelegator);
        if (combo.addressBook == true && combo.rates == true && combo.account == true && combo.masked == true) {
            await this.verifyAddressBookIsEnabled();
            await this.verifyLinkAccountIsEnabled();
            await this.verifyAccountIsMasked();
        }
        else if (combo.addressBook == false && combo.rates == false && combo.account == false && combo.masked == false) {
            await this.verifyLinkAccountIsDisabled()
            await this.verifyAddressBookIsDisabled()
        }
        else if (combo.addressBook == true && combo.rates == false && combo.account == false && combo.masked == false) {
            await this.verifyLinkAccountIsDisabled()
            await this.verifyAddressBookIsEnabled()
        }
        else if (combo.addressBook == false && combo.rates == false && combo.account == true && combo.masked == true) {
            await this.verifyAddressBookIsDisabled()
            await this.verifyLinkAccountIsEnabled();
            await this.verifyAccountIsMasked();
        }

        else if (combo.addressBook == false && combo.rates == false && combo.account == true && combo.masked == false) {
            await this.verifyAddressBookIsDisabled()
            await this.verifyLinkAccountIsEnabled();
            await this.verifyAccountIsNotMasked();
        }
        else if (combo.addressBook == false && combo.rates == true && combo.account == false && combo.masked == false) {
            await this.verifyAddressBookIsDisabled()
            await this.verifyLinkAccountIsDisabled()
        }
        else if (combo.addressBook == false && combo.rates == true && combo.account == true && combo.masked == false) {
            await this.verifyAddressBookIsDisabled()
            await this.verifyLinkAccountIsEnabled();
            await this.verifyAccountIsNotMasked();

        }
        else if (combo.addressBook == true && combo.rates == true && combo.account == true && combo.masked == false) {
            await this.verifyAddressBookIsEnabled();
            await this.verifyLinkAccountIsEnabled();
            await this.verifyAccountIsNotMasked();
        }
        else { }


    }
    async validatePermissionsOnRateCardPage(combo) {
        const shopmentTotalLocator = await this.page.locator(this.shipmentTotalOnRateCard).nth(0);
        await shopmentTotalLocator.waitFor({ state: 'visible' });
        if (combo.rates == true) {
            const shipmentTotalValue = await this.page.locator(this.shipmentTotalOnRateCard).nth(0).innerText();
            await this.verifyTrueRatePermission(shipmentTotalValue);
            console.log(shipmentTotalValue)

        }
        else {
            const shipmentTotalValue = await this.page.locator(this.shipmentTotalOnRateCard).nth(0).innerText();
            await this.verifyNoRatePermission(shipmentTotalValue);
            console.log(shipmentTotalValue)
        }


    }
    async switchToDelegatorProfile() {
        await this.page.waitForTimeout(10000);
        // await this.page.locator('//*[contains(text(),"Switch to this profile ")]').nth(0).click();
        await this.page.getByLabel('Viewing as').click();
        await this.page.waitForTimeout(10000);
        await this.page.getByRole('button', { name: this.dcdata.nameOfDelegator }).click();
        await this.page.getByRole('button', { name: 'Make switch' }).click();
        await this.page.getByRole('link', { name: 'Quote' }).click();
        await this.page.getByRole('link', { name: 'Quote' }).click();
    }
    async verifyLinkAccountIsDisabled() {
        await this.expect(this.page.locator(this.linkAccountOrigin)).toBeVisible();
        await this.expect(this.page.locator(this.linkAccountDestination)).toBeVisible();
    }
    async verifyLinkAccountIsEnabled() {
        await this.expect(this.page.locator(this.linkAccountOriginPermissionYes)).toBeVisible();
        await this.expect(this.page.locator(this.linkAccountDestinationPermissionYes)).toBeVisible();
    }
    async verifyAddressBookIsDisabled() {
        this.expect(this.page.locator(this.addressBookOriginDisabled).nth(0)).toBeVisible();
        //  await this.expect(this.page.locator(this.addressBookDestination)).toBeDisabled();
    }
    async verifyAddressBookIsEnabled() {
        await this.page.locator(this.addressBookOriginEnabled).nth(1).click();
        await this.page.locator(this.addressBookTab).click();
        await this.expect(this.page.locator(this.addressTabVisibility)).toBeVisible();
        await this.page.locator(this.closeAddressModal).click();

    }
    async verifyAccountIsMasked() {
        await this.page.locator(this.linkAccountOriginPermissionYes).click()
        await this.page.locator(this.linkAccountOption).nth(0).click()
        const accountText = await this.page.locator(this.linkedAccountText).nth(1).textContent()
        console.log(accountText)
        await this.expect(await this.page.locator(this.linkedAccountText).nth(1)).toContainText("XXXXX")
    }
    async verifyAccountIsNotMasked() {
        await this.page.locator(this.linkAccountOriginPermissionYes).click()
        await this.page.locator(this.linkAccountOption).nth(0).click()
        const accountText = await this.page.locator(this.linkedAccountText).nth(1).textContent()
        console.log(accountText)
    }
    async verifyTrueRatePermission(shipmentTotalAmount) {
        const hasNumbers = /[0-9]/.test(shipmentTotalAmount);
        await this.expect(hasNumbers).toBeTruthy();
        await console.log(`${shipmentTotalAmount} is not masked`)
    }
    async verifyNoRatePermission(shipmentTotalAmount) {
        const isMasked = shipmentTotalAmount.includes("XXX");
        const hasNoNumbers = !/\d/.test(shipmentTotalAmount);
        await this.expect(isMasked).toBeTruthy();
        await this.expect(hasNoNumbers).toBeTruthy();
        console.log(`${shipmentTotalAmount} is  masked`)
    }
    async denyInvite() {
        await this.page.getByLabel('My Profile').click();
        await this.page.getByLabel('My Authorized Users').locator('a').click();
        await this.page.locator('//*[@automationdata_id="info-btn"]').nth(1).click()

        await this.validateToastMessages(this.dcdata.emailOfDelegator, this.dcdata.nameOfDelegator, "inviteDenied")

    }
    async requestQuote() {
        await this.page.waitForSelector(this.editShipment)
        if (await this.page.locator(this.requestBook).first().isVisible()) {

            await this.page.locator(this.requestBook).first().click();
        }
    }
    async clickOnQuodetDetailsOnBookingPage() {
        await this.page.locator('//*[@automationdata_id="modalquotedetailid"]').click()
    }
    async clickOnQuoteDetailsOnRateCard() {
        await this.page.locator("//*[contains(text(),'Details')]").nth(1).click();
    }
    async validatePermissionOnQuoteDetails() {

        const accountNumber = await this.page.locator(this.maskedAccountNumberInQuoteDetails).innerText()
        await this.verifyAccountNumberIsMasked(accountNumber);
        await this.page.waitForTimeout(1000)
        const count = await this.page.locator(this.maskedChargesOnQuoteDetails).count();
        for (let i = 1; i < count; i++) {
            const element = this.page.locator(this.maskedChargesOnQuoteDetails).nth(i);
            const text = await element.textContent();
            console.log(text);

            if (text === "TBD") {
                console.log("it is TBD")
            }
            else {
                await this.verifyValueIsMasked(text)
            }
        }

        await this.page.locator('//*[@class="upsscs-icon-cross"]').nth(0).click()
    }
    async clickOnRequestQuote() {
        await this.page.locator(this.requestBooking).first().click();
    }

    async validateCompanyNameIsmasked() {
        const companyName = await this.page.locator(this.maskedConsigneeAccountNumberOnBookingStep2).innertext()
        await this.verifyValueIsMasked(companyName)
    }


    async validateChargesOnChargeSummaryPage() {
        // loop thorugh this and take out its innertext and pass in this //*[@id="quoteAmount"]/following-sibling::span
        await this.page.waitForTimeout(15000)

        const count = await this.page.locator(this.maskedChargesOnCHargeSummary).count();
        for (let i = 1; i < count; i++) {
            const element = this.page.locator(this.maskedChargesOnCHargeSummary).nth(i);
            const text = await element.textContent();
            console.log(` charge summary on booking step 3 ${text}`);

            if (text === "TBD") {
                console.log("it is TBD")
            }
            else {
                await this.verifyValueIsMasked(text)
            }
        }
    }
    async validateRequestPickupCTA() {
        await this.page.getByRole('link', { name: 'Book', exact: true }).click();
        await this.expect(this.page.locator('//*[@data-link_name="Start New Pickup" and @data-destination_url="/quotes/request/pickup"]')).toBeVisible();
        await this.expect(this.page.locator('ups-gff-booking-dashboard-wrapper')).toMatchAriaSnapshot(`
    - text: Request a Pickup
    - button "Start New Pickup " [disabled]
    `);
    }
    async verifyValueIsMasked(value) {
        const isMasked = value.includes("XXX");
        const hasNoNumbers = !/\d/.test(value);
        await this.expect(isMasked).toBeTruthy();
        await this.expect(hasNoNumbers).toBeTruthy();
        console.log(`${value} is  masked`)
    }
    async verifyAccountNumberIsMasked(value) {
        const isMasked = value.includes("XXXXX");
        //const hasNoNumbers=!/\d/.test(value);
        await this.expect(isMasked).toBeTruthy();
        //await this.expect(hasNoNumbers).toBeTruthy();
        console.log(`${value} is  masked`)
    }
    async validateListOfTeamsYouAreOnList() {
        await this.page.waitForTimeout(5000)
        const noOfDelegates = await this.page.locator(this.noOfDelegates).count()
        console.log(`list has ${noOfDelegates}`)
        if (noOfDelegates >= 1) {
            await this.page.getByLabel('Viewing as').click();
            const countOfSwitchAsList = await this.page.locator('//*[@data-pc-name="scroller"]/div/button').count()
            await this.expect(countOfSwitchAsList).toEqual(noOfDelegates)
            console.log(`list has ${countOfSwitchAsList}`)
            ////*[@data-pc-name="scroller"]/div/button
        }
    }
    async validateInacticePastUsersList() {
        //automationdata_id="INACTIVE_TEAM"
        await this.page.waitForTimeout(5000)
        const noOfInactiveUsers = await this.page.locator(this.noOfInactiveUsers).count()
        console.log(`list has ${noOfInactiveUsers}`)
        if (noOfInactiveUsers >= 1) {
            const header = await this.page.locator('//span[contains(text(),"Inactive")]').innerText();
            console.log(header)
            await this.expect(header).toContainText(noOfInactiveUsers)

            ////*[@data-pc-name="scroller"]/div/button
        }

    }
    async validatePendingExpiredUsersList() {
        const header = await this.page.locator('//span[contains(text(),"Pending")]').innerText();
        console.log(`header is ${header}`)
        const noOfPendingUsers = await this.page.locator(this.noOfPendingUsers).count()
        console.log(`list has ${noOfPendingUsers}`)
        if (noOfPendingUsers >= 1) {
            const header = await this.page.locator('//span[contains(text(),"Pending")]').innerText();
            console.log(`header is ${header}`)
            await this.expect(header).toContainText(noOfPendingUsers)

            ////*[@data-pc-name="scroller"]/div/button
        }
    }
    async validateToastMessages(email, username, status) {
        if (status === "inviteSent") {
            await expect(page.locator('p-toastitem')).toMatchAriaSnapshot(`
    - heading "Invite Sent" [level=6]
    `);
        }
        else if (status === "inviteAccepted") {

            await this.expect(this.page.locator('p-toastitem')).toMatchAriaSnapshot(`
          - heading "Invite Accepted" [level=6]
          - paragraph:
            - text: Authorized access invite from
            - strong: ${username}
            - text: (
            - strong: ${email}
            - text: ) accepted successfully.
          - button "Switch to Amrita Jha’s profile":
            - strong: Amrita Jha’s
          - button "Close"
          `);

        }
        else if (status === "inviteDenied") {
            //await this.expect(this.page.locator('p-toastitem')).toMatchAriaSnapshot(`- heading "Invite Denied" [level=6]`);

            //await page.locator('div').filter({ hasText: 'Invite DeniedAuthorized' }).nth(2).click();
            await this.expect(this.page.locator('p-toastitem')).toMatchAriaSnapshot(`
    - heading "Invite Denied" [level=6]
    - paragraph:
      - text: Authorized access invite from
      - strong: ${username}
      - text: (
      - strong: ${email}
      - text: ) denied successfully.
    - button "Close"
    `);
        }
        else if (status === "inviteRevoked") {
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
        else { console.log("toast not captured") }
    }


}
module.exports = DelegateDashboardPage;