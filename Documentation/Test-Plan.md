# Test Plan — CampusPe Pre-Production Platform

## 1. Document Control
- **Project:** CampusPe Platform
- **Target Application URL:** `https://preprod-5927.campuspe.com/`
- **API Base URL:** `https://api-preprod.campuspe.com`
- **Environment:** Pre-Production (`preprod-5927`)
- **Prepared Date:** 2 December 2026
- **Submission Deadline:** 2 December 2026, 6:00 PM IST
- **Author:** Avinash Singh

---

## 2. Testing Objectives
1. Independently evaluate the CampusPe pre-production web platform (`https://preprod-5927.campuspe.com/`) across all active user modules, APIs, and responsive viewports.
2. Validate core candidate workflows (Dashboard/Overview, AI Search Assistant, Job Discovery & Filtering, Applications Tracker, Tracker Inbox, Resume & Profile setup, Password & Security, Help & Support, Auto Apply extension prompt, and Colleges/Employers Coming Soon pages).
3. Identify genuine functional, UI/UX, data consistency, routing, and API validation defects with reproducible steps and screenshot/network evidence.
4. Build a maintainable Playwright (TypeScript) Page Object Model automation suite covering smoke, functional, negative, navigation, and UI scenarios.
5. Deliver accurate, evidence-backed QA artifacts without fabricating results or modifying/deleting genuine user data.

---

## 3. Scope

### 3.1 In-Scope Functionality
- **Global Navigation & Shell:** Top bar (`Colleges Soon`, `Employers Soon`, `Jobs`, `Tracker inbox` badge, user profile menu) and left sidebar (`Overview`, `Jobs`, `Applications`, `Tracker inbox`, `Resume & Profile`, `Help`, `Auto Apply Install extension`, `Collapse sidebar`, user menu).
- **Overview / Dashboard (`/`):** Profile completeness banner, CampusPe AI Assistant / search input (`Ask CampusPe anything`), `Attach Resume` control, and `YOUR ACTIVITY` summary cards (`Recent Applications`, `Upcoming Interview`, `Pending Assignments`).
- **Jobs Discovery (`?section=discover`):** Recommended job listings, Job Type chips, Region toggle (`India`/`Worldwide`), Location input, dropdown filters (`Work Mode`, `Experience`, `Sort By`, `Salary`, `Posted`), `Load more jobs` pagination, and Job Details side panel (`?section=discover&job=<id>`).
- **Applications (`?section=applications`):** Job board filter combobox, status tabs (`All`, `Needs input`, `Applied`, `Failed`), and empty-state UX.
- **Tracker Inbox (`?section=inbox`):** Application email display & copy button, portal password masked display, category filter pills, mail search, refresh action, and empty state.
- **Resume & Profile (`?section=application-profile`):**
  - `Profile` tab & 7 setup steps: `1 Personal details` (including Resume Upload PDF/DOC/DOCX up to 10 MB), `2 Education`, `3 Experience`, `4 Projects`, `5 Skills & interests`, `6 Job preferences`, `7 Additional information` (including Voluntary Information).
  - Left card controls: Profile photo trigger, title trigger, completeness %, `Open to Work` toggle, and `SOCIAL & LINKS`.
  - `Password & Security` tab: Password validation, show/hide toggles, and button states (client-side validation only; no credential changes).
- **Help & Support (`?section=help`):** Searchbox, popular topics, `Raise a Ticket` / `Give Feedback` dialog inspection (without submitting spam), support requests section, and FAQ accordions.
- **Auto Apply Extension Modal:** Extension install dialog and external Chrome Web Store link verification.
- **Colleges & Employers Sections (`/coming-soon/college`, `/coming-soon/company`):** SPA navigation, direct URL routing/refresh behavior, and `Notify Me` validation.
- **Authorized API Endpoints (`https://api-preprod.campuspe.com/api/*`):** Network inspection, GET schema/status verification, unauthenticated (`401`) checks, and safe negative query checks.

### 3.2 Out-of-Scope Functionality
- **Actual Job Application Submissions:** Submitting `Auto Apply` or `Apply` flows to real/pre-prod employer listings is strictly excluded.
- **Destructive Operations:** Deleting genuine user profile records, modifying real credentials (`Update Password`), or altering production data.
- **Unauthorized Access & Security Exploitation:** Brute-force attacks, SQLi/XSS fuzzing payloads, privilege escalation, or accessing other users' data.
- **High-Volume Load/Stress Testing:** Automated traffic spikes or concurrent load generation.
- **Production Environment:** `campuspe.com` production endpoints are completely out of scope.
- **Unimplemented Backend Flows (`Coming Soon`):** Full College and Employer portals beyond their placeholder landing routes (`/coming-soon/*`).

