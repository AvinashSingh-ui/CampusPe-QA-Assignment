# Bug Report — CampusPe Pre-Production Platform

- **Application:** CampusPe (`https://preprod-5927.campuspe.com/`)
- **API Origin:** `https://api-preprod.campuspe.com`
- **Total Confirmed Issues:** 10 (`3 High`, `5 Medium`, `2 Low` — including `1` UI/UX Improvement `BUG-10`)
- **Excel Export:** `Documentation/Bug-Report.xlsx`

---

### BUG-01 — Direct URL Navigation & Browser Refresh on `/coming-soon/*` Returns HTTP 404
- **Classification:** Confirmed Defect
- **Module:** Colleges & Employers (`Coming Soon` Routing)
- **Environment & Browser:** Pre-Production (`preprod-5927.campuspe.com`), Chrome Desktop (`1366×768`)
- **Severity / Priority:** **High / P1** | **Reproducibility:** 100% (Always)
- **Related Test Case:** `TC-OTH-005`
- **Preconditions:** Any browser session (authenticated or unauthenticated).
- **Steps to Reproduce:**
  1. Open a browser tab and navigate directly to `https://preprod-5927.campuspe.com/coming-soon/company` (or `/coming-soon/college`), **OR** click `Employers Soon` in the top bar and refresh the page (`F5`) / navigate back.
- **Expected Result:** Server serves the SPA `index.html` (`HTTP 200`) and renders the CampusPe Coming Soon page cleanly.
- **Actual Result:** Server responds with **HTTP 404** (`Failed to load resource: the server responded with a status of 404 ()`) and Chrome displays `"This preprod-5927.campuspe.com page can't be found — HTTP ERROR 404"`.
- **User Impact:** Bookmarked, shared, or refreshed `/coming-soon/*` links break completely for students, colleges, and employers.
- **Screenshot Evidence:** `Evidence/Screenshots/08-coming-soon-404-bug.png`

---

### BUG-02 — User Profile Menu Buttons Non-Functional (No Accessible Logout Option)
- **Classification:** Confirmed Defect
- **Module:** Global Navigation / Authentication
- **Environment & Browser:** Pre-Production, Chrome Desktop (`1366×768`, `1920×1080`)
- **Severity / Priority:** **High / P1** | **Reproducibility:** 100% (Always)
- **Related Test Case:** `TC-AUTH-002`
- **Preconditions:** User is logged into CampusPe (`https://preprod-5927.campuspe.com/`).
- **Steps to Reproduce:**
  1. Click the top-right user profile button `A Avinash` (`aria-haspopup="menu"`).
  2. Click the bottom-left sidebar user card `A Avinash Free` (`aria-haspopup="menu"`).
- **Expected Result:** An accessible dropdown menu opens with `Account` / `Settings` / `Logout` (`Sign out`) options.
- **Actual Result:** Clicking either button produces **no visual dropdown** and renders **zero `menuitem` elements** in the DOM/accessibility tree (`aria-expanded` never becomes `true`). Users cannot log out from the UI.
- **User Impact:** Authenticated users on shared or personal devices have no UI way to sign out or switch accounts.
- **Screenshot Evidence:** `Evidence/Screenshots/11-user-menu-no-dropdown.png`

---

### BUG-03 — `GET /api/profile` Exposes `platformPassword` in Plaintext & Billing API Reports `mode: "prod"` on Pre-Prod
- **Classification:** Confirmed Defect (Security & Environment Config)
- **Module:** API / Profile & Billing Configuration
- **Environment & Browser:** Pre-Production (`api-preprod.campuspe.com`), Chrome DevTools Network
- **Severity / Priority:** **High / P0** | **Reproducibility:** 100% (Always)
- **Related Test Case:** `TC-API-002`
- **Preconditions:** Authenticated candidate session on `https://preprod-5927.campuspe.com/`.
- **Steps to Reproduce:**
  1. Open Chrome DevTools -> Network tab and navigate to `/?section=application-profile` or `/`.
  2. Inspect the JSON response body of `GET https://api-preprod.campuspe.com/api/profile` (`data.profile.platformPassword`).
  3. Inspect the JSON response body of `GET https://api-preprod.campuspe.com/api/billing/plans` (`data.gateway`, `data.mode`).
- **Expected Result:**
  - `GET /api/profile` should mask or omit `platformPassword` (serving it only via an explicit, rate-limited reveal action).
  - Pre-production billing endpoint should report Razorpay `"mode": "test"` (sandbox), never `"prod"`.
- **Actual Result:**
  - `GET /api/profile` returns `data.profile.platformPassword` as a **plaintext string** in the general profile payload.
  - `GET /api/billing/plans` returns `"gateway": "razorpay", "mode": "prod"` on `api-preprod.campuspe.com`.
- **User Impact:** Increases credential exposure risk in client/network logs and risks triggering live production payment charges during pre-prod testing.
- **Evidence:** Live Network Inspection (values redacted in `API-Testing-Report.md`).

