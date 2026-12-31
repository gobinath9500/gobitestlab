# GobiTestLab Playwright + Cucumber

Independent Playwright Cucumber BDD framework.

## Navigate to this framework

Open a Command Prompt or PowerShell at the repository root:

```bat
cd /d C:\Users\Gobi\gobitestlab
cd playwright-automation
```

PowerShell from the repository root:

```powershell
cd C:\Users\Gobi\gobitestlab\playwright-automation
```

All commands below assume the current directory is:

```text
C:\Users\Gobi\gobitestlab\playwright-automation
```

## Folder structure

```text
playwright-automation/
├── features/
│   ├── form-validation.feature
│   ├── authentication.feature
│   ├── popup-modal.feature
│   └── api-testing-pending.feature
├── step-definitions/
│   ├── form-validation.steps.js
│   ├── authentication.steps.js
│   ├── popup-modal.steps.js
│   └── api-testing-pending.steps.js
├── methods/
│   ├── form-validation.methods.js
│   ├── authentication.methods.js
│   ├── popup-modal.methods.js
│   └── api-testing-pending.methods.js
├── support/
│   ├── config.js
│   ├── world.js
│   └── hooks.js
├── utils/
│   ├── run-cucumber.js
│   └── generate-report.js
├── reports/
├── screenshots/
├── traces/
├── jsconfig.json
├── playwright.config.js
└── package.json
```

## Installation

```bat
npm ci
npm run install:browsers
```

Install only Chromium:

```bat
npx playwright install chromium
```

Install only Firefox or WebKit:

```bat
npx playwright install firefox
npx playwright install webkit
```

## Run all tests

No environment variables are required. Change browser, URL, headed mode or trace mode in
`playwright.config.js`, then run from `C:\Users\Gobi\gobitestlab\playwright-automation`:

```bat
npm test
npm run test:parallel
```

## Run individual feature files

```bat
npm run test:feature -- features/form-validation.feature
npm run test:feature -- features/authentication.feature
npm run test:feature -- features/popup-modal.feature
npm run test:feature -- features/api-testing-pending.feature
```

## Run tags

```bat
npm run test:smoke
npm run test:regression
npm run test:boundary
npm run test:api
node utils/run-cucumber.js --tags "@smoke"
node utils/run-cucumber.js --tags "@regression"
node utils/run-cucumber.js --tags "@boundary"
node utils/run-cucumber.js --tags "@smoke and @regression"
node utils/run-cucumber.js --parallel 2
node utils/run-cucumber.js --parallel 4
```

The API feature is intentionally pending until a real HTTP endpoint exists.

## Headed mode

Headed/headless mode is configured in `playwright.config.js`.
Set `headless: true` for headless mode or `headless: false` for headed mode.

## Base URL

Set `baseURL` in `playwright.config.js`.

## Feature-to-method navigation

Open only the `playwright-automation` folder in VS Code from the repository root:

```bat
code playwright-automation
```

This keeps Playwright feature and glue paths isolated from Cypress.

```text
features/*.feature
  -> step-definitions/*.steps.js
  -> methods/*.methods.js
```

Install the recommended `CucumberOpen.cucumber-official` extension.

- Feature files: `features/**/*.feature`
- Step definitions: `step-definitions/**/*.js`
- Methods: `methods/**/*.js`

Ctrl+click or use Go to Definition on a feature step to open its step definition.
Ctrl+click or use Go to Definition on a method call or imported class to open the implementation method.

## Reports and traces

Trace behavior is configured in `playwright.config.js` through `traceMode`.

Trace modes:

- `retain-on-failure`: save a trace only when a scenario fails.
- `always`: save a trace for every scenario.
- `off`: do not collect traces.

```bat
npm run report
start reports\cucumber-report.html
dir /s /b traces\*.zip
npx playwright show-trace traces\<trace-file>.zip
```

## CI/CD

- GitHub Actions: `.github/workflows/playwright-tests.yml`
- Jenkins: `Jenkinsfile-playwright`

The Playwright GitHub Actions workflow runs Chromium, Firefox and WebKit in separate parallel jobs.
Manual runs can select one browser or `all` and choose 1-5 parallel Cucumber workers.