---

## 4. Testing Environment
| Component | Specification |
|---|---|
| **Frontend URL** | `https://preprod-5927.campuspe.com/` |
| **Backend API Origin** | `https://api-preprod.campuspe.com` |
| **Authentication Mode** | Pre-authenticated authorized candidate session in Chrome (no credentials stored in repository) |
| **Automation Framework** | Playwright Test (`@playwright/test` `^1.49.0`) + TypeScript (`^5.6.0`) |
| **Runtime** | Node.js + npm |
| **Telemetry Observed** | Sentry envelope ingestion (`ingest.us.sentry.io`) |

---

## 5. Browser and Device Coverage
| Category | Target | Purpose |
|---|---|---|
| **Desktop Browsers** | Chromium (Primary, live DevTools + Playwright), Firefox (Playwright project), WebKit (Playwright project where supported) | Cross-browser rendering, routing, and script compatibility |
| **Desktop Viewports** | `1920 × 1080` (Full HD), `1366 × 768` (Standard Laptop) | Layout alignment, sidebar proportions, card density |
| **Tablet Viewport** | `768 × 1024` (Portrait Tablet) | Responsive breakpoints, sidebar collapse, modal scaling |
| **Mobile Viewport** | `390 × 844` (Mobile portrait, plus Playwright `Pixel 5`) | Mobile drawer navigation, horizontal overflow, touch target visibility |

---

## 6. Testing Methodology (14 Coverage Areas)
1. **Functional Testing:** Verify every active module renders expected controls, filters, navigation transitions, and state updates against requirements.
2. **Positive Testing:** Confirm valid navigation, valid search queries, filter selections, FAQ toggles, and valid API `GET` requests return expected results (`200`/`304`).
3. **Negative Testing:** Validate disabled states on empty search prompts, non-existent job location searches, invalid email formats on `Notify Me`, mismatched/short password inputs, and unauthenticated (`401`) API requests.
4. **Boundary Testing:** Evaluate file upload limits (10 MB limit, 0-byte empty file), character counter boundaries (`64` chars password, `2000`/`3000` chars Additional Info), and pagination offset boundaries (`offset=-1`, `limit=invalid`).
5. **Edge-Case Testing:** Test whitespace-only inputs (`"   "`), direct URL deep-linking and browser refresh on SPA routes (`/coming-soon/*`), rapid tab switching, and zero-result filter combinations.
6. **Exploratory Testing:** Unscripted traversal across job detail panels, cross-field consistency (e.g., job department vs category tags), and top-bar vs sidebar route consistency.
7. **Integration Testing:** Verify frontend UI filters (`Job Type`, `Region`, `Load more jobs`, `Tracker inbox`) trigger corresponding `api-preprod.campuspe.com` API requests and accurately reflect API responses in DOM state.
8. **Regression Testing:** Codify core smoke, navigation, filter, validation, and defect-repro checks into the Playwright TypeScript test suite (`Automation/tests/`).
9. **Smoke Testing:** Confirm critical routes (`/`, `?section=discover`, `?section=applications`, `?section=inbox`, `?section=application-profile`, `?section=help`) load cleanly with zero fatal console errors or HTTP 5xx failures.
10. **Usability Testing:** Evaluate clarity of empty states, inline field labels, error messages, action discoverability, and navigation feedback.
11. **Responsive Testing:** Inspect horizontal overflow (`scrollWidth > innerWidth`), sidebar collapse behavior, text wrapping, and button accessibility across `1920×1080`, `1366×768`, `768×1024`, and `390×844`.
12. **Accessibility Testing:** Audit semantic landmarks (`navigation`, `main`, `region`), heading hierarchy (`h1` structure), image `alt` attributes, form field labels/ARIA labels, and keyboard `Tab` navigation.
13. **Authentication Testing:** Verify active session validation (`GET /api/auth/me`), unauthenticated API rejection (`401`), presence of user account controls, and non-destructive inspection of `Password & Security` UI.
14. **API Testing:** Inspect network traffic during live workflows, validate HTTP methods/status codes/payload schemas, test safe invalid parameter handling, and produce an importable Postman/API collection (`API-Testing/CampusPe-API-Collection.json`) with all tokens/PII redacted.

---

## 7. Entry and Exit Criteria

