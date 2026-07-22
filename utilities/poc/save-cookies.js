// Save cookies after login (e.g. inside a script or manually after codegen)
const fs = require('fs');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://scsappsuat.ups.com/');
  // Manually login during this session

  console.log('Please log in manually...');
  await page.pause(); // Wait until login is done

  const cookies = await context.cookies();
  fs.writeFileSync('cookies.json', JSON.stringify(cookies, null, 2));

  await browser.close();
})();
