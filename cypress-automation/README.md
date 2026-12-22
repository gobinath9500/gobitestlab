# GobiTestLab Cypress Automation

Independent Cypress suite for the GobiTestLab React website. It does not depend on or modify the existing Playwright project.

## RUN COMMENTS

Run these commands from Windows Command Prompt or PowerShell.

## Open the project

```bat
cd /d C:\Users\Gobi\gobitestlab\cypress-automation
```

## Install dependencies

```bat
npm install
```

Or install exactly from `package-lock.json`:

```bat
npm ci
```

## Open Cypress

```bat
npx cypress open
```

Open Cypress in a specific browser:

```bat
npx cypress open --browser electron
npx cypress open --browser chrome
npx cypress open --browser edge
npx cypress open --browser firefox
```

## Run all Cypress tests

```bat
npx cypress run
```

Using the package script:

```bat
npm test
```

## Run in a specific browser

```bat
npx cypress run --browser electron
npx cypress run --browser chrome
npx cypress run --browser edge
npx cypress run --browser firefox
```

Package scripts:

```bat
npm run test:chrome
npm run test:firefox
npm run test:edge
```

Use this command to check installed browsers:

```bat
npx cypress info
```

Firefox must be installed on Windows before it can be selected.
Electron is built into Cypress.

## Run individual test files

Form Validation Lab:

```bat
npx cypress run --spec cypress/e2e/form-validation/form-validation.feature
```

Package script:

```bat
npm run test:form
```

Popup and Modal Lab:

```bat
npx cypress run --spec cypress/e2e/popup-modal/popup-modal.feature
```

Package script:

```bat
npm run test:popup
```

Run both test files together:

```bat
npx cypress run --spec "cypress/e2e/form-validation/form-validation.feature,cypress/e2e/popup-modal/popup-modal.feature"
```

The feature files and step definitions are located at:

- `cypress/e2e/form-validation/form-validation.feature`
- `cypress/e2e/popup-modal/popup-modal.feature`
- `cypress/support/step_definitions/form-validation/form-validation.steps.js`
- `cypress/support/step_definitions/popup-modal/popup-modal.steps.js`
- `cypress/support/pages/form-validation.page.js`
- `cypress/support/pages/popup-modal.page.js`

## Run without videos or with custom retries

Without videos:

```bat
npx cypress run --config video=false
```

With videos:

```bat
npx cypress run --config video=true
```

Disable retries:

```bat
npx cypress run --config retries=0
```

## Prerequisites

- Node.js 22
- npm
- Chrome, Edge, Electron, or Firefox

## Default website URL

The default Cypress base URL is:

```text
https://gobiqatest.vercel.app/
```

No local Vite server is required for this default.

Run against the deployed website with Command Prompt:

```bat
set CYPRESS_BASE_URL=https://gobiqatest.vercel.app/
npx cypress run
```

Run against the deployed website with PowerShell:

```powershell
$env:CYPRESS_BASE_URL="https://gobiqatest.vercel.app/"
npx cypress run
```

Remove an environment override:

```powershell
Remove-Item Env:CYPRESS_BASE_URL -ErrorAction SilentlyContinue
```

## Run against a local website

Start Vite from the repository root:

```bat
cd /d C:\Users\Gobi\gobitestlab
npm ci
npm run dev -- --host 127.0.0.1 --port 4173
```

Keep this terminal running and open another terminal.

Command Prompt:

```bat
cd /d C:\Users\Gobi\gobitestlab\cypress-automation
set CYPRESS_BASE_URL=http://127.0.0.1:4173
npx cypress run
```

PowerShell:

```powershell
cd C:\Users\Gobi\gobitestlab\cypress-automation
$env:CYPRESS_BASE_URL="http://127.0.0.1:4173"
npx cypress open
```

Verify the local server:

```bat
curl.exe --fail http://127.0.0.1:4173/
```

## Reports and diagnostics

- HTML Mochawesome report: `cypress/reports/cypress-report.html`
- Mochawesome JSON data: `cypress/reports/.jsons/`
- Screenshots: `cypress/screenshots/`
- Videos: `cypress/videos/`

Open the HTML report:

```bat
start cypress\reports\cypress-report.html
```

Clean generated output with Command Prompt:

```bat
rmdir /s /q cypress\screenshots
rmdir /s /q cypress\videos
rmdir /s /q cypress\reports
```

Clean generated output with PowerShell:

```powershell
Remove-Item cypress\screenshots,cypress\videos,cypress\reports -Recurse -Force -ErrorAction SilentlyContinue
```

## GitHub Actions

The independent workflow is:

```text
.github/workflows/cypress-tests.yml
```

Pushing to GitHub automatically runs Cypress on `push` and `pull_request`.

To run manually:

1. Open the GitHub repository.
2. Select **Actions**.
3. Select **Cypress Tests**.
4. Select **Run workflow**.
5. Choose Electron, Chrome, or Firefox.

The GitHub Actions workflow:

1. Checks out the repository.
2. Installs Node.js 22.
3. Installs website dependencies.
4. Installs Cypress dependencies.
5. Starts Vite on `127.0.0.1:4173`.
6. Runs Cypress independently of Playwright.
7. Archives reports, screenshots, and videos.

