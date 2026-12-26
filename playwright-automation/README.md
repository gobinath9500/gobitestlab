# GobiTestLab Playwright + Cucumber

Browser automation is isolated in this folder. The existing React/Vite website and its root dependencies are unchanged.

## Inspection and initial scope

- The website uses React Router's hash routes. The two automated modules are `/#/form-validation-lab` and `/#/authentication-lab/login`.
- Form Validation implements required-field, email, phone, name-length, password, selection, date, address, and terms validation.
- Authentication uses the browser-only demo account `demo@test.com` / `Test@123`. Login/logout and registration feedback are local demonstrations; registration does not create reusable credentials.
- The API Testing Lab is an in-browser, in-memory request simulator, not an HTTP API. The `@api` scenario is explicitly pending until a real endpoint exists; `APIRequestContext` is initialized for future HTTP scenarios.
- Dashboard metadata marks Tables & Pagination and File Upload as coming soon. The remaining labs contain local interactive demo logic, but their UI scenarios are deferred to a later automation pass.

## Architecture

- Each implemented UI feature has a `.feature` file under `features/`, a feature-specific `.steps.js` file under `step-definitions/`, and a page-object `.methods.js` file under `pages/`.
- Methods files declare Playwright locators in the constructor, followed by browser actions and Playwright `expect` assertions. The Cucumber World receives each methods-class instance from `support/hooks.js`.
- The API feature has the same feature-specific layout, but remains pending because the lab has no HTTP endpoint. Its page-object methods class only returns Cucumber's pending status.
- `support/`: environment configuration, Cucumber World, and browser/context/page/API lifecycle hooks.
- `utils/`: Cucumber process/report utilities.
- `reports/`, `screenshots/`, `traces/`: generated output locations.

Each scenario gets a fresh Chromium browser, context, page, and Playwright `APIRequestContext`. A failure saves and attaches a screenshot and writes a Playwright trace ZIP; successful scenarios discard their traces.

## Installation and configuration

From this directory:

```sh
npm run install:deps
npx playwright install chromium
```

Copy `.env.example` to `.env` and set `BASE_URL` and `BROWSER` if needed. The default URL is `https://gobitestlab.vercel.app`; `BROWSER` defaults to `chromium` and accepts `firefox` or `webkit` when their browsers are installed.

To run against a local checkout, start Vite from the repository root in another terminal:

```sh
npm run dev
```

Use the local URL printed by Vite for `BASE_URL` in `playwright-automation/.env` (normally `http://localhost:5173`). The GitHub Actions workflow starts Vite on port 4173 and sets that URL explicitly.

## Running tests

```sh
npm test
npm run test:smoke
npm run test:regression
npm run test:api
npm run test:feature -- features/form-validation.feature
npm run report
```

`test:api` currently reports its intentionally pending scenario rather than claiming the browser-only mock is an HTTP service. HTML and Cucumber JSON reports are generated after each run in `reports/`.

The regular, smoke, regression, and individual non-API runs exclude scenarios tagged `@pending`, so the known API limitation does not fail CI or masquerade as a passing test. Running `npm run test:api` includes the pending scenario and exits non-zero until an HTTP endpoint is available.

## Adding scenarios

1. Add a `.feature` file under `features/` using Given/When/Then and meaningful `@smoke`, `@regression`, or `@boundary` tags.
2. Add matching step mappings in the feature-specific `.steps.js` file under `step-definitions/`.
3. Keep locators, browser interactions, and Playwright assertions in the corresponding `.methods.js` page-object file under `pages/`.
4. Keep scenario-specific values in the relevant methods file. Do not add a scenario that pretends a feature or service exists when it does not.

The Cucumber World receives browser, context, page, methods-class instances, and `apiRequest` in `support/hooks.js`. Hooks start and close these resources per scenario and preserve failure diagnostics.

## Reports and debugging

Open `reports/cucumber-report.html` in a browser for a readable scenario/step summary; `reports/cucumber-report.json` contains the machine-readable Cucumber report. On failure, inspect the attached screenshot under `screenshots/` and open the matching `.zip` from `traces/` with Playwright Trace Viewer:

```sh
npx playwright show-trace traces/<scenario-trace>.zip
```

Use `BASE_URL` to switch between the deployed website and local Vite. Cucumber step timeouts are 30 seconds; interactions rely on Playwright locator auto-waiting rather than fixed sleeps.

## GitHub Actions

`.github/workflows/playwright-cucumber.yml` installs the root website dependencies and this folder's automation dependencies, installs Chromium, starts Vite, waits for its HTTP response, and runs Cucumber against localhost. JSON/HTML reports, failure screenshots, and traces are uploaded as workflow artifacts even when scenarios fail. The workflow does not modify or replace the Vercel deployment configuration.

//RUN COMMENT 
cd C:\Users\Gobi\gobitestlab\playwright-automation
npm run test:feature -- features\authentication.feature
npm test -- --tags "@smoke"

View Playwright traces
After a failed scenario, traces are saved in:
playwright-automation\traces\


parallel:
C:\Users\Gobi\gobitestlab\playwright-automation>npm test -- --parallel 5
