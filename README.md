# SauceDemo Regression Test Suite

A comprehensive end-to-end regression test suite for [SauceDemo](https://www.saucedemo.com/) built with Playwright and TypeScript. This project automates testing of the SauceDemo e-commerce application to ensure quality and reliability across different browsers and scenarios.

## Features

- **Cross-browser testing**: Automated tests run on Chromium, Firefox, and WebKit
- **API testing**: Dedicated API test suite for backend validation
- **Visual regression testing**: Screenshot comparisons for UI consistency
- **Comprehensive test coverage**: Login, product management, cart operations, and checkout flows
- **CI/CD integration**: Configured for continuous integration with GitHub Actions
- **Xray integration**: Optional Jira Xray test management integration
- **Detailed reporting**: HTML reports with screenshots, videos, and traces

## Test Scope

The test suite covers the following functional areas:

- **Authentication**: Login/logout flows, error handling for locked accounts
- **Product Management**: Product sorting, filtering, and display validation
- **Shopping Cart**: Add/remove items, quantity updates, cart persistence
- **Checkout Process**: Complete end-to-end checkout flow validation
- **Error Scenarios**: Invalid credentials, network issues, and edge cases
- **Visual Regression**: UI consistency across different browsers and screen sizes

## Prerequisites

Before running the tests, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ugur-oz/sourceplaywrigt.git
   cd sourceplaywrigt
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Configuration

1. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

2. Update the `.env` file with your configuration:
   - `BASE_URL`: SauceDemo application URL (default: https://www.saucedemo.com)
   - User credentials for different test scenarios
   - Xray settings (optional, for Jira integration)

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `BASE_URL` | SauceDemo application URL | `https://www.saucedemo.com` |
| `STANDARD_USERNAME` | Standard user login | `standard_user` |
| `STANDARD_PASSWORD` | Standard user password | `secret_sauce` |
| `XRAY_ENABLED` | Enable Xray integration | `false` |
| `XRAY_JIRA_URL` | Jira instance URL | - |
| `XRAY_PROJECT_KEY` | Xray project key | `DEMO` |

## Project Structure

```
├── config/
│   └── env.ts                 # Environment configuration
├── data/
│   └── test-data.json         # Static test data
├── tests/
│   ├── api/                   # API tests
│   ├── ui/                    # UI tests
│   │   ├── cart.spec.ts       # Shopping cart tests
│   │   ├── checkout.spec.ts   # Checkout flow tests
│   │   ├── inventory.spec.ts  # Product inventory tests
│   │   ├── login.spec.ts      # Authentication tests
│   │   └── visual.spec.ts     # Visual regression tests
│   ├── locators/              # Page object locators
│   ├── pages/                 # Page object models
│   ├── support/               # Test utilities and helpers
│   └── __snapshots__/         # Visual regression snapshots
├── playwright.config.ts       # Playwright configuration
├── .env.example               # Environment template
├── .gitignore                 # Git ignore rules
└── README.md                  # This file
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:headed` | Run tests in headed mode (visible browser) |
| `npm run test:ui` | Run tests with Playwright UI mode |
| `npm run test:api` | Run only API tests |
| `npm run test:e2e` | Run end-to-end tests across all browsers |
| `npm run test:update-snapshots` | Update visual regression snapshots |
| `npm run report` | Open HTML test report |
| `npm run lint` | Run ESLint code linting |
| `npm run lint:fix` | Auto-fix ESLint issues |
| `npm run typecheck` | Run TypeScript type checking |

## Running Tests

### Basic Test Execution

Run all tests:
```bash
npm test
```

Run tests in a specific browser:
```bash
npx playwright test --project=chromium
```

Run a specific test file:
```bash
npx playwright test tests/ui/login.spec.ts
```

### Advanced Options

Run tests with debugging:
```bash
npx playwright test --debug
```

Run tests in headed mode:
```bash
npm run test:headed
```

Run API tests only:
```bash
npm run test:api
```

## Test Reporting

After test execution, generate and view reports:

```bash
npm run report
```

The HTML report includes:
- Test results summary
- Screenshots for failed tests
- Video recordings (on failure)
- Trace files for debugging

Reports are saved in the `playwright-report/` directory.

## Visual Regression Testing

The project includes visual regression tests using Playwright's screenshot comparison:

- Baseline screenshots are stored in `tests/__snapshots__/`
- Tests compare current screenshots against baselines
- Update snapshots when UI changes are intentional:
  ```bash
  npm run test:update-snapshots
  ```

## CI/CD Integration

The project includes GitHub Actions workflow (`.github/workflows/playwright-regression.yml`) for automated testing:

- Runs on push and pull requests
- Tests across multiple browsers
- Uploads test artifacts and reports
- Optional Xray integration for test management

## Xray Integration (Optional)

For Jira test management integration:

1. Enable Xray in `.env`:
   ```bash
   XRAY_ENABLED=true
   ```

2. Configure Xray settings in `.env`
3. Tests will automatically sync results to Xray

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes and add tests
4. Run the test suite: `npm test`
5. Commit your changes: `git commit -am 'Add new feature'`
6. Push to the branch: `git push origin feature/your-feature`
7. Submit a pull request

## Code Quality

- **Linting**: ESLint with TypeScript support
- **Type Checking**: TypeScript strict mode
- **Formatting**: Consistent code style enforced by ESLint

Run code quality checks:
```bash
npm run lint
npm run typecheck
```

## Troubleshooting

### Common Issues

- **Browser installation**: Run `npx playwright install` if browsers are missing
- **Environment variables**: Ensure `.env` file is properly configured
- **Test timeouts**: Increase timeout in `playwright.config.ts` if needed
- **Visual diffs**: Update snapshots with `npm run test:update-snapshots`

### Debug Mode

Run tests in debug mode for step-by-step execution:
```bash
npx playwright test --debug
```

## License

This project is licensed under the ISC License. See the LICENSE file for details.

## Support

For questions or issues:
- Create an issue in this repository
- Check the [Playwright documentation](https://playwright.dev/)
- Review [SauceDemo](https://www.saucedemo.com/) for application details

Playwright generates the report into `playwright-report/`.

## CI workflow

A GitHub Actions workflow is included at `.github/workflows/playwright-regression.yml`.
To enable Microsoft Teams notifications, add this repository secret:

- `TEAMS_WEBHOOK_URL`: Incoming Webhook URL of your Teams channel.

## Playwright Xray integration

`playwright-xray` is integrated in `playwright.config.ts` and enabled only when:

```env
XRAY_ENABLED=true
```

By default `XRAY_DRY_RUN=true`, so you can validate payload creation without sending data to Jira Xray.

Evidence upload flags:

```env
XRAY_UPLOAD_SCREENSHOT=true
XRAY_UPLOAD_TRACE=true
XRAY_UPLOAD_VIDEO=true
```

On failed tests, browser console logs are attached as `browser-console.log`.
