const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { SUCCESS_MESSAGE_PATTERN } = require('../utils/constants');

/**
 * Order confirmation screen shown after a successful checkout.
 */
class OrderConfirmationPage extends BasePage {
  constructor(page) {
    super(page);
    this.successMessage = page.getByText(SUCCESS_MESSAGE_PATTERN);
  }

  /**
   * Assert that the order was placed successfully.
   */
  async verifyOrderPlaced() {
    await expect(this.successMessage).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Home' })).toBeVisible();
  }

  /**
   * Save a full-page screenshot for documentation (optional, set DOCUMENTATION_SCREENSHOT=true).
   * @param {string} filePath
   */
  async saveDocumentationScreenshot(filePath) {
    if (process.env.DOCUMENTATION_SCREENSHOT === 'true') {
      await this.page.screenshot({ path: filePath, fullPage: true });
    }
  }
}

module.exports = { OrderConfirmationPage };