### 7.1 Entry Criteria
- `https://preprod-5927.campuspe.com/` is reachable and serving the pre-production build.
- Authenticated candidate browser session is active via Chrome DevTools / Playwright storage state.
- Synthetic test inputs are prepared (no genuine personal mutations or real job submissions).

### 7.2 Exit Criteria
- All 19+ dashboard modules and Colleges/Employers routes inspected and inventoried in `Documentation/Application-Inventory.md`.
- Comprehensive test cases documented with real execution outcomes (`Pass`, `Fail`, `Blocked`, `Not Run`) in `Documentation/Test-Cases.xlsx`.
- Every confirmed defect logged with steps, severity, priority, and evidence in `Documentation/Bug-Report.xlsx`.
- Playwright TypeScript POM project created and verified against target environment.
- API, UI/UX, Execution Summary, and Final QA PDF reports completed with zero fabricated metrics.

---

## 8. Risk Assessment
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| **No-application policy blocks end-to-end Apply submission** | High | Medium | Verify up to job details, `Auto Apply`/`Apply` button visibility, and board setup status; mark final live submission **Blocked (Assignment Safety Rule)**. |
| **Empty state in Applications / Tracker Inbox** | High | Low | Document empty-state rendering, filter controls, and API responses (`[]`); mark populated-row workflows **Blocked (No test records without applying)**. |
| **SPA routing / server fallback gaps on sub-routes** | Medium | High | Test both in-app SPA navigation and direct URL / refresh across all routes; log HTTP 404 failures as confirmed bugs. |
| **Auth session expiry during automated Playwright CLI runs** | Medium | Medium | Support `storageState` / `.env` configuration without hardcoding secrets; mark auth-dependent runs blocked/requiring fresh login if session expires. |
| **Shell/terminal PATH restrictions in agent sandbox** | High | Medium | Execute live functional/API/responsive checks via Chrome DevTools browser automation and document exact execution commands for local Playwright CLI execution. |

---

## 9. Test Data Strategy
- **Read-Only Exploration:** Use existing live pre-prod catalog data (e.g., job listings, countries, billing plans, FAQs) without creating persistent mutations.
- **Synthetic Inputs:** Use non-identifying synthetic strings for read-only search/validation probes (e.g., `"remote python internship"`, `"XyzInvalidCity999"`, `"not-an-email"`, `"Test123"`/`"Test456"` mismatch check without submitting).
- **Redaction Rule:** Any user email, phone number, portal password, cookie, or Bearer/JWT token observed during network inspection is redacted (`<REDACTED>`) across all reports, collections, and screenshots.
- **State Preservation:** Do not save profile edits, toggle real `Open to Work` status permanently, or click `Update Password`.

---

## 10. Severity and Priority Definitions

### Severity (Impact on System/User)
- **Critical:** Application crash, data loss/corruption, complete blocker of a core journey, or broken authentication/404 blocking entry.
- **High:** Major feature broken or misbehaving without an obvious workaround, severe routing 404 on linked navigation, or serious layout obstruction.
- **Medium:** Feature works with a workaround, inaccurate metadata/categorization, missing validation feedback, or moderate responsive overflow.
- **Low:** Minor cosmetic glitch, typo, spacing inconsistency, or minor accessibility improvement.

### Priority (Urgency to Fix)
- **P0 (Immediate):** Must fix before any release; blocks primary workflows or causes 404/500 on core routes.
- **P1 (High):** Fix in current sprint/release candidate; affects core user trust or navigation reliability.
- **P2 (Medium):** Schedule for next iteration; affects secondary UX or non-blocking data polish.
- **P3 (Low):** Backlog / nice-to-have cosmetic or enhancement item.

---

## 11. Testing Limitations
1. **Safety Constraints:** Live job applications (`Apply` / `Auto Apply`), genuine profile overwrite/deletion, and password changes were intentionally excluded to protect real account integrity.
2. **Role Scope:** Only the authorized candidate (`Free` tier) account was available; College (`Soon`) and Employer (`Soon`) portals are unlaunched placeholders.
3. **Empty Transactional Data:** Because no applications were submitted, `Applications` and `Tracker Inbox` contained `0` items, limiting verification of populated row/message rendering.
4. **Local Terminal Tool Restriction:** The agent environment's shell runner (`powershell` missing from `%PATH%`) prevented executing local `npx playwright test` directly from the agent tool; live browser tests were executed directly against Chrome DevTools (`127.0.0.1:9222`), and the full Playwright TypeScript suite is provided ready to run locally.
