# Project memory

## Product intent & audience

- **GobiTestLab – QA Automation Playground**: public site where QA engineers practise manual and automation testing (Playwright, Cypress, Selenium) against realistic UI scenarios.
- Created by Gobinath Palaniyandi; doubles as a professional QA portfolio piece.
- Fully static/local demo — no backend, database, real emails, or paid services. No mandatory registration.
- Live labs: Authentication, Form Validation, Popups & Modals. Remaining modules (Tables & Pagination, File Upload, E-commerce, Date & Time, Search & Dropdown, Interactive Elements, API Testing) are attractive placeholders with working routes and listed future scenarios.

## Brand personality & voice

- Professional, clean, modern SaaS tone — credible portfolio quality, not playful.
- Concise, instructional copy suited to a testing-tool audience.

## Visual design & UX direction

- Premium SaaS layout: dark navy sidebar, white main content area, blue/purple accents, dark hero banner on Dashboard.
- Clean typography, professional cards with icons (Lucide React), status labels, consistent spacing.
- Responsive: sidebar collapses to hamburger menu on mobile.
- Reusable page/placeholder components keep all lab pages visually consistent.
- Shared form UX pattern (Auth Lab → Form Lab → Login Modal): validate on blur, error summary banner with count, live rule checklists, focus first invalid field, green success banner.
- Modal UX pattern: title/description/close X, closes via X, Escape, and backdrop click; background scroll locked; layered above content; keyboard accessible. Confirmation modal pattern: Cancel vs Confirm actions with success message after destructive action.
- Toast system: 4s auto-dismiss + manual close, colored by severity (success/error/warning/info).

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite + Tailwind + React Router + lucide-react; demo data local only (Supabase intentionally skipped).
- New labs must be added without touching existing design, dashboard, navigation, or other modules.
- Auth Lab: demo credentials `demo@test.com` / `Test@123`; session in browser storage.
- Form Validation Lab: 11 controls with full validation rules and positive/negative/boundary scenario reference panel.
- Popups & Modal Lab (live): native window.alert/confirm/prompt with on-page result reporting (handles Cancel and empty input); custom modal; delete-item confirmation modal with reset-for-replay; login modal reusing demo credentials with show/hide password and email/empty validation; 4 toast types (4s auto-dismiss + manual close).
- Specified test IDs enforced: `alert-button`, `confirm-button`, `prompt-button`, `modal-open-button`, `modal-container`, `modal-close-button`, `delete-button`, `delete-confirm-button`, `delete-cancel-button`, `login-modal-button`, `toast-{success,error,warning,info}-button`, plus descriptive extras.
- Automation-friendliness is a core requirement: unique `data-testid` on fields, errors, buttons, banners, containers; proper labels, ARIA, semantic HTML, stable selectors, no random IDs.
- Dashboard cards show each lab's status ("Live" / upcoming); update registry when a lab ships.
- Keep code simple, clean, maintainable; avoid unnecessary packages; frontend-only per project constraint; verify build after each lab.

## Open questions & assumptions

- In-browser session storage assumed acceptable for demo login.
- Next lab not yet chosen; whether remaining placeholders become interactive widgets is undecided.
- Pattern established: destructive demo actions include a reset mechanism for repeat test runs — assumed desirable for future labs.