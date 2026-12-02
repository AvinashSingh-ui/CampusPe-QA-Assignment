# Test Execution Report — CampusPe Pre-Production Platform

- **Execution Date:** 2 December 2026
- **Target Application:** `https://preprod-5927.campuspe.com/` (`https://api-preprod.campuspe.com`)
- **Execution Mode:** Live Chrome DevTools QA Execution (36 Executed Cases) + Automated Playwright TypeScript Suite (`31` automated specs in `automation/tests/` ready for local CLI execution)

---

## 1. Overall Execution Statistics
| Metric | Count | Percentage |
|---|---:|---|
| **Total Planned Test Cases** | **45** | 100.00% |
| **Executed Test Cases (`Pass + Fail`)** | **36** | 80.00% |
| **Passed** | **25** | **69.44%** of executed (`55.56%` of total) |
| **Failed** | **11** | **30.56%** of executed (`24.44%` of total) |
| **Blocked** | **7** | 15.56% (Non-destructive / no-apply / empty data constraints) |
| **Not Run** | **2** | 4.44% (Pending local Playwright CLI execution) |
| **Confirmed Bugs Logged** | **10** | (`0 Critical`, `3 High`, `5 Medium`, `2 Low`) |

*Note: Blocked (`7`) and Not Run (`2`) cases are tracked separately and excluded from the Passed count.*

---

## 2. Module-Wise Execution Summary
| Module | Total | Passed | Failed | Blocked | Not Run | Notes |
|---|---:|---:|---:|---:|---:|---|
| **Authentication & Security** | 5 | 2 | 1 | 1 | 1 | `BUG-02` (broken user menu/logout) failed; login flow blocked by active session; CLI `401` spec not run |
| **Overview & CampusPe AI** | 6 | 4 | 1 | 1 | 0 | Empty/whitespace/normal queries passed; >200 char prompt failed (`BUG-04`); voice/resume submit blocked |
| **Jobs Discovery** | 9 | 6 | 2 | 1 | 0 | Filters, Worldwide toggle, empty location, pagination passed; taxonomy (`BUG-05`) & drawer (`BUG-08`) failed; Apply blocked |
| **Applications Tracker** | 3 | 2 | 0 | 1 | 0 | Empty state, board dropdown & tabs passed; populated rows blocked (0 applications) |
| **Tracker Inbox** | 3 | 2 | 0 | 1 | 0 | Inbox load, search, pills & refresh passed; email viewing blocked (0 emails) |
| **Resume & Profile** | 6 | 4 | 0 | 2 | 0 | Tabs, required markers, 7-step nav & upload rules passed; file mutation & save blocked |
| **Help, Extension & Coming Soon** | 5 | 4 | 1 | 0 | 0 | Help FAQ, Ticket form, Auto Apply modal & SPA waitlist passed; direct `/coming-soon/*` 404 failed (`BUG-01`) |
| **UI/UX & Responsive** | 4 | 0 | 4 | 0 | 0 | Floating AI bar overlap (`BUG-06`), tablet congestion (`BUG-07`), Help header blur (`BUG-09`), nav mismatch (`BUG-10`) |
| **API Testing** | 4 | 1 | 2 | 0 | 1 | Core GETs passed; plaintext password & `mode: "prod"` failed (`BUG-03`); `/api/jobs/live` 400 copy failed (`BUG-04`); CLI run pending |
| **Total** | **45** | **25** | **11** | **7** | **2** | — |

---

## 3. Severity Distribution of Confirmed Defects
| Severity | Count | Bug IDs |
|---|---:|---|
| **Critical** | 0 | — |
| **High** | 3 | `BUG-01` (404 on `/coming-soon/*`), `BUG-02` (No Logout / broken user menu), `BUG-03` (`platformPassword` plaintext & Razorpay `mode: "prod"`) |
| **Medium** | 5 | `BUG-04` (400 wrong error message), `BUG-05` (Job category/skills mismatch), `BUG-06` (Floating AI bar overlap), `BUG-07` (Tablet layout wrapping/truncation), `BUG-08` (Modal blocks card switching) |
| **Low** | 2 | `BUG-09` (Help `h1` obscured & missing label), `BUG-10` (Top `Jobs` no-op & mobile nav naming mismatch) |
| **Total** | **10** | — |
