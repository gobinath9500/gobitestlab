# GobiTestLab QA Automation Playground

GobiTestLab is a browser-based QA training and automation playground built with React,
TypeScript and Vite. It provides authentication, form, modal, table, upload, e-commerce,
date/time, search, interactive element and API testing practice areas.

The same application is tested by two independent BDD automation frameworks:

- **Cypress + Cucumber**: `cypress-automation/`
- **Playwright + Cucumber**: `playwright-automation/`

## Website link

The published GobiTestLab website is:

**https://gobiqatest.vercel.app/**

`http://localhost:5173` is only the local development address created when running
the website from this repository with `npm run dev`. It is not the published website.

## Technology stack

- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Supabase client
- Cypress with Cucumber
- Playwright with Cucumber

## Prerequisites

- Node.js 22 or newer
- npm
- A supported browser for the automation framework you want to run

## Install the website

Run this command from the repository root:

```powershell
npm ci
```

## Run the website

```powershell
npm run dev
```

The default local Vite address is `http://localhost:5173`.

To start the website on the fixed address used by automation and CI:

```powershell
npm run dev -- --host 127.0.0.1 --port 4173
```

Open `http://127.0.0.1:4173` in a browser.

## Available website scripts

```text
npm run dev       Start the development server
npm run build     Create a production build
npm run preview   Preview the production build
npm run lint      Run ESLint
npm run typecheck Run the TypeScript type checker
```

## Website structure

The folder names below describe the purpose of each area. They are the current
physical folder names, so changing or renaming them is not required and could break
imports or automation configuration.

```text
gobitestlab/
├── src/
│   ├── components/      Shared reusable React components and application layout
│   ├── context/         Shared application state, including authentication
│   ├── data/            Data used to display modules and dashboard content
│   ├── pages/
│   │   ├── auth/        Login, registration, password reset and welcome pages
│   │   ├── labs/        Individual QA practice pages and test scenarios
│   │   ├── Dashboard.tsx
│   │   └── About.tsx
│   ├── App.tsx          Route definitions
│   ├── main.tsx         React application entry point
│   └── index.css        Global styles
├── public/              Public static files
├── cypress-automation/  Independent Cypress + Cucumber framework
├── playwright-automation/
│                       Independent Playwright + Cucumber framework
├── .github/workflows/   GitHub Actions CI workflows
├── Jenkinsfile-cypress  Cypress Jenkins pipeline
└── Jenkinsfile-playwright
                        Playwright Jenkins pipeline
```

Additional source details:

- `src/components/AppLayout.tsx` - main website layout and navigation
- `src/context/AuthContext.tsx` - shared authentication state
- `src/pages/auth/` - authentication practice pages
- `src/pages/labs/` - the QA automation exercise pages
- `src/App.tsx` - maps routes to React pages

## Website routes

| Route | Purpose |
| --- | --- |
| `/` | Dashboard |
| `/about` | About page |
| `/authentication-lab` | Authentication practice area |
| `/form-validation-lab` | Form validation exercises |
| `/popup-modal-lab` | Popup and modal exercises |
| `/tables-pagination-lab` | Table and pagination exercises |
| `/file-upload-lab` | File upload exercises |
| `/ecommerce-lab` | E-commerce exercises |
| `/date-time-lab` | Date and time exercises |
| `/search-dropdown-lab` | Search and dropdown exercises |
| `/interactive-elements-lab` | Interactive element exercises |
| `/api-testing-lab` | API testing exercises |

Routes use a hash router. The browser URL therefore contains a `#`, for example
`http://127.0.0.1:4173/#/form-validation-lab`.

## Cypress automation

The Cypress framework has its own dependencies and README.

```powershell
cd cypress-automation
npm ci
npm test
```

For setup, browser commands and report locations, see
[`cypress-automation/README.md`](cypress-automation/README.md).

## Playwright automation

The Playwright framework has its own dependencies and README.

```powershell
cd playwright-automation
npm ci
npx playwright install
npm test
```

For setup, tags, parallel runs and reports, see
[`playwright-automation/README.md`](playwright-automation/README.md).

## CI/CD

GitHub Actions workflows run the website and automation suites:

- `.github/workflows/cypress-tests.yml`
- `.github/workflows/playwright-tests.yml`

The Jenkins pipeline files can be used to run Cypress or Playwright from Jenkins:

- `Jenkinsfile-cypress`
- `Jenkinsfile-playwright`

## Reports and diagnostics

Cypress output is normally stored in:

```text
cypress-automation/cypress/reports/
cypress-automation/cypress/screenshots/
cypress-automation/cypress/videos/
```

Playwright output is normally stored in:

```text
playwright-automation/reports/
playwright-automation/screenshots/
playwright-automation/traces/
```
