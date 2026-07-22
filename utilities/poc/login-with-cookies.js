const { chromium } = require('playwright');
 
(async () => {
  const cookieJSON = [
    {
      name: "session_ups_com",
      value: "%7B%22visits%22%3A202%2C%22start%22%3A1740748019454%2C%22last_visit%22%3A1753096026289%2C%22url%22%3A%22https%3A%2F%2Fscsappsuat.ups.com%2Fforwardinghub%2Fus%2Fen%2Fquotes%2Fngflow%3FqueryParamHex%3D7b22706172616d73223a227b5c226c6f67696e53657373696f6e496e697469617465645c223a747275657d227d%22%2C%22path%22%3A%22%2Fforwardinghub%2Fus%2Fen%2Fquotes%2Fngflow%22%2C%22referrer%22%3A%22%22%2C%22referrer_info%22%3A%7B%22host%22%3A%22%22%2C%22path%22%3A%22blank%22%2C%22protocol%22%3A%22about%3A%22%2C%22port%22%3A80%2C%22search%22%3A%22%22%2C%22query%22%3A%7B%7D%7D%2C%22search%22%3A%7B%22engine%22%3Anull%2C%22query%22%3Anull%7D%2C%22prev_visit%22%3A1752591343050%2C%22time_since_last_visit%22%3A504683239%2C%22version%22%3A0.4%7D",
      domain: ".ups.com",
      path: "/",
      httpOnly: true,
      secure: true,
      sameSite: "Lax",
      expires: Math.floor(Date.now() / 1000) + 3600 // Add expiration to ensure cookie is valid
    },
    {
      name: "sharedsession",
      value: "eb4be54f-41d8-4ea2-85ad-be7061c1216b:m",
      domain: ".ups.com",
      path: "/",
      httpOnly: true,
      secure: true,
      sameSite: "Strict",
      expires: Math.floor(Date.now() / 1000) + 3600
    }
  ];
 
  // Launch browser
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
 
  // Inject cookies
  await context.addCookies(cookieJSON);
 
  // Open page
  const page = await context.newPage();
 
  await page.goto('https://scsappsuat.ups.com/forwardinghub/us/en/dashboard', {
    waitUntil: 'domcontentloaded'
  });
 
  // Print cookie info
  const currentCookies = await context.cookies();
  console.log('👉 Cookies after injection:', currentCookies);
 
  // Screenshot after login
  await page.screenshot({ path: 'logged-in.png' });
 
  // Optional: Keep browser open for debugging
  // await browser.close();
})();