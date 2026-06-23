# Reskilling Challenge 1 - Playwright & Cucumber Test Automation

A comprehensive end-to-end test automation framework built with **Playwright**, **Cucumber**, and **TypeScript**. This project demonstrates BDD (Behavior-Driven Development) patterns with modern testing practices.

## 📋 Overview

This test automation suite covers two main domains:
- **Authentication** – User login, logout, and credential validation
- **E-commerce** – Shopping cart management, product selection, and checkout workflows

The framework uses the **Page Object Model** pattern for maintainability and scalability, ensuring tests remain decoupled from UI changes.

## 🏗️ Project Architecture

```
reskilling-challenge-1/
├── features/                          # Cucumber Gherkin feature files
│   ├── authentication/               # Login and user credential scenarios
│   │   └── user_login.feature       # Authentication test scenarios
│   ├── ecommerce/                   # Shopping and checkout scenarios
│   │   └── shopping_cart_management.feature
│   └── support/                      # Test support and lifecycle
│       ├── hooks.ts                 # Before/After scenario hooks
│       └── test-config.ts           # Configuration management
│
├── pages/                             # Page Object Model classes
│   ├── LoginPage.ts                 # Login page interactions
│   ├── ShopPage.ts                  # Product shop page
│   ├── CartPage.ts                  # Shopping cart page
│   ├── DashboardPage.ts             # User dashboard
│   └── PageObjectsManager.ts        # Page object factory
│
├── tests/                             # Playwright standard tests
│   └── example.spec.ts              # Playwright example test
│
├── playwright.config.ts              # Playwright configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Project dependencies
├── .env                              # Environment variables (credentials, URLs)
└── cucumber.json                     # Cucumber reporter config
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

3. **Configure environment variables**
   - Make a copy of the `.env.example` file and save it as `.env` with your test credentials:
     ```env
     BASE_URL=https://practice.sdetunicorns.com
     TEST_USERNAME=your_test_user
     TEST_PASSWORD=your_test_password
     TEST_EMAIL_ADDRESS=your_test_email
     ```

## ⚙️ Configuration

### Environment Variables (`.env`)

The following variables are required for test execution:

| Variable | Purpose | Example |
|----------|---------|---------|
| `BASE_URL` | Target application URL | `https://practice.sdetunicorns.com` |
| `TEST_USERNAME` | Default test account username | `tadeu1` |
| `TEST_PASSWORD` | Default test account password | `SecurePass123!` |
| `TEST_EMAIL_ADDRESS` | Test account email | `tadeu1@sdetunicorns.com` |
| `TEST_USERNAME_1`, `TEST_USERNAME_2`, `TEST_USERNAME_3` | Parallel execution accounts | `tadeu1`, `tadeu2`, `tadeu3` |
| `TEST_NON_EXISTENT_USER` | Invalid user for negative tests | `nonexistentuser` |
| `TEST_INVALID_PASSWORD` | Invalid password for negative tests | `invalidPassword` |

**Note:** Multiple test accounts are configured to prevent conflicts during parallel test execution.

## 🧪 Running Tests

### Run Cucumber Tests
```bash
npm run cucumber
```

### Run Playwright Tests
```bash
npm run playwright
```

### Run All Tests
```bash
npm run test
```

### Run Tests in Headed Mode (see browser)
```bash
npm run test:headed
```

### Run Specific Feature File
```bash
npx cucumber-js features/authentication/user_login.feature
```

### Generate HTML Reports
After test execution, reports are available in:
- **Playwright Report:** `playwright-report/`
- **Cucumber Report:** `reports/`
- **Screenshots:** `screenshots/` (on failure)
- **Test Results:** `test-results/`

## 📖 Test Scenarios

### Authentication Tests
Located in `features/authentication/user_login.feature`

Covers:
- Valid user login
- Invalid credentials handling
- Non-existent user scenarios
- Session management

### E-commerce Tests
Located in `features/ecommerce/shopping_cart_management.feature`

Covers:
- Product browsing and selection
- Add to cart functionality
- Cart management (update quantities, remove items)
- Checkout workflows

## 🔧 Framework Components

### Page Object Model (`pages/`)
- **LoginPage.ts** – Login form interactions and validation
- **ShopPage.ts** – Product catalog and selection
- **CartPage.ts** – Shopping cart operations
- **DashboardPage.ts** – User dashboard interactions
- **PageObjectsManager.ts** – Factory pattern for page object instantiation

### Test Support (`features/support/`)
- **hooks.ts** – BeforeAll, Before, After, AfterAll lifecycle management
- **test-config.ts** – Centralized test configuration and helpers

### Configuration Files
- **playwright.config.ts** – Playwright-specific settings (timeouts, viewport, retries)
- **tsconfig.json** – TypeScript compiler options
- **cucumber.json** – Cucumber report formatting

## 💡 Key Features

✅ **BDD Framework** – Gherkin feature files for readable test scenarios  
✅ **Page Object Model** – Maintainable and DRY test code  
✅ **TypeScript** – Type-safe test automation  
✅ **Parallel Execution** – Multiple accounts configured for concurrent tests  
✅ **Screenshots on Failure** – Automatic failure documentation  
✅ **HTML Reports** – Comprehensive test reports with Playwright and Cucumber reporters  
✅ **Environment Management** – Easy credential and URL configuration  

## 📝 Writing New Tests

### Adding a Cucumber Scenario
1. Create or edit a `.feature` file in `features/`
2. Define your Gherkin scenario
3. Implement step definitions in corresponding step file
4. Use Page Objects for element interactions

**Example:**
```gherkin
Scenario: User adds product to cart
  Given user is on the shop page
  When user adds product "Product Name" to cart
  Then cart should show 1 item
```

### Creating a New Page Object
```typescript
import { Page } from '@playwright/test';

export class MyPage {
  constructor(private page: Page) {}
  
  async navigateTo() {
    await this.page.goto('/my-page');
  }
  
  async clickElement(selector: string) {
    await this.page.click(selector);
  }
}
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Tests fail with "BASE_URL not found" | Ensure `.env` file exists with `BASE_URL` configured |
| Browser not launching | Install Playwright browsers: `npx playwright install` |
| Port conflicts | Change Playwright config or close existing processes |
| Timeout errors | Increase timeout in `playwright.config.ts` |

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Cucumber.js Guide](https://cucumber.io/docs/cucumber/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📄 License

ISC

## 👤 Author

Reskilling Challenge Team
