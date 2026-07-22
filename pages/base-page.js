import { expect } from '@playwright/test';
import { Logger } from './logger.js';
import { retry } from './retry.js';

export class BasePage {
  constructor(page) {
    this.page = page;
  }

  /* ---------------- NAVIGATION ---------------- */

  async goto(url) {
    Logger.info(`Navigating to ${url}`);
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  async reload() {
    await this.page.reload({ waitUntil: 'networkidle' });
  }

  async waitForLoad(state = 'networkidle') {
    await this.page.waitForLoadState(state);
  }

  async getTitle() {
    return await this.page.title();
  }

  async getUrl() {
    return this.page.url();
  }

  /* ---------------- SAFE ACTIONS (RETRY) ---------------- */

  async safeClick(selector, retries = 3) {
    await retry(async () => {
      Logger.info(`Clicking ${selector}`);
      await this.page.locator(selector).click();
    }, retries);
  }

  async safeFill(selector, text, retries = 3) {
    await retry(async () => {
      Logger.info(`Filling ${selector}`);
      await this.page.locator(selector).fill(text);
    }, retries);
  }

  /* ---------------- BASIC ACTIONS ---------------- */
async click(selector, options = {}) {
  const { nth, ...clickOptions } = options;

  const locator = this.page.locator(selector);

  if (nth !== undefined) {
    await locator.nth(nth).click(clickOptions);
  } else {
    await locator.click(clickOptions);
  }
}
async selectValue(selector, option, options = {}) {
  const { nth } = options;
  const locator = this.getLocator(selector, nth);

  if (option?.label) {
    await locator.selectOption({ label: option.label });
  } else if (option?.index !== undefined) {
    await locator.selectOption({ index: option.index });
  } else {
    await locator.selectOption(option);
  }
}
async selectFromCustomDropdown(
  dropdownSelector,
  optionText,
  options = {}
) {
  const { nth } = options;

  await this.click(dropdownSelector, { nth });

  const option = this.page.locator(
    `li[role="option"][aria-label="${optionText}"]`
  );

  await option.click();
}

  async fill(selector, text, options = {}) {
  const { nth, clear = true, ...fillOptions } = options;

  const locator = this.page.locator(selector);

  if (nth !== undefined) {
    if (clear) await locator.nth(nth).fill('');
    await locator.nth(nth).fill(text, fillOptions);
  } else {
    if (clear) await locator.fill('');
    await locator.fill(text, fillOptions);
  }
}

  async type(selector, text) {
    await this.page.locator(selector).type(text);
  }

  async hover(selector) {
    await this.page.locator(selector).hover();
  }

  async press(selector, key) {
    await this.page.locator(selector).press(key);
  }

  /* ---------------- DROPDOWNS & INPUTS ---------------- */

  async selectByValue(selector, value) {
    await this.page.locator(selector).selectOption(value);
  }

  async check(selector) {
    await this.page.locator(selector).check();
  }

  async uncheck(selector) {
    await this.page.locator(selector).uncheck();
  }

  /* ---------------- GETTERS ---------------- */

  async getText(selector) {
    return await this.page.locator(selector).innerText();
  }

  async getAllTexts(selector) {
    return await this.page.locator(selector).allInnerTexts();
  }

  async getValue(selector) {
    return await this.page.locator(selector).inputValue();
  }

  async getAttribute(selector, attr) {
    return await this.page.locator(selector).getAttribute(attr);
  }

  /* ---------------- VISIBILITY & STATE ---------------- */

  async isVisible(selector) {
    return await this.page.locator(selector).isVisible();
  }

  async isHidden(selector) {
    return await this.page.locator(selector).isHidden();
  }

  async isEnabled(selector) {
    return await this.page.locator(selector).isEnabled();
  }

  async isChecked(selector) {
    return await this.page.locator(selector).isChecked();
  }

  /* ---------------- ASSERTIONS ---------------- */

  async expectVisible(selector) {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  async expectHidden(selector) {
    await expect(this.page.locator(selector)).toBeHidden();
  }

  async expectText(selector, text) {
    await expect(this.page.locator(selector)).toContainText(text);
  }

  async expectValue(selector, value) {
    await expect(this.page.locator(selector)).toHaveValue(value);
  }

  async expectUrlContains(text) {
    await expect(this.page).toHaveURL(new RegExp(text));
  }

  /* ---------------- API / NETWORK HELPERS ---------------- */

  async waitForResponse(urlPart, status = 200) {
    Logger.info(`Waiting for response: ${urlPart}`);
    return await this.page.waitForResponse(
      res => res.url().includes(urlPart) && res.status() === status
    );
  }

  async waitForRequest(urlPart) {
    Logger.info(`Waiting for request: ${urlPart}`);
    return await this.page.waitForRequest(req =>
      req.url().includes(urlPart)
    );
  }

  async mockApi(urlPart, responseBody, status = 200) {
    await this.page.route(urlPart, route =>
      route.fulfill({
        status,
        contentType: 'application/json',
        body: JSON.stringify(responseBody)
      })
    );
  }

  /**
   * Generic API mocking method with advanced features
   * @param {string|RegExp|Function} urlMatcher - URL pattern to match (string, regex, or predicate function)
   * @param {Object} options - Mock configuration options
   * @param {Object|Array|Function} options.body - Response body (object, array, or function that returns the body)
   * @param {number} options.status - HTTP status code (default: 200)
   * @param {Object} options.headers - Custom response headers
   * @param {string} options.contentType - Content type (default: 'application/json')
   * @param {number} options.delay - Delay in milliseconds before responding
   * @param {boolean} options.once - If true, mock only the first matching request
   * @param {Function} options.onRequest - Callback function to execute on each matching request
   */
  async mockApiGeneric(urlMatcher, options = {}) {
    const {
      body = {},
      status = 200,
      headers = {},
      contentType = 'application/json',
      delay = 0,
      once = false,
      onRequest = null
    } = options;

    const routeHandler = async (route, request) => {
      try {
        // Execute callback if provided
        if (onRequest) {
          await onRequest(request);
        }

        Logger.info(`Mocking API: ${request.url()} with status ${status}`);

        // Apply delay if specified
        if (delay > 0) {
          await this.page.waitForTimeout(delay);
        }

        // Determine response body
        let responseBody = body;
        if (typeof body === 'function') {
          responseBody = await body(request);
        }

        // Prepare response headers
        const responseHeaders = {
          'Content-Type': contentType,
          ...headers
        };

        // Fulfill the route
        await route.fulfill({
          status,
          headers: responseHeaders,
          body: contentType === 'application/json' 
            ? JSON.stringify(responseBody) 
            : responseBody
        });
      } catch (error) {
        Logger.error(`Error in mockApiGeneric: ${error.message}`);
        await route.abort();
      }
    };

    // Determine URL matcher
    let matcher;
    if (typeof urlMatcher === 'string') {
      matcher = url => url.includes(urlMatcher);
    } else if (urlMatcher instanceof RegExp) {
      matcher = url => urlMatcher.test(url);
    } else if (typeof urlMatcher === 'function') {
      matcher = urlMatcher;
    } else {
      throw new Error('urlMatcher must be a string, RegExp, or function');
    }

    // Set up route
    if (once) {
      await this.page.routeOnce(matcher, routeHandler);
    } else {
      await this.page.route(matcher, routeHandler);
    }
  }

  /**
   * Mock API with different responses for different HTTP methods
   * @param {string|RegExp} urlMatcher - URL pattern to match
   * @param {Object} methodResponses - Object mapping HTTP methods to response configs
   * Example: { GET: { body: {...}, status: 200 }, POST: { body: {...}, status: 201 } }
   */
  async mockApiByMethod(urlMatcher, methodResponses = {}) {
    await this.page.route(urlMatcher, async (route, request) => {
      const method = request.method();
      const config = methodResponses[method];

      if (config) {
        Logger.info(`Mocking ${method} request: ${request.url()}`);
        await this.mockApiGeneric(url => url === request.url(), {
          ...config,
          once: true
        });
        
        await route.fulfill({
          status: config.status || 200,
          headers: { 'Content-Type': 'application/json', ...config.headers },
          body: JSON.stringify(config.body || {})
        });
      } else {
        // Let the request continue if method is not mocked
        await route.continue();
      }
    });
  }

  /**
   * Remove all API route mocks
   */
  async unrouteAll() {
    await this.page.unrouteAll();
    Logger.info('All API mocks removed');
  }

  /**
   * Remove specific API route mock
   */
  async unroute(urlMatcher) {
    await this.page.unroute(urlMatcher);
    Logger.info(`API mock removed for: ${urlMatcher}`);
  }

  /* ---------------- TABS / FRAMES / ALERTS ---------------- */

  async switchToNewTab(action) {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      action()
    ]);

    await newPage.waitForLoadState();
    return newPage;
  }

