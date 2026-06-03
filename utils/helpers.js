/**
 * Shared helper utilities for parsing and numeric assertions.
 */

/**
 * Extract the first decimal number from text (e.g. "Total After Discount : 151.2").
 * @param {string} text
 * @returns {number|null}
 */
function extractFirstNumber(text) {
  const match = text.match(/([\d]+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : null;
}

/**
 * Assert that discounted total is lower than original and matches expected discount %.
 * @param {number} totalBefore
 * @param {number} totalAfter
 * @param {number} discountPercent
 */
function assertDiscountApplied(totalBefore, totalAfter, discountPercent) {
  const expected = totalBefore * (1 - discountPercent / 100);
  if (totalAfter >= totalBefore) {
    throw new Error(
      `Expected discounted total (${totalAfter}) to be less than original (${totalBefore})`
    );
  }
  const tolerance = 0.15;
  if (Math.abs(totalAfter - expected) > tolerance) {
    throw new Error(
      `Expected ~${expected.toFixed(2)} after ${discountPercent}% off, got ${totalAfter}`
    );
  }
}

module.exports = {
  extractFirstNumber,
  assertDiscountApplied,
};
