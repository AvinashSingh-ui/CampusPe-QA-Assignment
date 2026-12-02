# API Testing Report — CampusPe Pre-Production Platform

- **Target API Origin:** `https://api-preprod.campuspe.com`
- **Frontend Origin:** `https://preprod-5927.campuspe.com`
- **Postman Collection:** [CampusPe-API-Collection.json](../API-Testing/CampusPe-API-Collection.json)
- **Automated API Spec:** [api.spec.ts](../automation/tests/api.spec.ts)
- **Security Redaction:** All `Authorization` Bearer tokens, `Cookie` headers, session IDs, user emails, phone numbers, and portal passwords are redacted (`<REDACTED>`).

---

## 1. Common Headers & Transport Security Observed
- **Request Headers:**
  - `origin: https://preprod-5927.campuspe.com`
  - `content-type: application/json`
  - `authorization: Bearer <REDACTED>`
  - `cookie: <REDACTED>`
- **Response Security & CORS Headers:**
  - `access-control-allow-origin: https://preprod-5927.campuspe.com` (properly scoped to pre-prod origin, not `*`)
  - `access-control-allow-credentials: true`
  - `access-control-allow-methods: GET,POST,PUT,PATCH,DELETE,OPTIONS`
  - `strict-transport-security: max-age=31536000; includeSubDomains`
  - `x-frame-options: SAMEORIGIN`
  - `x-content-type-options: nosniff`
  - `referrer-policy: no-referrer`
  - `cross-origin-opener-policy: same-origin`
  - `x-robots-tag: noindex, nofollow` (appropriately blocks search engine indexing of pre-prod)

---

## 2. Observed & Verified Endpoints Matrix

| # | Method | Endpoint & Query | Observed Status | Cache / Rate Limit | Purpose & Sanitized Response Structure |
|---|---|---|---|---|---|
| 1 | `GET` | `/api/auth/me` | `200` / `304` | `ratelimit: 50-in-15min` | Returns authenticated candidate object `{ data: { user: { id, email, name, applicationEmail: { privateApplicationEmail, originalEmail, mode, forwardingEnabled } } } }` |
| 2 | `GET` | `/api/profile` | `304` | ETag / Conditional | Returns `{ data: { profile: {...}, completeness: { enabled, completeness, status, statusLabel, scoringVersion, earnedPoints, applicablePoints, sections, missingFields, pendingReview, nextActions } } }` |
| 3 | `GET` | `/api/billing/plans` | `200` | `cache-control: no-store` | Returns `{ data: { plans: [{ id, name, amount, months, features }], configured, gateway: "razorpay", mode: "prod", subscription } }` |
| 4 | `GET` | `/api/locations/countries` | `304` | ETag / Conditional | Country list used by Personal Details `Country` combobox |
| 5 | `GET` | `/api/jobs/recommended?offset=0&limit=24&board=all&country=india&remote=false` | `200` | `cache-control: private, no-store` | Returns `{ data: { jobs: [{ id, source, company, title, location, workplaceType, countryCode, employmentType, salary, department, skills, publishedAt, jobUrl, applyUrl, description }] } }` |
| 6 | `GET` | `/api/jobs/live?country=india&sort=recommended&limit=20&offset=0` | `200` | `cache-control: public, max-age=60` | Default India job feed (`3,905 jobs`) |
| 7 | `GET` | `/api/jobs/live?country=all&sort=recommended&limit=20&offset=0` | `200` | `cache-control: public, max-age=60` | Worldwide job feed (`19,572 jobs`) |
| 8 | `GET` | `/api/jobs/live?country=india&sort=recommended&limit=20&q=remote+python+internship&offset=0` | `200` | `cache-control: public, max-age=60` | AI / keyword search query (`71 jobs`) |
| 9 | `GET` | `/api/jobs/live?country=india&sort=recommended&limit=20&location=XyzInvalidCity999&type=Internship&offset=0` | `200` | `cache-control: public, max-age=60` | Non-existent location filter -> gracefully returns empty jobs array (`0 jobs`) |
| 10 | `GET` | `/api/jobs/live?country=india&sort=recommended&limit=20&offset=20` | `200` | `cache-control: public, max-age=60` | Pagination offset increment (`Load more jobs`) |
| 11 | `GET` | `/api/jobs/live?country=all&sort=recommended&limit=20&q=<310-char>&offset=0` | **`400`** | Validation error | **Defect Found (BUG-04):** Rejects `q > 200` chars with `VALIDATION_ERROR`, but returns wrong copy-pasted message `"Could not save LinkedIn setup. Please check: q."` |
| 12 | `POST` | `/api/jobs/live/track` | `204` | No Content | Filter telemetry payload `{ type: "filter", session: "<REDACTED>", meta: { type, workplace, experience, salary, category, days, location, country, sort } }` |
| 13 | `GET` | `/api/jobs/saved` | `304` | ETag / Conditional | Returns `{ data: { jobs: [] } }` |
| 14 | `GET` | `/api/automation/boards` | `304` | ETag / Conditional | Returns `{ data: { boards: ["ashby","greenhouse","rippling","breezy","lever","workable","smartrecruiters","workday"] } }` |
| 15 | `GET` | `/api/automation/runs` | `304` | `ratelimit: 600-in-1min` | Returns `{ data: { runs: [] } }` |
| 16 | `GET` | `/api/profile/inbox` | `304` | ETag / Conditional | Returns `{ data: { messages: [] } }` |
| 17 | `GET` | `/api/platform/runs/active?platform=linkedin` | `304` | Polling endpoint | Polled continuously on Applications / background state |
| 18 | `GET` | `/api/job-connections/naukri/setup` | `304` | ETag / Conditional | Returns `{ data: { setup: { provider: "naukri", configured, setupStatus, incompleteReasons, usernameMasked, username, hasPassword, hasProxyUsername, hasProxyPassword, settings } } }` |

