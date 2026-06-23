# Reskilling Challenge 1 - Playwright & Cucumber Test Automation

A comprehensive end-to-end test automation framework built with **Playwright**, **Cucumber**, and **TypeScript**. This project demonstrates BDD (Behavior-Driven Development) patterns with modern testing practices.

## 📋 Overview

This test automation suite covers two main domains:
- **Authentication** – User login and credential validation
- **E-commerce** – Shopping cart management and product selection

The framework uses the **Page Object Model** pattern for maintainability and scalability, ensuring tests remain decoupled from UI changes.

## 🏗️ Project Architecture

```
reskilling-challenge-1/
├── features/                          # Cucumber Gherkin feature files
│   ├── authentication/               # Login and user credential scenarios
│   │   └── user_login.feature       # Authentication test scenarios
│   ├── ecommerce/                   # Shopping and checkout scenarios
│   │   └── shopping_cart_management.feature
│   ├── step-definitions/             # Cucumber step implementations
│   │   ├── authentication-steps.ts  # Steps for authentication scenarios
│   │   └── ecommerce-steps.ts       # Steps for e-commerce scenarios
│   └── support/                      # Test support and lifecycle
│       ├── hooks.ts                 # BeforeAll/Before/After/AfterAll lifecycle hooks
│       └── test-config.ts           # Sets Cucumber default step timeout (30s)
│
├── fixtures/                          # Static test data
│   └── users.json                   # User profiles for authentication tests
│
├── pages/                             # Page Object Model classes
│   ├── LoginPage.ts                 # Login page interactions
│   ├── DashboardPage.ts             # User dashboard interactions
│   ├── ShopPage.ts                  # Product shop page
│   ├── ProductDetailsPage.ts        # Product details page (PDP)
│   ├── CartPage.ts                  # Shopping cart page
│   └── PageObjectsManager.ts        # Factory for page object instantiation
│
├── tests/                             # Playwright native tests
│   └── example.spec.ts              # Playwright example test
│
├── playwright.config.ts              # Playwright configuration (browsers, retries)
├── cucumber.json                     # Cucumber paths, require, format, and timeout
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Project dependencies
└── .env.example                      # Environment variable template
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+)
- **npm** (v9+)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd reskilling-challenge-1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Configure environment variables**
   Copy `.env.example` to `.env` and adjust as needed:
   ```bash
   cp .env.example .env
   ```

## ⚙️ Configuration

### Environment Variables (`.env`)

| Variable | Purpose | Default |
|----------|---------|---------|
| `BASE_URL` | Target application URL | `https://practice.sdetunicorns.com` |
| `IS_HEADLESS` | Run browser in headless mode | `true` |
| `IS_STEP_LOGGING` | Log each step name and duration | `true` |
| `IS_SCENARIO_LOGGING` | Log each scenario name, status and duration | `true` |

> **Note:** Test credentials are not read from environment variables. All user profiles (valid users, invalid credentials, expected error messages) are defined in [`fixtures/users.json`](fixtures/users.json).

### Test Data (`fixtures/users.json`)

The `fixtures/users.json` file contains all user profiles consumed by the authentication step definitions:

| Key | Description |
|-----|-------------|
| `valid_user1`, `valid_user2` | Valid accounts for positive login tests |
| `invalid_username` | Non-existent username for negative tests |
| `invalid_email` | Non-existent email for negative tests |
| `invalid_password_by_username` | Valid user with wrong password (username login) |
| `invalid_password_by_email` | Valid user with wrong password (email login) |

Each profile includes `username`, `password`, `email`, and (for invalid cases) the expected `errorMessage`.

## 🧪 Running Tests

### Run Cucumber Tests
```bash
npx cucumber-js
```

### Run a Specific Feature File
```bash
npx cucumber-js features/authentication/user_login.feature
```

### Run Cucumber Tests by Tag
```bash
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@authentication"
npx cucumber-js --tags "@ecommerce"
```

### Run Playwright Tests
```bash
npx playwright test
```

### Run Playwright Tests in Headed Mode
```bash
npx playwright test --headed
```

### Run Playwright Tests on a Specific Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## 📊 Reports

After Cucumber test execution, reports are written to the `reports/` directory:
- **HTML Report:** `reports/cucumber.html`
- **JSON Report:** `reports/cucumber.json`
- **Screenshots:** `screenshots/` (captured automatically on step failure)

After Playwright test execution:
- **HTML Report:** `playwright-report/`
- **Traces:** `test-results/` (captured on first retry)

## 📖 Test Scenarios

### Authentication Tests
Located in `features/authentication/user_login.feature`

