# UI/UX & Compatibility Testing Report — CampusPe Pre-Production

- **Target Application:** `https://preprod-5927.campuspe.com/`
- **Primary Browser Audited Live:** Google Chrome (Desktop & Emulated Responsive Viewports)
- **Cross-Browser Playwright Targets Configured:** Chromium, Firefox, WebKit, Mobile Chrome (`Pixel 5`) in [playwright.config.ts](../automation/playwright.config.ts)
- **Viewports Tested Live:** `1920 × 1080`, `1366 × 768`, `768 × 1024`, `390 × 844`

---

## 1. Responsive Viewport Compatibility Matrix

| Viewport | Device Class | Navigation Shell | Content & Cards | Confirmed Issues Observed |
|---|---|---|---|---|
| **1920 × 1080** | Full HD Desktop | Expanded left sidebar + full top bar (`Colleges Soon`, `Employers Soon`, `Jobs`) | Spacious layout, clean filter row | Floating bottom `"Ask CampusPe anything..."` bar overlaps bottom visible job card buttons (`View Details`, `Apply`) |
| **1366 × 768** | Standard Laptop | Expanded left sidebar + full top bar | All 5 filter dropdowns fit cleanly on one row | Floating `"Ask CampusPe anything..."` bar overlaps bottom card metadata/actions; `Help & Support` `h1` obscured under sticky header |
| **768 × 1024** | Portrait Tablet | Left sidebar remains expanded (`~240px`) instead of collapsing | **Squeezed card column:** heavy title truncation (`Manager Produ...`), `Apply` wraps to half-width 2nd row, `SKILLS REQUIRED` centered oddly | Top bar `Colleges Soon` / `Employers Soon` badges wrap onto a second line beneath labels; floating AI bar overlaps bottom card |
| **390 × 844** | Mobile Portrait | Left sidebar hides; bottom `Mobile dashboard navigation` appears (`Discover`, `History`, `Inbox`, `Settings`, `Profile`, `Account`) | `More filters` collapses dropdowns neatly; single-column cards | **High visual overlap:** Floating `"Ask CampusPe anything..."` bar sits directly over the first job card (`MS Fabric Specialist`) above the bottom nav bar; top-bar `Colleges`/`Employers` links hidden; nav labels inconsistent with desktop (`Applications` -> `History`, `Help` -> `Settings`) |

---

## 2. Detailed UI/UX Findings

### UI-BUG-01 (Medium): Floating AI Search Bar Obstructs Job Cards Across Viewports
- **Affected Route:** `/?section=discover`
- **Observed Behavior:** The `position: fixed` bottom `"Ask CampusPe anything..."` prompt floats directly over job cards. On desktop (`1920×1080`, `1366×768`) it covers the bottom visible card's `View Details` / `Auto Apply` / `Apply` row; on mobile (`390×844`) it overlaps the first job card's metadata above the bottom navigation bar.
- **Recommendation:** Dock the prompt bar inside a dedicated sticky footer container with clear `z-index` separation and bottom padding, or make it collapsible on scroll.

### UI-BUG-02 (Medium): Tablet (`768 × 1024`) Layout Congestion & Top-Bar Badge Wrapping
- **Affected Routes:** Global Top Bar + `/?section=discover`
- **Observed Behavior:**
  1. In the top bar, `Colleges Soon` and `Employers Soon` wrap their `Soon` pill underneath the text while `Jobs` stays single-line, causing vertical misalignment.
  2. Because the left sidebar stays expanded at `768px`, the main Jobs column becomes too narrow: job titles truncate (`Manager Produ...`, `Software Engine...`), `SKILLS REQUIRED` + pill align toward center, and the 3-button action bar wraps `Apply` onto a second line at 50% width.
- **Recommendation:** Auto-collapse the sidebar to icon-only mode below `1024px` (tablet breakpoint) and keep `Soon` badges inline (`whitespace-nowrap`).

### UI-BUG-03 (High): Non-Functional User Profile Menu (No Accessible Logout)
- **Affected Elements:** Top-right `button "A Avinash"` and bottom-left `button "A Avinash Free"` (both declare `aria-haspopup="menu"`)
- **Observed Behavior:** Clicking either button produces neither a visual dropdown menu nor accessible `menuitem` nodes, leaving authenticated users unable to access **Logout / Sign out** from the UI.
- **Recommendation:** Wire click handlers and keyboard (`Enter`/`Space`/`Escape`) menu behavior with explicit `Logout` and `Account Settings` items.

### UI-BUG-04 (Low/Medium): Sticky Header Overlaps/Blurs `Help & Support` Heading
- **Affected Route:** `/?section=help`
- **Observed Behavior:** At default scroll/load state, the `<h1>Help & Support</h1>` title sits behind the translucent blurred sticky top bar, making the page header unreadable.
- **Recommendation:** Add sufficient `padding-top` / scroll margin above the Help container so the `<h1>` clears the sticky header.

### UI-BUG-05 (Medium): Open Job Details Drawer Prevents Switching Cards in Background
- **Affected Route:** `/?section=discover&job=<id>`
- **Observed Behavior:** Clicking `View Details` on a visible background card while the right-hand Job Details drawer is already open does not update the drawer to the newly clicked job; the user must manually close the drawer first.
- **Recommendation:** Allow clicking any visible card's `View Details` to seamlessly replace the active job in the side panel.

### UI-UX-06 (Low): Desktop vs Mobile Navigation Naming Inconsistency
- **Observed Behavior:** Desktop sidebar uses `Jobs`, `Applications`, `Tracker inbox`, `Resume & Profile`, `Help`, whereas Mobile bottom navigation (`390×844`) labels the tabs `Discover`, `History`, `Inbox`, `Settings`, `Profile`, `Account`.
- **Recommendation:** Standardize terminology across breakpoints (e.g., `Jobs`, `Applications`, `Inbox`, `Profile`, `Help`) so users and documentation match consistently.

### UI-UX-07 (Low): Left Profile Setup Sidebar Scroll Clipping
- **Affected Route:** `/?section=application-profile`
- **Observed Behavior:** On `1366×768`, step `7 Additional information` inside the left `PROFILE SETUP` card is clipped below the internal scroll fold, requiring an inner scrollbar inside the card alongside the main page scrollbar.

---

## 3. Accessibility Audit Summary
| Check | Result | Details |
|---|---|---|
| **Page Landmarks** | Pass | Consistent `navigation` (`Dashboard navigation`, `CampusPe`, `Mobile dashboard navigation`), `region`, and `dialog` landmarks. |
| **Heading Hierarchy (`h1`)** | Partial Pass | Every major section exposes one clear `level="1"` heading; however, `Help & Support` `h1` is visually obscured behind the sticky header. |
| **Form & Control Labels** | Partial Pass | Job filters and profile inputs have clear labels; **exception:** Help & Support `searchbox` lacks an initial accessible label (`aria-label`) until text is entered. |
| **Menu ARIA State** | **Fail** | User profile buttons carry `aria-haspopup="menu"`, but clicking them neither sets `aria-expanded="true"` nor renders menu items. |
| **Error Feedback & Live Alerts** | Pass | Coming Soon waitlist renders `role="alert"` (`"Enter a valid email address."`); Password & Security announces live mismatch status (`"✕ Doesn't match the new password"`). |
| **Cross-Browser Status** | Automated / Pending CLI | Chromium verified live via DevTools; Firefox, WebKit, and Mobile Chrome (`Pixel 5`) are configured in [playwright.config.ts](../automation/playwright.config.ts) and [responsive.spec.ts](../automation/tests/responsive.spec.ts) for local Playwright execution. |
