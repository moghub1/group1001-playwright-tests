# Group 1001 – Playwright Automation Sample

A small, self-contained UI automation sample written in **Playwright + TypeScript**,
targeting the public marketing site **https://www.group1001.com/home**.

## What's included

```
group1001-playwright-tests/
├── pages/
│   ├── HomePage.ts        # Page Object Model for the homepage
│   └── AboutPage.ts       # Page Object Model for the About Us page
├── tests/
│   ├── api/
│   │   └── api.spec.ts    # API tests for public routes
│   └── ui/
│       ├── homepage.spec.ts
│       └── about.spec.ts
├── playwright.config.ts   # Cross-browser config (Chromium, Firefox, WebKit)
├── tsconfig.json
├── package.json
└── README.md
```

## Setup

```bash
npm install
npx playwright install --with-deps
```

## Run the tests

```bash
npm test                # headless, all browsers
npm run test:headed     # headed, watch it run
npx playwright test --project=chromium   # single browser
npm run report          # open the HTML report after a run
```

Added shortcuts:

```bash
npm run test:headless   # Chromium headless
npm run test:debug      # Headed with Playwright inspector (PWDEBUG)
```

New tests:

- `tests/ui/about.spec.ts` — basic About Us checks (title/URL, heading, nav)
- `tests/api/api.spec.ts` — API checks for the public `/home` and `/aboutus` routes
- `pages/AboutPage.ts` — Page Object for the About Us page
 
Capture artifacts for a run (trace/video/screenshots):

```bash
npm run test:artifacts
```

User journey (visual): see [docs/diagrams/user-journey.md](docs/diagrams/user-journey.md)

## Design notes

- **Page Object Model (POM):** locators live in `pages/HomePage.ts`, keeping
  test files focused on behavior/assertions rather than selectors.
- **Role-based locators** (`getByRole`) are used over CSS/XPath where possible,
  since they're less brittle to markup/styling changes and mirror how a real
  user or assistive technology identifies elements.
- **Cross-browser:** configured to run against Chromium, Firefox, and WebKit.
- **Traces/video/screenshots on failure** are enabled for fast debugging.
- See `Automation_Test_Sample_Documentation.docx` for a write-up of what each
  test case validates and why.