## Jenkins

The independent Jenkins pipeline is:

```text
Jenkinsfile-cypress
```

Create or update a Jenkins Pipeline job:

1. Open **New Item**.
2. Select **Pipeline**.
3. Enter a job name.
4. Select **Pipeline script**.
5. Paste or load `Jenkinsfile-cypress`.
6. Select **Save**.
7. Select **Build with Parameters**.
8. Choose the browser.
9. Select **Build**.

The Jenkins pipeline installs Cypress dependencies, starts Vite, runs Cypress, and archives reports, screenshots, and videos.

## Troubleshooting

If Cypress reports `ECONNREFUSED 127.0.0.1:4173`, start Vite in the repository root or remove the local `CYPRESS_BASE_URL` override to use the deployed website.

Check installed browsers:

```bat
npx cypress info
```

Electron:

```bat
npx cypress run --browser electron
```

Chrome:

```bat
npx cypress run --browser chrome
```

Edge:

```bat
npx cypress run --browser edge
```

Firefox requires Firefox to be installed locally:

```bat
npx cypress run --browser firefox
```

## Playwright + Cucumber run commands

The Playwright project is separate and can run at the same time as Cypress without sharing dependencies or configuration.

Open the Playwright project:

```bat
cd /d C:\Users\Gobi\gobitestlab\playwright-automation
```

Install dependencies:

```bat
npm ci
```

Install Playwright browsers:

```bat
npx playwright install
npx playwright install --with-deps
```

Install only Chromium:

```bat
npx playwright install chromium
```

Install Chromium, Firefox, and WebKit:

```bat
npx playwright install chromium firefox webkit
```

Run the complete Playwright suite:

```bat
npm test
```

Run smoke scenarios:

```bat
npm run test:smoke
```

Run regression scenarios:

```bat
npm run test:regression
```

Run the intentionally pending API scenario:

```bat
npm run test:api
```

Run one feature:

```bat
npm run test:feature -- features\form-validation.feature
npm run test:feature -- features\authentication.feature
npm run test:feature -- features\api-testing-pending.feature
```

Generate the HTML report:

```bat
npm run report
```

Open the HTML report:

```bat
start reports\cucumber-report.html
```

### Run Playwright with a browser

Chromium:

```bat
set BROWSER=chromium
set CI=true
set BASE_URL=https://gobiqatest.vercel.app/
node utils/run-cucumber.js
```

Firefox:

```bat
set BROWSER=firefox
set CI=true
set BASE_URL=https://gobiqatest.vercel.app/
node utils/run-cucumber.js
```

WebKit:

```bat
set BROWSER=webkit
set CI=true
set BASE_URL=https://gobiqatest.vercel.app/
node utils/run-cucumber.js
```

Run Playwright against local Vite:

```bat
set BASE_URL=http://127.0.0.1:4173
set BROWSER=chromium
set CI=true
node utils/run-cucumber.js
```

PowerShell environment variables:

```powershell
$env:BROWSER="chromium"
$env:BASE_URL="https://gobiqatest.vercel.app/"
$env:CI="true"
node utils/run-cucumber.js
```

Run multiple Cucumber scenarios with parallel workers:

```bat
set BROWSER=chromium
set CI=true
set BASE_URL=http://127.0.0.1:4173
node utils/run-cucumber.js --parallel 2
```

### Playwright local server commands

Start Vite from the repository root:

```bat
cd /d C:\Users\Gobi\gobitestlab
npm ci
npm run dev -- --host 127.0.0.1 --port 4173
```

In another terminal, run Playwright:

```bat
cd /d C:\Users\Gobi\gobitestlab\playwright-automation
set BASE_URL=http://127.0.0.1:4173
set BROWSER=chromium
set CI=true
node utils/run-cucumber.js
```

### Playwright trace viewer

```bat
npx playwright show-trace traces\<scenario-trace>.zip
```

PowerShell can open the trace viewer with:

```powershell
npx playwright show-trace traces
```

### Run both frameworks independently

Terminal 1 - start local Vite:

```bat
cd /d C:\Users\Gobi\gobitestlab
npm run dev -- --host 127.0.0.1 --port 4173
```

Terminal 2 - run Cypress:

```bat
cd /d C:\Users\Gobi\gobitestlab\cypress-automation
set CYPRESS_BASE_URL=http://127.0.0.1:4173
npx cypress run
```

Terminal 3 - run Playwright:

```bat
cd /d C:\Users\Gobi\gobitestlab\playwright-automation
set BASE_URL=http://127.0.0.1:4173
set BROWSER=chromium
set CI=true
node utils/run-cucumber.js
```

The frameworks do not share browser binaries, dependencies, reports, Cypress configuration, or Playwright configuration.

## Project structure

- `cypress/e2e/`: Cypress specifications
- `cypress/support/commands.js`: reusable commands
- `cypress/support/e2e.js`: support setup and Mochawesome registration
- `cypress.config.js`: independent Cypress configuration
- `cypress/screenshots/`: failure screenshots
- `cypress/videos/`: Cypress videos
- `cypress/reports/`: Mochawesome reports
