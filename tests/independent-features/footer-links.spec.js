const { chromium } = require('playwright');
const fs = require('fs');
const local = JSON.parse(JSON.stringify(require('../../utilities/test-data/locale.json')))
import { test, expect } from '@playwright/test';


   for(const locale of local)
  {
              test(`Footer links for  ${locale.country}`, async ({page}) =>
                  {
                      
                      //const login=new LoginPage(page,"GUEST")
                      
                  

   await page.goto(`https://scsappsuat.ups.com/forwardinghub/${locale.country}/quotes/ngflow`) // Replace with your target URL
  
  await page.waitForTimeout(20000);
if(await page.locator('//*[@class="radio-button__control"]').nth(0).isVisible())
    {
        await page.locator('//*[@class="radio-button__control"]').nth(0).click()
        await page.locator('//*[@id="consent_prompt_submit"]').click()
    }
  // Get all footer links (adjust selector as needed)
  const footerLinks = await page.$$eval('.ups-footer_expand li a', links =>
    //const linkslocator = await page.locator('//*[@id="ups-footer_custServeLinks"]');
  
    //const footerLinks = await linkslocator.all('li', links =>
    links.map(link => ({
 
      text: link.textContent.trim(),
      href: link.href
    }))
)

  const results = [];

  for (const link of footerLinks) {
    // Navigate to the link directly to avoid navigation issues
    //const response = await page.goto(link.href, { waitUntil: 'networkidle' });

    //const status = response?.status() || 0;
    //const is404 = status === 404;

    results.push({
      text: link.text,
      url: link.href,
      //status,
      //is404
    });
    

    // Optionally go back to base page after each check
    //await page.goto(baseUrl);
  }

  // Save results to JSON
  const filePath = `utilities/footer-links/${locale.country}/footer_links_status.json`;
  //fs.writeFileSync('footer_links_status.json', JSON.stringify(results, null, 2));
  fs.writeFileSync(filePath, JSON.stringify(results, null, 2));

  console.log('✅ Footer link check completed. Results saved to footer_links_status.json');

 

 });

  }