---

## 3. Detailed API Findings & Defects

### Finding 1 (High Security/Privacy Risk — BUG-03): Plaintext `platformPassword` Returned by `GET /api/profile`
- **Endpoint:** `GET https://api-preprod.campuspe.com/api/profile`
- **Observation:** While `GET /api/job-connections/naukri/setup` properly exposes only boolean `hasPassword: true/false`, `GET /api/profile` returns `data.profile.platformPassword` as a **plaintext string** alongside `applicationEmail`.
- **Risk:** Storing or transmitting account/portal passwords in plaintext in `/api/profile` increases exposure via browser DevTools, XSS, client logs, or proxy caches.
- **Recommendation:** Mask or omit `platformPassword` from `/api/profile` and serve it only via an explicit, rate-limited reveal endpoint when the user clicks `Show` in Tracker Inbox.

### Finding 2 (High Environment Configuration Risk — BUG-03b): Razorpay Payment Gateway Configured in `mode: "prod"` on Pre-Prod
- **Endpoint:** `GET https://api-preprod.campuspe.com/api/billing/plans`
- **Observation:** Response payload on `api-preprod.campuspe.com` returns `"gateway": "razorpay", "mode": "prod"`.
- **Risk:** If a QA engineer or user clicks an upgrade/checkout flow in pre-production, live production Razorpay keys/orders could be invoked instead of Razorpay `test`/`sandbox` mode.
- **Recommendation:** Ensure pre-production billing config uses `"mode": "test"` (sandbox credentials) to avoid accidental real charges.

### Finding 3 (Medium Validation & Error Messaging Bug — BUG-04): Wrong Copy-Pasted Error Message on `/api/jobs/live`
- **Endpoint:** `GET https://api-preprod.campuspe.com/api/jobs/live?country=all&sort=recommended&limit=20&q=<310-chars>&offset=0`
- **Observed Response (`400 Bad Request`):**
  ```json
  {
    "error": {
      "code": "VALIDATION_ERROR",
      "message": "Could not save LinkedIn setup. Please check: q.",
      "details": [
        {
          "path": ["q"],
          "message": "Too big: expected string to have <=200 characters"
        }
      ]
    }
  }
  ```
- **Issues Identified:**
  1. Backend validation schema enforces `<= 200` characters on `q`, which is sensible, **but** the top-level `message` is copy-pasted from a LinkedIn setup endpoint (`"Could not save LinkedIn setup. Please check: q."`).
  2. Frontend `"Ask CampusPe anything"` input does not enforce `maxLength="200"` or surface the character limit message, instead showing a generic `"We couldn't load jobs right now"` error state.

### Finding 4 (Observation — Excess Polling): Repeated Calls to `/api/platform/runs/active?platform=linkedin`
- **Observation:** Network logs captured frequent repeated polling of `GET /api/platform/runs/active?platform=linkedin` (`304`) even while browsing unrelated tabs when `runs` are empty.
- **Recommendation:** Pause polling when no active run exists or when the tab is hidden (`document.visibilityState`), or rely on user-initiated refresh / WebSocket push.

### Finding 5 (Blocked / Pending CLI Execution): Unauthenticated & Destructive Write Endpoints
- **Blocked/Pending Automated Checks:** Unauthenticated `401` checks for `/api/auth/me` and `/api/profile` are implemented in [api.spec.ts](../automation/tests/api.spec.ts) (`API-01`, `API-02`) and [CampusPe-API-Collection.json](../API-Testing/CampusPe-API-Collection.json), pending local Playwright/Newman CLI execution (in-page `fetch()` evaluation was blocked by Chrome MCP policy, and direct profile/password `PUT`/`POST` mutations were excluded to preserve genuine account data).
