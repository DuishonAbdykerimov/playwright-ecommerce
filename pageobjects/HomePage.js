const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

/**
 * Home / product catalog page — add items and open the cart.
 */
class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.products = page.locator('.products .product');
    this.cartIcon = page.locator('a.cart-icon');
    this.cartCount = page.locator('.cart-count');
  }

  /**
   * Open the store homepage and wait for products.
   */
  async openHome() {
    await this.openStore();
    await this.waitForAppReady();
  }

  /**
   * Add N different products to the cart by index (0 = first product on the page).
   * @param {number} count
   */
  async addProductsToCart(count) {
    const addButtons = this.products.getByRole('button', { name: 'ADD TO CART' });
    const available = await addButtons.count();
    const toAdd = Math.min(count, available);

    for (let i = 0; i < toAdd; i++) {
      await addButtons.nth(i).click();
      await expect(this.cartCount).toHaveText(String(i + 1));
    }
  }

  /**
   * Open the cart overlay / cart view from the header icon.
   */
  async openCart() {
    await this.cartIcon.click();
    await expect(this.page.getByText('PROCEED TO CHECKOUT')).toBeVisible();
  }
}

module.exports = { HomePage };