---

### BUG-04 — AI Prompt >200 Characters Lacks Client Limit & Returns 400 with Wrong `"LinkedIn setup"` Message
- **Classification:** Confirmed Defect
- **Module:** CampusPe AI Assistant / Jobs API (`/api/jobs/live`)
- **Environment & Browser:** Pre-Production, Chrome Desktop (`1366×768`)
- **Severity / Priority:** **Medium / P1** | **Reproducibility:** 100% (Always)
- **Related Test Case:** `TC-AI-005`, `TC-API-003`
- **Preconditions:** Authenticated user on Overview (`/`).
- **Steps to Reproduce:**
  1. Type a 310-character search query into `"Ask CampusPe anything..."` and click Search.
  2. Observe UI banner and `GET https://api-preprod.campuspe.com/api/jobs/live?...&q=<310-char>` response.
- **Expected Result:** Frontend enforces `maxLength=200` (or displays clear character-limit validation), and backend returns a domain-accurate error message referencing the job search query.
- **Actual Result:** Frontend accepts >200 characters; API returns `400 VALIDATION_ERROR` with copy-pasted message `"Could not save LinkedIn setup. Please check: q."` (`details: "Too big: expected string to have <=200 characters"`), and UI displays generic `"We couldn't load jobs right now"`.
- **User Impact:** Confusing generic failure state on long natural-language AI prompts and misleading backend error message.

---

### BUG-05 — Job Category & Required Skills Taxonomy Misclassification
- **Classification:** Confirmed Defect (Data Quality)
- **Module:** Jobs Discovery (`?section=discover`)
- **Environment & Browser:** Pre-Production, Chrome Desktop (`1366×768`)
- **Severity / Priority:** **Medium / P2** | **Reproducibility:** Observed consistently on listed jobs
- **Related Test Case:** `TC-JOB-007`
- **Preconditions:** User on `/?section=discover` viewing India job listings.
- **Steps to Reproduce:**
  1. Open `View Details` on `MS Fabric Specialist` (Bosch Group, `Department: Information Technology`).
  2. Inspect `Category` in Job Details and `SKILLS REQUIRED` on card.
  3. Open `View Details` on `MLRO, Indonesia` (OKX, Money Laundering Reporting Officer / Compliance role).
- **Expected Result:** Technical/data engineering roles map to IT/Data categories and relevant technical skills; compliance roles map to Legal/Compliance/Finance.
- **Actual Result:**
  - `MS Fabric Specialist` (Bosch Group, IT dept) displays `Category: Doctors & Medical` and `SKILLS REQUIRED: Information Technology`.
  - `MLRO, Indonesia` (OKX Compliance role) displays `Category: Engineering` and `SKILLS REQUIRED: Front-End Programming`.
- **User Impact:** Category/skill-based job matching and filtering deliver irrelevant jobs to candidates.
- **Screenshot Evidence:** `Evidence/Screenshots/03-job-details-category-bug.png`

---

### BUG-06 — Floating `"Ask CampusPe anything..."` Bar Overlaps Job Card Content & Action Buttons
- **Classification:** Confirmed Defect (UI/Layout)
- **Module:** Jobs Discovery (`?section=discover`)
- **Environment & Browser:** Pre-Production, Chrome (`1920×1080`, `1366×768`, `390×844`)
- **Severity / Priority:** **Medium / P2** | **Reproducibility:** 100% (Always)
- **Related Test Case:** `TC-UI-001`, `TC-UI-003`
- **Preconditions:** User on `/?section=discover`.
- **Steps to Reproduce:**
  1. Open `/?section=discover` at `1920×1080`, `1366×768`, and mobile `390×844`.
  2. Inspect the fixed bottom `"Ask CampusPe anything..."` input relative to job cards.
- **Expected Result:** Floating prompt bar sits cleanly in a dedicated footer area or leaves clear bottom clearance without obscuring card titles or action buttons.
- **Actual Result:** On desktop (`1920×1080`, `1366×768`) the floating bar overlaps the bottom visible card's `View Details` / `Auto Apply` / `Apply` buttons; on mobile (`390×844`) it overlaps the first visible job card (`MS Fabric Specialist`) directly above the bottom navigation bar.
- **User Impact:** Users must scroll awkwardly around the fixed overlay to read or click obscured job cards.
- **Screenshot Evidence:** `Evidence/Screenshots/02-jobs-discover.png`, `Evidence/Screenshots/09-responsive-mobile-390x844.png`, `Evidence/Screenshots/12-jobs-worldwide-1920x1080.png`

---

