# GobiTestLab Cypress Automation

Independent Cypress suite for the GobiTestLab React website. It does not depend on or modify the existing Playwright project.

## Prerequisites

- Node.js 22
- npm
- A browser supported by Cypress

## Install

```sh
cd cypress-automation
npm install
```

## Start the website locally

From the repository root:

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 4173
```

The default Cypress base URL is the deployed website:
`https://gobiqatest.vercel.app/`.

To test a local Vite server instead:

```powershell
$env:CYPRESS_BASE_URL="http://127.0.0.1:4173"
npx cypress open
```

## Open Cypress

```sh
npx cypress open
```

## Run headless tests

```sh
npx cypress run
```

Run a browser explicitly:

```sh
npx cypress run --browser chrome
npx cypress run --browser firefox
npx cypress run --browser edge
```

Run one test file:

```sh
npx cypress run --spec cypress/e2e/form-validation.cy.js
npx cypress run --spec cypress/e2e/popup-modal.cy.js
```

## Configure the base URL

Use the environment variable:

```sh
CYPRESS_BASE_URL=https://gobitestlab.vercel.app npx cypress run
```

PowerShell:

```powershell
$env:CYPRESS_BASE_URL="http://127.0.0.1:4173"
npx cypress run
```

## Reports and diagnostics

- HTML Mochawesome report: `cypress/reports/cypress-report.html`
- Mochawesome JSON data: `cypress/reports/.jsons/`
- Screenshots: `cypress/screenshots/`
- Videos: `cypress/videos/`

Screenshots are captured by default on failures. Videos are enabled and are also available for successful runs.

## Structure

- `cypress/e2e/`: Cypress specifications
- `cypress/support/commands.js`: reusable commands
- `cypress/support/e2e.js`: support setup and Mochawesome registration
- `cypress.config.js`: independent Cypress configuration