  async handleDialog(accept = true, text = '') {
    this.page.once('dialog', async dialog => {
      accept ? await dialog.accept(text) : await dialog.dismiss();
    });
  }

  /* ---------------- SCROLL & SCREENSHOTS ---------------- */

  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async scrollToBottom() {
    await this.page.evaluate(() =>
      window.scrollTo(0, document.body.scrollHeight)
    );
  }

  async scrollIntoView(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async screenshot(name) {
    await this.page.screenshot({
      path: `screenshots/${name}.png`,
      fullPage: true
    });
  }
  // wait for methods
  async waitForTimeout(timeout) {
    await this.page.waitForTimeout(timeout);
  }
  async waitForSelector(selector, options = {}, timeout) {
    const waitOptions = { ...options };
    if (timeout !== undefined) waitOptions.timeout = timeout;
    await this.page.waitForSelector(selector, waitOptions);
  }
  // wat for a network call to complete to after clicking on a specific element and then wait for another element to appear on the page
  async clickAndWaitForRequestAndSelector(
  clickLocator,
  requestMatcher,
  appearLocator,
  options = {}
) {
  const {
    retries = 3,
    timeout = 30_000,
    delayBetweenRetries = 1000,
    requestPredicate,
  } = options;

  let lastError;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await Promise.all([
        

        await this.page.click(clickLocator),

        await this.page.waitForSelector(appearLocator, { state: 'visible', timeout }),
      ]);

      // ✅ success
      return;
    } catch (error) {
      lastError = error;

      console.warn(`Attempt ${attempt} failed. Retrying...`);

      if (attempt < retries) {
        await this.page.waitForTimeout(delayBetweenRetries);
      }
    }
  }

  throw new Error(
    `clickAndWaitWithRetries failed after ${retries} attempts.\nLast error: ${lastError}`
  );
}
}
module.exports = { BasePage };
