# Argon Dashboard 2 — Next.js

An admin dashboard built with Next.js 15 (App Router) and Bootstrap 5. The layout and
components follow the Argon Dashboard 2 design by Creative Tim.

## Pages

| Route | What it is |
| --- | --- |
| `/` and `/Dashboard` | Overview: four stat cards, sales chart, "get started" banner |
| `/Tables` | Authors table |
| `/Tables/Details?id=<author-id>` | Edit form for one author |
| `/profile` | Profile header, edit profile form, profile card |
| `/Signin` | Sign in form |
| `/Signup` | Sign up form |
| `/Billing` | Billing placeholder page |
| `/virtual-reality` | Virtual Reality placeholder page |
| `/rtl` | Right-to-left layout sample |

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run lint    # ESLint
npm run build   # production build
npm start       # serve the production build
```

## How it is put together

- `app/` — one folder per route. `app/layout.js` holds the providers and the global CSS.
- `components/` — the sidebar, navbar, configurator, cards, chart and forms.
- `components/Context/` — three small contexts:
  - `DarkContext` — page dark mode (adds `dark-mode` to `<body>`, saved in `localStorage`).
  - `ThemeProvider` — sidenav type and colour (saved in `localStorage`).
  - `PageTitleContext` — the title shown in the navbar breadcrumb.
- `public/images/images/` — demo photos, logos and illustrations.
- Styling is Bootstrap 5 utility classes plus one CSS file per component.

## Notes for reviewers

- There is no backend. The forms do not submit anywhere, and the table, chart and stat
  cards use demo data.
- The photos in `public/images/` come from the Argon Dashboard 2 template. Replace them
  before using this for a real product.
- `/Billing`, `/virtual-reality` and `/rtl` exist so every sidebar link resolves. They are
  placeholders; replace their content with real pages or delete the sidebar entries.
