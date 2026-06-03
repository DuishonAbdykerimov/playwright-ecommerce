# GreenKart Playwright E2E Framework

Professional end-to-end test automation for the [GreenKart](https://rahulshettyacademy.com/seleniumPractise/#/) demo store, built with **Playwright** and the **Page Object Model** in **JavaScript**.

## Description

This project demonstrates a production-style E2E setup: layered page objects, shared utilities, clear assertions, and CI-ready configuration. The main scenario covers the full checkout journey—from adding products to order confirmation—including promo codes and terms acceptance.

### Test scenario

1. Open the homepage  
2. Add **3 different products** to the cart  
3. Open the cart and proceed to checkout summary  
4. Apply promo code `rahulshettyacademy` (10% discount)  
5. Go to the checkout page (country + terms)  
6. Select **India**, accept **Terms & Conditions**  
7. Place the order (final button on the site: **Proceed**)  
8. Verify the success message  

## Tech stack

| Technology | Purpose |
|------------|---------|
| [Playwright](https://playwright.dev/) | Browser automation & assertions |
| JavaScript (ES6+) | Tests & framework code |
| Page Object Model | Maintainable UI abstraction |
| GitHub Actions | Continuous integration |
| HTML Reporter | Test results & debugging |

## Project structure

```
PlaywrightAgent/
├── pageobjects/           # Page Object classes
│   ├── BasePage.js
│   ├── HomePage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── OrderConfirmationPage.js
│   └── index.js
├── tests/
│   └── checkout.spec.js  # E2E test suite
├── utils/
│   ├── constants.js      # URLs, promo code, test data
│   └── helpers.js        # Parsing & discount helpers
├── docs/screenshots/     # Documentation images
├── playwright.config.js
├── package.json
└── README.md
```

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- npm

## Getting started

```bash
# Clone the repository and install dependencies
npm ci

# Install Playwright browsers (required once)
npx playwright install --with-deps
```

## Run tests

```bash
# All browsers (Chromium, Firefox, WebKit)
npm test

# Chromium only
npm run test:chromium

# Headed mode (watch the browser)
npm run test:headed

# Interactive UI mode
npm run test:ui

# Open HTML report after a run
npm run report
```

### Generate documentation screenshots

```bash
npm run screenshots:docs
```

Images are saved under `docs/screenshots/`.

## Configuration highlights

From `playwright.config.js`:

- `video: 'off'` — no video recording  
- `screenshot: 'only-on-failure'` — screenshots only when a test fails  
- Retries on CI, HTML + list reporters  

## Screenshots

| Step | Preview |
|------|---------|
| Products added to cart | ![Products in cart](docs/screenshots/01-products-in-cart.png) |
| Checkout form | ![Checkout form](docs/screenshots/02-checkout-form.png) |
| Order success | ![Order success](docs/screenshots/03-order-success.png) |

> Run `npm run screenshots:docs` to generate these files locally if they are not in the repo.

## CI/CD

Workflow: `.github/workflows/playwright.yml` — runs on push/PR to `main` or `master`.

## Author notes

- The demo site uses **Proceed** on the last step; the cart summary uses **Place Order** to open the country page.  
- Tests target a public training site; do not use for load testing.  

## License

ISC
