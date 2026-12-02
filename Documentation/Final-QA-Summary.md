# Final QA Summary Report — CampusPe Pre-Production Platform

- **Author:** Avinash Singh
- **Target Application:** `https://preprod-5927.campuspe.com/` (`https://api-preprod.campuspe.com`)
- **Evaluation Date:** 2 December 2026
- **Submission Deadline:** 2 December 2026, 6:00 PM IST

---

## 1. Project Introduction
This report presents an independent, end-to-end Quality Assurance evaluation of the **CampusPe Pre-Production Platform**, covering exploratory inventory, test planning, manual/live DevTools test execution, Playwright TypeScript automation architecture, authorized API inspection, defect triage, UI/UX responsive compatibility, and release readiness assessment.

## 2. Application Overview
CampusPe is a career discovery and application-automation web platform for candidates (`Free` tier inspected), featuring an AI job search assistant (`Overview`), multi-board job discovery (`Jobs`), an application run tracker (`Applications`), a private employer communication inbox (`Tracker Inbox`), a 7-step candidate profile & resume builder (`Resume & Profile`), `Help & Support`, Chrome extension onboarding (`Auto Apply`), and upcoming `Colleges` / `Employers` portals (`Coming Soon`).

## 3. Testing Scope
- **In-Scope:** All 19+ active candidate dashboard modules, global top/sidebar navigation, `Colleges Soon` & `Employers Soon` routes, 18 observed API calls, client-side validation rules, and responsive layout across `1920×1080`, `1366×768`, `768×1024`, and `390×844`.
- **Out-of-Scope:** Live job application submissions, profile/credential mutations or deletions, automated brute-force/XSS/SQLi security fuzzing, load testing, and production domains.

## 4. Testing Methodology
Executed across 14 quality dimensions: Functional, Positive, Negative, Boundary, Edge-Case, Exploratory, Integration, Regression, Smoke, Usability, Responsive, Accessibility, Authentication, and API testing—backed by live Chrome DevTools inspection (`127.0.0.1:9222`) and a Page Object Model Playwright TypeScript framework (`automation/`).

## 5. Test Coverage
- **45** structured test cases created across **9** functional/non-functional modules (`Authentication`, `Overview & AI`, `Jobs`, `Applications`, `Tracker Inbox`, `Resume & Profile`, `Help/Extension/Coming Soon`, `UI/UX & Responsive`, and `API`).
- **31** automated Playwright TypeScript tests structured across 6 spec files (`smoke.spec.ts`, `jobs-and-ai.spec.ts`, `profile-validation.spec.ts`, `routing-and-bugs.spec.ts`, `responsive.spec.ts`, `api.spec.ts`).

## 6. Execution Statistics
| Metric | Count | Notes |
|---|---:|---|
| **Total Test Cases** | **45** | Complete suite across 9 modules |
| **Executed (`Pass + Fail`)** | **36** | Verified live via Chrome DevTools |
| **Passed** | **25** | **69.44%** of executed (`55.56%` of total) |
| **Failed** | **11** | **30.56%** of executed (`24.44%` of total) |
| **Blocked** | **7** | Non-destructive / no-apply / empty-state constraints |
| **Not Run** | **2** | Pending local Playwright CLI execution |

## 7. Confirmed Defects
**10 total defects** identified (`0 Critical`, `3 High`, `5 Medium`, `2 Low` — detailed in `Documentation/Bug-Report.md` & `Bug-Report.xlsx`):
- **High (3):**
  - `BUG-01`: Direct URL load/refresh on `/coming-soon/college` & `/coming-soon/company` returns HTTP `404`.
  - `BUG-02`: Top-right (`A Avinash`) & sidebar (`A Avinash Free`) user profile buttons fail to open any dropdown menu, leaving **no accessible Logout option**.
  - `BUG-03`: `GET /api/profile` returns `platformPassword` in **plaintext**; `GET /api/billing/plans` on pre-prod reports Razorpay `mode: "prod"`.
- **Medium (5):**
  - `BUG-04`: AI prompt >200 chars lacks frontend limit and returns `400 VALIDATION_ERROR` with copy-pasted message `"Could not save LinkedIn setup. Please check: q."`.
  - `BUG-05`: Job Category/Skills taxonomy misclassification (`MS Fabric Specialist` tagged `Doctors & Medical`; `MLRO, Indonesia` tagged `Engineering` / `Front-End Programming`).
  - `BUG-06`: Floating `"Ask CampusPe anything..."` bar overlaps bottom job card controls on Desktop and covers first job card on Mobile (`390×844`).
  - `BUG-07`: Tablet (`768×1024`) layout congestion: top-bar `Soon` badges wrap onto 2nd line; expanded sidebar truncates job titles and wraps `Apply` button.
  - `BUG-08`: Open Job Details drawer ignores clicks on other background cards' `View Details` buttons.
- **Low (2):**
  - `BUG-09`: Sticky header obscures/blurs `Help & Support` `h1`; Help searchbox lacks initial `aria-label`.
  - `BUG-10`: Top-bar `Jobs` link no-op from `?section=discover`; mobile nav labels (`History`, `Settings`, `Account`) mismatch desktop sidebar.

## 8. Critical Findings
1. **Secret & Payment Config Risk (`BUG-03`):** Returning plaintext `platformPassword` inside `/api/profile` and leaving Razorpay billing in `mode: "prod"` on `api-preprod` require immediate remediation before wider testing or release.
2. **Broken Logout UX (`BUG-02`):** Authenticated users cannot sign out via the UI.
3. **Broken SPA Deep-Linking (`BUG-01`):** Direct navigation or browser refresh to `/coming-soon/*` breaks with HTTP `404`.

