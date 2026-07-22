/**
 * Ocean Brokerage Handler
 * Manages UPS Custom Brokerage selection logic for Ocean LCL/FCL bookings
 */

class OceanBrokerageHandler {
  constructor(page, data) {
    this.page = page;
    this.data = data;
    this.config = {
      selectors: {
        upsCustomBrokerageCheckbox: '#upsCustomBrokerage',
        importBrokerageCheckbox: '#importBrokerage',
        exportBrokerageCheckbox: '#exportBrokerage',
        importBrokerageAmount: '.import-brokerage-amount',
        exportBrokerageAmount: '.export-brokerage-amount',
        brokerInfoFields: '.broker-info-fields',
        brokerCompany: '#brokerCompany',
        brokerContact: '#brokerContact',
        brokerPhone: '#brokerPhone',
        brokerEmail: '#brokerEmail',
        validationError: '.brokerage-validation-error'
      },
      messages: {
        selectBrokerageOption: 'Please select at least one brokerage option (Import or Export)',
        brokerInfoRequired: 'Please provide broker information when not using UPS Custom Brokerage',
        requiredFields: 'Please fill in all required broker fields: Company, Contact Name, Phone, Email'
      }
    };
  }

  async initialize() {
    const rateCardData = this.data.rateCard || {};
    const preSelectedBrokerage = {
      import: rateCardData.importBrokerage || false,
      export: rateCardData.exportBrokerage || false,
      hasAny: (rateCardData.importBrokerage || rateCardData.exportBrokerage) || false
    };

    try {
      if (preSelectedBrokerage.hasAny) {
        await this.handlePreselectedBrokerage(preSelectedBrokerage);
      } else {
        await this.handleNoBrokeragePreselected();
      }

      await this.setupEventListeners(preSelectedBrokerage);
      
      return {
        validated: true,
        preSelectedBrokerage,
        message: 'Brokerage configuration loaded'
      };
    } catch (error) {
      console.error(`Error in oceanBrokerageConditionCheck: ${error.message}`);
      return {
        validated: false,
        error: error.message
      };
    }
  }

  async handlePreselectedBrokerage(preSelected) {
    await this.page.check(this.config.selectors.upsCustomBrokerageCheckbox);
    
    if (preSelected.import) {
      await this.page.check(this.config.selectors.importBrokerageCheckbox);
      await this.page.waitForSelector(this.config.selectors.importBrokerageAmount, { visible: true });
    } else {
      await this.page.uncheck(this.config.selectors.importBrokerageCheckbox);
    }
    
    if (preSelected.export) {
      await this.page.check(this.config.selectors.exportBrokerageCheckbox);
      await this.page.waitForSelector(this.config.selectors.exportBrokerageAmount, { visible: true });
    } else {
      await this.page.uncheck(this.config.selectors.exportBrokerageCheckbox);
    }
    
    await this.toggleBrokerInfoFields(false);
  }

  async handleNoBrokeragePreselected() {
    await this.page.uncheck(this.config.selectors.upsCustomBrokerageCheckbox);
    await this.page.uncheck(this.config.selectors.importBrokerageCheckbox);
    await this.page.uncheck(this.config.selectors.exportBrokerageCheckbox);
    
    await this.page.evaluate((importSel, exportSel) => {
      const importCheckbox = document.querySelector(importSel);
      const exportCheckbox = document.querySelector(exportSel);
      if (importCheckbox) importCheckbox.disabled = true;
      if (exportCheckbox) exportCheckbox.disabled = true;
    }, this.config.selectors.importBrokerageCheckbox, this.config.selectors.exportBrokerageCheckbox);
    
    await this.toggleBrokerInfoFields(true);
  }

  async toggleBrokerInfoFields(enable) {
    await this.page.evaluate((selector, shouldEnable) => {
      const fields = document.querySelector(selector);
      if (fields) {
        fields.style.display = shouldEnable ? 'block' : 'none';
        const inputs = fields.querySelectorAll('input, select, textarea');
        inputs.forEach(input => input.disabled = !shouldEnable);
      }
    }, this.config.selectors.brokerInfoFields, enable);
  }

  async setupEventListeners(preSelected) {
    // This would be implemented based on your framework
    // For Playwright, you'd handle this through page interactions
  }

  async validate() {
    const isUPSChecked = await this.page.isChecked(this.config.selectors.upsCustomBrokerageCheckbox);
    const isImportChecked = await this.page.isChecked(this.config.selectors.importBrokerageCheckbox);
    const isExportChecked = await this.page.isChecked(this.config.selectors.exportBrokerageCheckbox);
    
    if (isUPSChecked && !isImportChecked && !isExportChecked) {
      await this.showError(this.config.messages.selectBrokerageOption);
      return false;
    }
    
    if (!isUPSChecked) {
      const brokerCompany = await this.page.inputValue(this.config.selectors.brokerCompany);
      const brokerContact = await this.page.inputValue(this.config.selectors.brokerContact);
      const brokerPhone = await this.page.inputValue(this.config.selectors.brokerPhone);
      const brokerEmail = await this.page.inputValue(this.config.selectors.brokerEmail);
      
      if (!brokerCompany || !brokerContact || !brokerPhone || !brokerEmail) {
        await this.showError(this.config.messages.requiredFields);
        return false;
      }
    }
    
    return true;
  }

  async showError(message) {
    await this.page.evaluate((selector, msg) => {
      const errorElement = document.querySelector(selector);
      if (errorElement) {
        errorElement.textContent = msg;
        errorElement.style.display = 'block';
      }
    }, this.config.selectors.validationError, message);
  }

  async updateChargeBreakdown() {
    const isUPSChecked = await this.page.isChecked(this.config.selectors.upsCustomBrokerageCheckbox);
    const isImportChecked = await this.page.isChecked(this.config.selectors.importBrokerageCheckbox);
    const isExportChecked = await this.page.isChecked(this.config.selectors.exportBrokerageCheckbox);
    
    if (isUPSChecked) {
      if (isImportChecked) {
        this.data.charges.importBrokerage = this.data.rateCard.importBrokerageAmount || 0;
      } else {
        delete this.data.charges.importBrokerage;
      }
      
      if (isExportChecked) {
        this.data.charges.exportBrokerage = this.data.rateCard.exportBrokerageAmount || 0;
      } else {
        delete this.data.charges.exportBrokerage;
      }
    } else {
      delete this.data.charges.importBrokerage;
      delete this.data.charges.exportBrokerage;
    }
    
    this.data.totalAmount = Object.values(this.data.charges).reduce((sum, charge) => sum + charge, 0);
  }
}

module.exports = OceanBrokerageHandler;