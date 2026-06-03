/**
 * Application-wide constants for GreenKart E2E tests.
 */
const BASE_URL = 'https://rahulshettyacademy.com/seleniumPractise/';
const STORE_URL = `${BASE_URL}#/`;

const PROMO_CODE = 'rahulshettyacademy';
const PROMO_DISCOUNT_PERCENT = 10;

const DEFAULT_COUNTRY = 'India';

const SUCCESS_MESSAGE_PATTERN = /order has been placed successfully/i;
const PROMO_APPLIED_PATTERN = /Code applied/i;

/** Number of distinct products to add in the main checkout scenario. */
const PRODUCTS_TO_ADD = 3;

module.exports = {
  BASE_URL,
  STORE_URL,
  PROMO_CODE,
  PROMO_DISCOUNT_PERCENT,
  DEFAULT_COUNTRY,
  SUCCESS_MESSAGE_PATTERN,
  PROMO_APPLIED_PATTERN,
  PRODUCTS_TO_ADD,
};
