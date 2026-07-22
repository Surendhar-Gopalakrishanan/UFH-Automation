// utilities/ddp-helpers.js
class DDPHelpers {
  static async createDDPQuoteForTesting(page, testData) {
    // Helper to create quotes with DDP for testing requote/rebook scenarios
    const quoteAPI = await page.request.post('/api/quotes', {
      data: {
        origin: testData.fromCountry,
        destination: 'United States', // Non-Brazil to allow DDP initially
        incoterm: 'DDP',
        mode: testData.mode
      }
    });
    
    return await quoteAPI.json();
  }

  static async validateIncotermOptions(page, expectedOptions, excludedOptions = []) {
    const incotermDropdown = "#incoterm";
    await page.click(incotermDropdown);
    
    const options = await page.$$eval("//ul[@role='listbox']/li", elements => 
      elements.map(el => el.textContent.trim())
    );
    
    // Verify expected options are present
    for (const option of expectedOptions) {
      if (!options.includes(option)) {
        throw new Error(`Expected incoterm option "${option}" not found`);
      }
    }
    
    // Verify excluded options are not present  
    for (const option of excludedOptions) {
      if (options.includes(option)) {
        throw new Error(`Excluded incoterm option "${option}" should not be present`);
      }
    }
    
    return options;
  }

  static async waitForBannerMessage(page, timeout = 10000) {
    const bannerSelector = "//div[@class='banner-message']";
    await page.waitForSelector(bannerSelector, { timeout });
    return await page.textContent(bannerSelector);
  }

  static getBrazilTestRoutes() {
    return [
      {
        from: { country: 'United States', city: 'NEW YORK, NY 10001' },
        to: { country: 'Brazil', city: 'SAO PAULO, 01310-300' },
        mode: 'air'
      },
      {
        from: { country: 'China', city: 'SHANGHAI, 200001' },
        to: { country: 'Brazil', city: 'SANTOS, 11010-900' },
        mode: 'ocean'
      },
      {
        from: { country: 'Germany', city: 'HAMBURG, 20095' },
        to: { country: 'Brazil', city: 'RIO DE JANEIRO, 20040-020' },
        mode: 'air'
      }
    ];
  }

  static getNonBrazilTestRoutes() {
    return [
      {
        from: { country: 'United States', city: 'NEW YORK, NY 10001' },
        to: { country: 'United Kingdom', city: 'LONDON, W1A 0AX' },
        mode: 'air'
      },
      {
        from: { country: 'China', city: 'SHANGHAI, 200001' },
        to: { country: 'Germany', city: 'HAMBURG, 20095' },
        mode: 'ocean'
      }
    ];
  }
}

module.exports = DDPHelpers;