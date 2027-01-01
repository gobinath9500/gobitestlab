# Website Source Guide

This folder contains the React source code for GobiTestLab.

## Folder map

| Folder or file | What it contains |
| --- | --- |
| `components/` | Shared layout and reusable UI components |
| `context/` | Shared React state providers |
| `data/` | Static module and dashboard data |
| `pages/auth/` | Authentication screens |
| `pages/labs/` | QA automation practice labs |
| `App.tsx` | Hash routes and page-to-route mapping |
| `main.tsx` | React DOM entry point |
| `index.css` | Global and Tailwind styles |

## Development notes

- Keep shared UI components in `components/`.
- Keep authentication-related screens in `pages/auth/`.
- Keep one QA exercise area per page in `pages/labs/`.
- Add new routes to `App.tsx`.
- Use the existing `@/` alias for source imports.

No source folder names need to be changed for documentation purposes. Keeping the
current names preserves imports and route behavior.
