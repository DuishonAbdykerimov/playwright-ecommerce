const { expect } = require('@playwright/test');
const { STORE_URL } = require('../utils/constants');

/**
 * Base Page Object — shared Playwright page reference and navigation helpers.
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /** Navigate to the GreenKart store homepage. */
  async openStore() {
    // domcontentloaded: Firefox often never fires "load" on this demo site (third-party assets).
    await this.page.goto(STORE_URL, { waitUntil: 'domcontentloaded', timeout: 60_000 });
    await expect(
      this.page.locator('.products .product').getByRole('button', { name: 'ADD TO CART' }).first()
    ).toBeEnabled({ timeout: 30_000 });
  }

  /**
   * Wait until the product catalog is loaded.
   */
  async waitForAppReady() {
    await expect(this.page.locator('.products .product').first()).toBeVisible();
  }
}

module.exports = { BasePage };
