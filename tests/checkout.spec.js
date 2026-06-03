const { test, expect } = require('@playwright/test');
const {
  HomePage,
  CartPage,
  CheckoutPage,
  OrderConfirmationPage,
} = require('../pageobjects');
const {
  PROMO_CODE,
  PROMO_DISCOUNT_PERCENT,
  DEFAULT_COUNTRY,
  PRODUCTS_TO_ADD,
} = require('../utils/constants');

test.describe('GreenKart Checkout', () => {
  test('E2E: add products, apply promo, complete checkout and verify confirmation', async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const confirmationPage = new OrderConfirmationPage(page);

    // Step 1: Open homepage and add multiple products
    await homePage.openHome();
    await homePage.addProductsToCart(PRODUCTS_TO_ADD);

    if (process.env.DOCUMENTATION_SCREENSHOT === 'true') {
      await page.screenshot({ path: 'docs/screenshots/01-products-in-cart.png' });
    }

    // Step 2: Open cart and go to checkout summary
    await homePage.openCart();
    await cartPage.proceedToCheckout();

    const totalBeforePromo = await cartPage.getTotalAmount();
    expect(totalBeforePromo).toBeGreaterThan(0);

    // Step 3: Apply promo code and verify discount
    await cartPage.applyPromoCode(PROMO_CODE);
    await cartPage.verifyPromoDiscount(totalBeforePromo, PROMO_DISCOUNT_PERCENT);

    // Step 4: Open checkout page (country + terms)
    await cartPage.goToCheckoutPage();

    if (process.env.DOCUMENTATION_SCREENSHOT === 'true') {
      await page.screenshot({ path: 'docs/screenshots/02-checkout-form.png' });
    }

    // Step 5: Select country, accept terms, place order
    await checkoutPage.selectCountry(DEFAULT_COUNTRY);
    await checkoutPage.agreeToTermsAndConditions();
    await checkoutPage.placeOrder();

    // Step 6: Verify success message
    await confirmationPage.verifyOrderPlaced();
    await confirmationPage.saveDocumentationScreenshot(
      'docs/screenshots/03-order-success.png'
    );
  });
});
