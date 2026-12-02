# CampusPe QA Testing Assignment

QA evaluation, bug reports, API collection, UI/UX audit, and Playwright TypeScript automation suite for `https://preprod-5927.campuspe.com/`.

## Repository Structure

```
campuspe-qa-assignment/
├── automation/                  # Playwright + TypeScript (Page Object Model)
│   ├── fixtures/auth.fixture.ts
│   ├── pages/                   # Page Objects (Overview, Jobs, Applications, Inbox, Profile, Help)
│   ├── tests/                   # 31 tests across smoke, jobs/AI, profile, bug regression, responsive & API
│   ├── utils/                   # Env config & one-time auth state capture
│   ├── playwright.config.ts
│   ├── package.json
│   └── tsconfig.json
├── Documentation/
│   ├── Application-Inventory.md
│   ├── Test-Plan.md
│   ├── Test-Cases.xlsx / .csv
│   ├── Test-Execution-Report.xlsx / .md
│   ├── Bug-Report.xlsx / .md
│   ├── API-Testing-Report.md
│   ├── UI-UX-Report.md
│   └── Final-QA-Summary.pdf / .md
├── API-Testing/
│   └── CampusPe-API-Collection.json
└── Evidence/
    └── Screenshots/             # 12 UI & bug evidence screenshots
```

## Summary of Results
- **Planned Test Cases:** 45 | **Executed Live:** 36 | **Passed:** 25 (`69.44%`) | **Failed:** 11 | **Blocked:** 7 | **Not Run:** 2
- **Confirmed Issues:** 10 (`3 High`, `5 Medium`, `2 Low`)
- **Top Findings:**
  - `BUG-01` (High): Direct visit/refresh on `/coming-soon/college` and `/coming-soon/company` returns HTTP `404`.
  - `BUG-02` (High): Profile menu buttons (`A Avinash`) do not open a dropdown menu (no UI Logout path).
  - `BUG-03` (High): `GET /api/profile` returns `platformPassword` in plaintext; `GET /api/billing/plans` on pre-prod reports Razorpay `mode: "prod"`.
  - `BUG-04` (Medium): AI search >200 chars returns `400` with copy-pasted `"Could not save LinkedIn setup. Please check: q."` message.

## Running Playwright Automation Locally

```powershell
cd automation
npm install
npx playwright install
npm run auth:save
npm run test:chromium
npm run report
```
