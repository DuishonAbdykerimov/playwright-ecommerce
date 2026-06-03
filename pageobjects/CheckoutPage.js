const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

/**
 * Checkout page — country selection, terms agreement, and order submission.
 * Note: GreenKart labels the final submit button "Proceed" on this step.
 */
class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.countrySelect = page.getByRole('combobox');
    this.termsCheckbox = page.getByRole('checkbox');
    this.placeOrderButton = page.getByRole('button', { name: 'Proceed' });
  }

  /**
   * Select shipping country from the dropdown.
   * @param {string} country
   */
  async selectCountry(country) {
    await this.countrySelect.selectOption(country);
    await expect(this.countrySelect.locator(`option:checked`)).toContainText(country);
  }

  /**
   * Accept Terms & Conditions (required before placing the order).
   */
  async agreeToTermsAndConditions() {
    await this.termsCheckbox.check();
    await expect(this.termsCheckbox).toBeChecked();
  }

  /**
   * Submit the order (clicks "Proceed" — final step on this demo site).
   */
  async placeOrder() {
    await this.placeOrderButton.click();
  }
}

module.exports = { CheckoutPage };