Tags: `@authentication`, `@login`

| Scenario | Tag | Covers |
|----------|-----|--------|
| Successful login with username | `@positive @smoke` | Login via username or email, redirect to dashboard, welcome message |
| Login with invalid credentials | `@negative` | Non-existent username/email, wrong password — verifies error messages |

### E-commerce Tests
Located in `features/ecommerce/shopping_cart_management.feature`

Tags: `@ecommerce`, `@cart`

| Scenario | Covers |
|----------|--------|
| Add single product from PLP | Cart icon counter updates after adding a product from the shop listing |
| Add single product from PDP | Confirmation message and counter update after adding from product details page |
| Show all details for products in cart | Verifies images, names, prices, quantity selectors, and remove buttons |
| Show correct price for each product | Data-table driven price verification per product in cart |
| Show expected price after adding a product | Parameterised outline verifying per-product price in cart |

## 🔧 Framework Components

### Page Objects (`pages/`)

| File | Responsibility |
|------|---------------|
| `LoginPage.ts` | Navigate to My Account, perform login, verify error messages |
| `DashboardPage.ts` | Verify dashboard content, welcome message, and navigate to shop |
| `ShopPage.ts` | Add products to cart (single / multiple / by name), get cart counter |
| `ProductDetailsPage.ts` | Verify product summary and confirmation message on PDP |
| `CartPage.ts` | Verify table rows, images, names/prices, quantity selectors, remove buttons, and price values |
| `PageObjectsManager.ts` | Factory that instantiates and exposes all page objects |

### Test Support (`features/support/`)

| File | Responsibility |
|------|---------------|
| `hooks.ts` | Launches Chromium browser (`BeforeAll`), creates browser context/page and wires all page objects (`Before`), closes page/context (`After`), captures screenshot on step failure (`AfterStep`), closes browser (`AfterAll`) |
| `test-config.ts` | Sets Cucumber default step timeout to 30 seconds |

### Step Definitions (`features/step-definitions/`)

| File | Responsibility |
|------|---------------|
| `authentication-steps.ts` | Given/When/Then steps for login scenarios; loads user profiles from `fixtures/users.json` |
| `ecommerce-steps.ts` | Given/When/Then steps for shopping cart scenarios |

## 💡 Key Features

✅ **BDD Framework** – Gherkin feature files for readable, business-facing test scenarios  
✅ **Page Object Model** – Maintainable and reusable page interaction layer  
✅ **TypeScript** – Type-safe test automation with strict typing  
✅ **Fixtures-based Test Data** – User profiles centralised in `fixtures/users.json`  
✅ **Screenshot on Failure** – Automatic screenshot captured after any failed step  
✅ **Step & Scenario Logging** – Configurable console output with timing per step and scenario  
✅ **Multi-browser Support** – Playwright config targets Chromium, Firefox, and WebKit  
✅ **HTML & JSON Reports** – Cucumber HTML/JSON reports generated after each run  

## 📝 Writing New Tests

### Adding a Cucumber Scenario

1. Create or edit a `.feature` file under `features/`
2. Define your Gherkin scenario with the appropriate tags
3. Implement step definitions in a corresponding file under `features/step-definitions/`
4. Use page objects (via `this.*` from `hooks.ts`) for element interactions

**Example:**
```gherkin
@ecommerce @cart @positive
Scenario: User removes a product from the cart
  Given I have added 1 products to my cart
  When I navigate to the cart page
  And I remove the item from the cart
  Then the cart should be empty
```

### Creating a New Page Object

```typescript
import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async verifyOrderSummaryIsVisible() {
    await this.page.locator('.order-summary').waitFor({ state: 'visible' });
  }
}
```

Register it in `PageObjectsManager.ts`:
```typescript
import { CheckoutPage } from './CheckoutPage';

// In constructor:
this.checkoutPage = new CheckoutPage(page);

// Add getter:
getCheckoutPage() {
  return this.checkoutPage;
}
```

And wire it in `hooks.ts` inside the `Before` hook:
```typescript
this.checkoutPage = this.pageObjectsManager.getCheckoutPage();
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| `BASE_URL` not found | Ensure `.env` file exists with `BASE_URL` set |
| Browser not launching | Run `npx playwright install` to install browser binaries |
| Cucumber steps not found | Verify the step file path is covered by the `require` globs in `cucumber.json` |
| Timeout errors | Increase the timeout in `features/support/test-config.ts` or in `cucumber.json` |
| Screenshots not saved | Ensure the `screenshots/` directory exists or is created before the test run |

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Cucumber.js Guide](https://cucumber.io/docs/cucumber/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📄 License

ISC
