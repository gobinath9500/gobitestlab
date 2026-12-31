# GobiTestLab Cypress + Cucumber

Independent Cypress Cucumber BDD framework.

## Navigate to this framework

Open a Command Prompt or PowerShell at the repository root:

```bat
cd /d C:\Users\Gobi\gobitestlab
cd cypress-automation
```

PowerShell from the repository root:

```powershell
cd C:\Users\Gobi\gobitestlab\cypress-automation
```

All commands below assume the current directory is:

```text
C:\Users\Gobi\gobitestlab\cypress-automation
```

## Folder structure

```text
cypress-automation/
├── cypress/
│   ├── features/
│   │   ├── form-validation.feature
│   │   └── popup-modal.feature
│   ├── step-definitions/
│   │   ├── form-validation.steps.js
│   │   └── popup-modal.steps.js
│   ├── methods/
│   │   ├── form-validation.methods.js
│   │   └── popup-modal.methods.js
│   ├── fixtures/
│   │   └── form-validation.json
│   ├── support/
│   │   ├── commands.js
│   │   └── e2e.js
│   ├── reports/
│   ├── screenshots/
│   └── videos/
├── jsconfig.json
├── cypress.config.js
└── package.json
```

## Installation

```bat
npm ci
```

## Run all tests

```bat
npm test
npm run test:chrome
npm run test:firefox
npm run test:edge
npx cypress run --browser electron
npx cypress run --browser chrome --spec cypress/features/form-validation.feature
npx cypress run --browser firefox --spec cypress/features/popup-modal.feature
```

## Run individual feature files

```bat
npm run test:form
npm run test:popup
npx cypress run --spec cypress/features/form-validation.feature
npx cypress run --spec cypress/features/popup-modal.feature
```

## Run Cucumber tags

```bat
npm run test:smoke
npm run test:regression
npm run test:boundary
npx cypress run --env tags="@smoke"
npx cypress run --env tags="@regression"
npx cypress run --env tags="@boundary"
npx cypress run --env tags="@smoke and @regression"
npx cypress run --env tags="@regression and not @boundary"
```

## Headed and headless

```bat
npm run test:headed
npx cypress open --browser chrome
npm test
npx cypress run --browser electron
```

## Base URL

```bat
set CYPRESS_BASE_URL=http://127.0.0.1:4173
npm test
```

PowerShell:

```powershell
$env:CYPRESS_BASE_URL="http://127.0.0.1:4173"
npm test
```

## Fixtures

Use `cypress/fixtures/form-validation.json` for reusable form values.

## BDD flow

```text
Feature
  -> Step Definition
  -> Implementation Method
  -> Cypress Action
  -> Assertion
```

## VS Code navigation

Open only the `cypress-automation` folder in VS Code from the repository root:

```bat
code cypress-automation
```

This keeps Cypress feature and glue paths isolated from Playwright.

Recommended extension: `CucumberOpen.cucumber-official`.

Features are under `cypress/features/**/*.feature`.
Step definitions are under `cypress/step-definitions/**/*.js`.

Use Go to Definition on a Given, When or Then step to open the matching step definition.

## Reports

```text
cypress/reports/cypress-report.html
cypress/screenshots/
cypress/videos/
```

Open the report:

```bat
start cypress\reports\cypress-report.html
```

## GitHub Actions

The Cypress workflow runs Electron, Chrome and Firefox in separate parallel jobs.
Each browser job runs the form-validation and popup-modal feature files as separate matrix jobs.

Workflow:

```text
.github/workflows/cypress-tests.yml
```

For manual runs, choose `electron`, `chrome`, `firefox`, or `all`.
