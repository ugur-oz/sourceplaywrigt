# SauceDemo Regression Suite (Playwright + TypeScript)

This project provides a local regression test suite for [SauceDemo](https://www.saucedemo.com/).

## Scope

- Login and logout flow
- Error handling for locked users
- Product sorting validation
- Add/remove cart behavior
- End-to-end checkout completion

## Setup

```bash
npm install
npx playwright install chromium
```

## Environment variables

The project reads runtime values from `.env`.

```bash
copy .env.example .env
```

Update values in `.env` for credentials, base URL and Xray settings.

## Test data source

Static regression data is stored in `data/test-data.json` and consumed by tests.

## Run tests

```bash
npm test
```

## Lint code

```bash
npm run lint
```

## Open HTML report

```bash
npm run report
```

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