### BUG-07 — Tablet (`768×1024`) Layout Congestion, Badge Wrapping & Button Misalignment
- **Classification:** Confirmed Defect (Responsive UI)
- **Module:** Global Top Bar & Jobs Discovery
- **Environment & Browser:** Pre-Production, Chrome (`768×1024`)
- **Severity / Priority:** **Medium / P2** | **Reproducibility:** 100% (Always)
- **Related Test Case:** `TC-UI-002`
- **Preconditions:** Viewport resized to `768×1024` on `/?section=discover`.
- **Steps to Reproduce:**
  1. Set browser viewport to `768×1024` and open `/?section=discover`.
  2. Observe the top bar, left sidebar, and job card action buttons.
- **Expected Result:** Top bar badges stay inline (`Colleges Soon`), sidebar auto-collapses on tablet width, and job cards render cleanly without aggressive truncation or awkward button grids.
- **Actual Result:** Top-bar `Soon` badges wrap beneath `Colleges` and `Employers`; expanded `~240px` sidebar squeezes cards so titles truncate (`Manager Produ...`), `SKILLS REQUIRED` shifts awkwardly toward center, and `Apply` wraps onto a 50%-width second row.
- **User Impact:** Degraded readability and cluttered card actions on portrait tablet devices.
- **Screenshot Evidence:** `Evidence/Screenshots/10-responsive-tablet-768x1024.png`

---

### BUG-08 — Open Job Details Drawer Blocks Switching to Other Job Cards
- **Classification:** Confirmed Defect (Interaction)
- **Module:** Jobs Discovery (`?section=discover&job=...`)
- **Environment & Browser:** Pre-Production, Chrome Desktop (`1366×768`)
- **Severity / Priority:** **Medium / P2** | **Reproducibility:** 100% (Always)
- **Related Test Case:** `TC-JOB-008`
- **Preconditions:** At least 2 job cards visible on `/?section=discover`.
- **Steps to Reproduce:**
  1. Click `View Details` on the first job card (`MS Fabric Specialist`) to open the right-hand Job Details drawer.
  2. Click `View Details` on another visible job card on the left.
- **Expected Result:** The open Job Details drawer updates to display the newly clicked job's details.
- **Actual Result:** Clicking `View Details` on a different card in the background has no effect while a drawer is already open; user must click `Close` (`×`) or press `Escape` first.
- **User Impact:** Adds unnecessary extra clicks when comparing multiple job descriptions.
- **Screenshot Evidence:** `Evidence/Screenshots/03-job-details-category-bug.png`

---

### BUG-09 — Sticky Top Header Obscures `Help & Support` `h1` & Searchbox Lacks Initial Accessible Label
- **Classification:** Confirmed Defect (UI & Accessibility)
- **Module:** Help & Support (`?section=help`)
- **Environment & Browser:** Pre-Production, Chrome Desktop (`1366×768`)
- **Severity / Priority:** **Low / P2** | **Reproducibility:** 100% (Always)
- **Related Test Case:** `TC-UI-004`
- **Preconditions:** User navigates to `/?section=help`.
- **Steps to Reproduce:**
  1. Click `Help` in the left sidebar.
  2. Visually inspect the top area behind the sticky header (`<h1>Help & Support</h1>`) and inspect the search input in the Accessibility tree.
- **Expected Result:** `Help & Support` heading is fully visible below the sticky top bar, and the search input exposes a descriptive `aria-label` (e.g., `"Search help articles"`).
- **Actual Result:** `<h1>Help & Support</h1>` renders blurred behind the translucent top header, and the `searchbox` exposes no accessible name until text is entered (when `Clear search` appears).
- **User Impact:** Reduced visual clarity and poorer screen-reader context on the Help search field.
- **Screenshot Evidence:** `Evidence/Screenshots/07-help-support.png`

---

### BUG-10 — Top-Bar `Jobs` Link (`/`) No-Op on `?section=discover` & Mobile vs Desktop Nav Naming Mismatch
- **Classification:** UI/UX Improvement / Minor Defect
- **Module:** Global Navigation
- **Environment & Browser:** Pre-Production, Chrome (`1366×768`, `390×844`)
- **Severity / Priority:** **Low / P3** | **Reproducibility:** 100% (Always)
- **Related Test Case:** `TC-UI-003`
- **Steps to Reproduce:**
  1. While on `/?section=discover`, click `Jobs` (`href="/"`) in the top bar.
  2. Resize to `390×844` and compare mobile bottom navigation labels against desktop sidebar labels.
- **Expected Result:** Navigation targets and labels stay consistent across breakpoints (`Applications`, `Help`, `Profile`).
- **Actual Result:** Clicking top-bar `Jobs` (`href="/"`) on `?section=discover` keeps `?section=discover`; mobile bottom navigation renames `Applications` -> `History`, `Help` -> `Settings`, and `Resume & Profile` -> `Profile`/`Account` (6 tabs vs 5 sidebar links).
- **User Impact:** Minor user confusion when switching between desktop and mobile views.
- **Screenshot Evidence:** `Evidence/Screenshots/09-responsive-mobile-390x844.png`