## 9. UI/UX Findings
- Desktop (`1920×1080`, `1366×768`) core workflows render clearly except for floating AI bar overlap (`BUG-06`) and Help header blur (`BUG-09`).
- Mobile (`390×844`) successfully switches to bottom tab navigation and `More filters`, but suffers severe floating AI bar overlap over the top job card (`BUG-06`).
- Tablet (`768×1024`) keeps the full sidebar expanded, causing card truncation and top-bar badge wrapping (`BUG-07`).

## 10. API Testing Findings
- Inspected **18** live HTTP requests across `api-preprod.campuspe.com`.
- **Strengths:** Proper scoped CORS (`https://preprod-5927.campuspe.com`), `Strict-Transport-Security`, `SAMEORIGIN`, `nosniff`, `no-referrer`, and `noindex, nofollow` headers; graceful `200` empty state on invalid job location filters.
- **Gaps:** Plaintext `platformPassword` exposure (`BUG-03`), Razorpay `mode: "prod"` on pre-prod (`BUG-03`), wrong `LinkedIn setup` copy in `/api/jobs/live` 400 validation (`BUG-04`), and continuous background polling to `/api/platform/runs/active?platform=linkedin`.

## 11. Automation Coverage
Implemented a reusable Playwright TypeScript Page Object Model suite (`automation/`):
- **8 Page Objects:** `BasePage`, `SidebarNav`, `OverviewPage`, `JobsPage`, `ApplicationsPage`, `TrackerInboxPage`, `ProfilePage`, `HelpPage`.
- **6 Spec Files (31 Tests):** `smoke.spec.ts` (6), `jobs-and-ai.spec.ts` (6), `profile-validation.spec.ts` (6), `routing-and-bugs.spec.ts` (4), `responsive.spec.ts` (4), `api.spec.ts` (5).
- **Multi-Browser Config:** Chromium, Firefox, WebKit, and Mobile Chrome (`Pixel 5`) with HTML reporting and failure traces/screenshots.

## 12. Blocked Functionalities
- **Live Job Applications (`TC-JOB-009`):** Prohibited by assignment safety policy.
- **Populated Applications & Tracker Inbox (`TC-APP-003`, `TC-INB-003`):** 0 records due to no-apply policy.
- **Login Form & Profile File Save Mutations (`TC-AUTH-004`, `TC-PRF-005`, `TC-PRF-006`):** Pre-authenticated session preserved and real profile data protected from modification; `BUG-02` also prevented safe UI logout.
- **Voice Search (`TC-AI-006`) & Chrome Extension Install:** Hardware mic / Chrome Web Store outside web app scope.

## 13. Testing Limitations
1. Non-destructive safety constraints prevented testing end-to-end job submission, resume file parsing mutations, and credential updates.
2. Only Candidate (`Free`) role access was available (`Colleges` and `Employers` are `Coming Soon`).
3. Agent terminal runner lacked `powershell` in `%PATH%`, preventing direct CLI execution of `npx playwright test` from inside the agent tool; live browser execution was performed directly via Chrome DevTools (`127.0.0.1:9222`), with local CLI run instructions provided.

## 14. Risk Assessment
| Risk | Severity | Status |
|---|---|---|
| Production payment mode (`mode: "prod"`) active on pre-prod billing endpoint | High | Open (`BUG-03`) |
| Plaintext `platformPassword` in `/api/profile` JSON response | High | Open (`BUG-03`) |
| Users unable to log out from UI (`aria-haspopup="menu"` dead buttons) | High | Open (`BUG-02`) |
| Unverified end-to-end `Auto Apply` & `Resume Upload` parser execution | Medium | Blocked by safety rules |

## 15. Recommendations
1. **Immediate (P0/P1):** Remove plaintext `platformPassword` from `GET /api/profile`; switch pre-prod Razorpay config to `mode: "test"`; wire up user profile dropdown menu with working **Logout**; configure SPA fallback routing for `/coming-soon/*`.
2. **Short-Term (P1/P2):** Enforce `maxLength=200` on AI search input and fix `/api/jobs/live` 400 validation copy; dock the floating `"Ask CampusPe anything..."` bar cleanly without covering job cards; auto-collapse sidebar at `768px` tablet width; improve job category/skills classification pipeline.
3. **Quality & A11y (P2/P3):** Allow switching open Job Details drawer from background cards; add `padding-top` to `Help & Support` heading and `aria-label` on Help searchbox; unify mobile/desktop tab labels.

## 16. Release Readiness Assessment
**Status: `Not recommended for release`**

**Justification:** While core candidate discovery, filtering, profile navigation, and help workflows function well (`69.44%` pass rate across executed tests), **3 High-severity defects** (`BUG-03` plaintext `platformPassword` + pre-prod Razorpay `mode: "prod"`, `BUG-02` non-functional Logout/user menu, and `BUG-01` HTTP 404 on `/coming-soon/*` deep links) alongside **7 blocked core transactional paths** (Resume upload parsing, Applications/Inbox populated flows, and Apply workflow) prevent recommending a production release until P0/P1 fixes and full Playwright regression runs pass.

## 17. Final Conclusion
CampusPe Pre-Production exhibits a clean modern interface and responsive job-filtering foundation (`3,905` India / `19,572` Worldwide listings), but requires targeted security, routing, authentication-menu, and responsive layout fixes prior to release. Complete Playwright automation scripts, Postman API collections, test cases, and evidence artifacts are packaged for reproducible regression verification.
