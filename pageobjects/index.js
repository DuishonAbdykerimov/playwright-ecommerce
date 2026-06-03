/**
 * Page Object barrel export — single import point for tests.
 */
const { BasePage } = require('./BasePage');
const { HomePage } = require('./HomePage');
const { CartPage } = require('./CartPage');
const { CheckoutPage } = require('./CheckoutPage');
const { OrderConfirmationPage } = require('./OrderConfirmationPage');

module.exports = {
  BasePage,
  HomePage,
  CartPage,
  CheckoutPage,
  OrderConfirmationPage,
};
