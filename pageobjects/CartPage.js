const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { PROMO_APPLIED_PATTERN } = require('../utils/constants');
const { assertDiscountApplied } = require('../utils/helpers');

/**
 * Cart and pre-checkout summary — promo code and navigation to checkout.
 */
class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.promoInput = page.locator('input.promoCode');
    this.promoApplyButton = page.locator('.promoBtn');
    this.totalAmount = page.locator('.totAmt');
    this.proceedToCheckoutButton = page.getByText('PROCEED TO CHECKOUT');
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
  }

  /**
   * Continue from cart overlay to the order summary / promo screen.
   */
  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
    await expect(this.totalAmount).toBeVisible();
  }

  /**
   * Read the cart total before applying a promo code.
   * @returns {Promise<number>}
   */
  async getTotalAmount() {
    let total = 0;
    await expect(async () => {
      total = parseFloat((await this.totalAmount.textContent()).trim());
      expect(total).toBeGreaterThan(0);
    }).toPass({ timeout: 15_000 });
    return total;
  }

  /**
   * Apply a promo code and wait until the UI confirms it.
   * @param {string} code
   */
  async applyPromoCode(code) {
    await this.promoInput.fill(code);
    await this.promoApplyButton.click();
    await expect(this.promoApplyButton).not.toHaveText(/Applying/i, { timeout: 15000 });
    await expect(this.page.getByText(PROMO_APPLIED_PATTERN)).toBeVisible();
  }

  /**
   * Verify discount was applied (10% on this demo site for the known promo).
   * @param {number} totalBefore
   * @param {number} discountPercent
   */
  async verifyPromoDiscount(totalBefore, discountPercent) {
    await expect(this.page.getByText(new RegExp(`Discount\\s*:\\s*${discountPercent}%`))).toBeVisible();
    await expect(this.page.locator('body')).toContainText(/Total After Discount/i);

    const bodyText = await this.page.locator('body').innerText();
    const match = bodyText.match(/Total After Discount\s*:\s*([\d.]+)/);
    expect(match).not.toBeNull();

    const totalAfter = parseFloat(match[1]);
    assertDiscountApplied(totalBefore, totalAfter, discountPercent);
  }

  /**
   * Navigate to the country / terms checkout step (Place Order on summary screen).
   */
  async goToCheckoutPage() {
    await this.placeOrderButton.click();
    await expect(this.page.getByRole('combobox')).toBeVisible();
  }
}

module.exports = { CartPage };
