class NewAccountRequest {
  constructor(page, data) {
    this.page = page;
    this.data = data || {};
  }

  async navigateToAccountRequest() {
    // Assumes user is already logged in
    await this.page.getByLabel('primary').getByLabel('My Profile').click();
    await this.page.getByLabel('My Profile Page').locator('a').click();
    await this.page.getByRole('button', { name: 'Manage' }).first().click();
    await this.page.getByLabel('Link an Account').click();
    await this.page.getByText('You can link your existing account number online.Get Started').click();
  }

  async fillAndSubmitRequest() {
    const p = this.page;
    // If the flow asks whether linking existing account, choose No then Get Started
    try {
      await p.getByText('No', { exact: true }).click();
    } catch (e) {
      // ignore if not present
    }
    await p.getByRole('button', { name: 'Get Started' }).click();

    await p.getByLabel('Company Name').click();
    await p.getByLabel('Company Name').fill(this.data.companyName || 'test');
    await p.getByLabel('countryCode').click();
    await p.getByLabel('countryCode').fill(this.data.country || 'india');
    await p.getByText('India').click();
    await p.getByLabel('Street Address').click();
    await p.getByLabel('Street Address').fill(this.data.street || 'street');
    await p.getByRole('combobox', { name: 'Enter City, State or Zip Code' }).click();
    await p.getByRole('combobox', { name: 'Enter City, State or Zip Code' }).fill(this.data.city || 'Mumbai');
    await p.getByText('MUMBAI, MH 365560').click();
    await p.getByLabel('Name of Contact').click();
    await p.getByLabel('Name of Contact').fill(this.data.contactName || 'test');
    await p.getByLabel('Phone Number').click();
    await p.getByLabel('Phone Number').fill(this.data.phone || '1111111111');
    await p.getByLabel('Email').click();
    await p.getByLabel('Email').fill(this.data.email || 'test@test.com');
    // close any overlays and submit
    try {
      await p.getByRole('button', { name: ' Close' }).click();
    } catch (e) {
      // ignore if not present
    }
    await p.getByRole('button', { name: 'Submit' }).click();
    await p.waitForTimeout(10000);
  }
}

module.exports = NewAccountRequest;
