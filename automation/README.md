# CampusPe Playwright Automation

Playwright + TypeScript test suite for `https://preprod-5927.campuspe.com/`.

## Setup & Running Tests

```powershell
cd automation
npm install
npx playwright install
```

Capture your authenticated browser session once (no credentials stored in code):

```powershell
npm run auth:save
```

Run tests:

```powershell
# Chromium
npm run test:chromium

# All configured browsers (Chromium, Firefox, WebKit, Mobile Chrome)
npm test

# API tests only
npm run test:api

# Open HTML report
npm run report
```

## Notes
- `tests/routing-and-bugs.spec.ts` includes regression checks for confirmed defects (`BUG-01`, `BUG-02`, `BUG-04`) that intentionally fail until those bugs are fixed on pre-prod.
- Tests never submit job applications, modify profile records, or update passwords.
