# Swags — Playwright BDD Automation Tests

Automation tests for the SauceDemo website, written with Playwright, playwright-bdd, and TypeScript. Tests are written in BDD style: plain English feature files, step definitions, and Page Object Model.

## Tech used

- Playwright
- playwright-bdd
- TypeScript
- Node.js

## Project structure

- `e2e/features` — Gherkin feature files (test scenarios in plain English)
- `e2e/pages` — Page Objects (locators and page actions)
- `e2e/steps` — step definitions (connect feature lines to Page Object methods)
- `e2e/test-data` — test data
- `e2e/utils` — helper utilities

## Setup

1. Clone this repository
2. Install packages:

   npm ci

3. Install Playwright browsers:

   npx playwright install

## How to run tests

- Run all tests: `npm run test`
- Run in UI mode with snapshots: `npm run snapshot`
- Watch the browser live: `npm run live`
- Step by step debug mode: `npm run step`
- Open the HTML report: `npm run report`

## Test scenarios

- Login with valid credentials
- Add product to cart

## Notes

- Every script runs `bddgen` first, which generates Playwright tests from the feature files. The generated `.features-gen` folder is not committed to Git.
- Tests run headed on a local machine so you can watch them, and headless on CI.
- Locators live in Page Objects, never in step definitions.