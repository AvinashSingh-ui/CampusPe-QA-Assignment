# Test Plan — CampusPe Pre-Production Platform

## 1. Document Control
- **Project:** CampusPe Platform (`https://preprod-5927.campuspe.com/`)
- **Assignment:** Software Testing Internship Assignment
- **Environment:** Pre-Production (`https://preprod-5927.campuspe.com/`)
- **Prepared Date:** 2 December 2026
- **Submission Deadline:** 2 December 2026, 6:00 PM IST

---

## 2. Objective
Independently evaluate the CampusPe pre-production web platform to validate core user journeys, uncover functional/UI/API/authentication defects, verify role-based access controls using authorized accounts and synthetic data, and provide actionable recommendations for product quality, reliability, and release readiness.

---

## 3. Scope of Testing

### 3.1 In-Scope
1. **Landing & Public Pages:** Navigation, branding, CTAs, static/dynamic content, broken links, responsive layout.
2. **Authentication & Authorization:**
   - User registration (validation, synthetic data)
   - Login / Logout & session persistence
   - Password reset / forgot password flow
   - Role-based access control (RBAC) across authorized roles (e.g., Student, Recruiter, College/Placement Officer)
3. **Core Platform Functionalities:**
   - Profile creation & updates (synthetic data)
   - Job / Internship / Gig discovery, search, and filtering
   - AI matching / recommendation accuracy (optional challenge, non-destructive)
   - Application/shortlisting flows (up to non-destructive validation; **no actual job applications submitted**)
4. **API Testing:**
   - Authorized API endpoints observed via browser network traffic
   - HTTP status codes, schema/data consistency, input validation, error handling
5. **UI/UX & Compatibility:**
   - Desktop (1440×900, 1280×720) & Mobile (375×812, 390×844) responsiveness
   - Accessibility basics (keyboard navigation, form labels, alt attributes, contrast)
   - Cross-browser behavior (Chromium, Firefox, WebKit via Playwright)
6. **Automation:**
   - At least 5 meaningful end-to-end / smoke / negative scenarios automated in Playwright (TypeScript).

### 3.2 Out-of-Scope & Constraints (Mandatory Rules)
- **No destructive testing** (no data deletion, DB tampering, or state corruption).
- **No intrusive security scans** (no automated vulnerability scanners, SQLi/XSS fuzzing payloads, or brute-force attacks).
- **No unauthorized access** (only test with authorized accounts or self-created synthetic accounts).
- **No high-volume load/stress testing**.
- **No actual job applications** to real employers/listings.
- Any unavailable or restricted functionality will be marked **Blocked** with clear justification.

---

## 4. Test Strategy & Types
| Test Type | Approach |
|---|---|
| **Smoke Testing** | Verify critical paths load cleanly (Landing, Login, Register, Dashboard, Listings) with zero HTTP 5xx/fatal JS errors. |
| **Functional Testing** | Validate positive, negative, boundary, and edge-case inputs on forms, filters, search, and profile workflows. |
| **Exploratory Testing** | Unscripted navigation across edge workflows, rapid clicks, browser back/forward, refresh persistence. |
| **Integration & API Testing** | Validate UI-to-API data consistency, error responses (400/401/403/404/422), and payload validation. |
| **Regression Testing** | Re-verify core flows via automated Playwright suite. |
| **Usability & Compatibility** | Evaluate layout, readability, mobile responsiveness, keyboard accessibility, and cross-browser rendering. |

---

## 5. Entry & Exit Criteria
- **Entry Criteria:** Pre-prod URL reachable; synthetic test data prepared; authorized test account(s) available or self-registration enabled.
- **Exit Criteria:**
  - All planned test cases executed or marked **Blocked** with reason.
  - All discovered defects documented with reproducible steps, severity, priority, and evidence.
  - Minimum 5 Playwright scenarios implemented with setup instructions.
  - API report / Postman collection and Final QA Summary completed.

---

## 6. Risk & Mitigation
| Risk | Impact | Mitigation |
|---|---|---|
| Role/account restrictions (e.g., Recruiter/Admin approval required) | Cannot test privileged dashboards | Mark affected test cases **Blocked** and document exact blocker. |
| Pre-prod instability or incomplete features | Intermittent errors or 404/500 responses | Capture network logs, timestamps, and screenshots; classify accurately. |
| No real job application rule | Cannot complete final "Submit Application" E2E step on live listings | Test form validation up to submission or use dedicated synthetic/sandbox listing if available; otherwise mark final submit **Blocked (Policy Constraint)**. |

---

## 7. Deliverables
1. `01_Test_Plan.md` (This document)
2. `02_Test_Cases.csv` (Test cases & execution results)
3. `03_Bug_Report.md` (Defects with evidence)
4. `04_API_Testing_Report.md` & `campuspe_postman_collection.json`
5. `05_UI_UX_Compatibility_Report.md`
6. `06_Final_QA_Summary.md`
7. `automation/` (Playwright test suite + setup instructions)
