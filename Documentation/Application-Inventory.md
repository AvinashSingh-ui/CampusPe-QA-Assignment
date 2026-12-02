# Application Inventory — CampusPe Pre-Production Platform

- **Application URL:** `https://preprod-5927.campuspe.com/`
- **Backend API Base URL:** `https://api-preprod.campuspe.com`
- **Account Type Inspected:** Authenticated Candidate Account (`Free` tier)
- **Inspection Method:** Live Chrome DevTools exploration (strictly non-destructive / read-only)

---

## 1. Global Application Shell

### 1.1 Top Navigation Bar (`navigation "CampusPe"`)
| Element | Role / Type | Destination / Action | Availability Status |
|---|---|---|---|
| **Colleges (`Soon`)** | Link | `/coming-soon/college` | Placeholder (`Coming Soon`); SPA link works, **direct URL/refresh returns HTTP 404** |
| **Employers (`Soon`)** | Link | `/coming-soon/company` | Placeholder (`Coming Soon`); SPA link works, **direct URL/refresh returns HTTP 404** |
| **Jobs** | Link | `/` | Available (note: clicking while on `?section=discover` does not reset to Overview) |
| **Notification / Inbox Icon** | Button (`Tracker inbox, 0 messages`) | Navigates to `?section=inbox` | Available |
| **User Profile Button** | Button (`A Avinash`, `aria-haspopup="menu"`) | Intended user dropdown menu | **UI/A11y Defect:** Clicking does not expand menu items in accessibility tree |

### 1.2 Left Sidebar (`navigation "Dashboard navigation"`)
- **DISCOVER:** `Overview` (`/`), `Jobs` (`?section=discover`)
- **MY ACTIVITY:** `Applications` (`?section=applications`), `Tracker inbox` (`?section=inbox`)
- **MY CAREER:** `Resume & Profile 7%` (`?section=application-profile`)
- **SUPPORT:** `Help` (`?section=help`)
- **Footer Controls:** `Auto Apply Install extension` modal trigger, User card (`A Avinash Free`, `aria-haspopup="menu"`), `Collapse sidebar` toggle button
- **Mobile Replacement (`390×844`):** Replaces left sidebar with bottom `navigation "Mobile dashboard navigation"` (`Discover`, `History`, `Inbox`, `Settings`, `Profile`, `Account`)

---

## 2. Module-by-Module Inventory

| # | Module | Route / URL | Status | Key UI Elements, Inputs & Actions | Integrations / Dependencies | Observed Issues / Notes |
|---|---|---|---|---|---|---|
| 1 | **Overview** | `/` | Active (Partial empty activity) | `Complete your profile` banner (`7%`, `Complete Profile`, `Dismiss`), Hero `h1 "What are you looking for today?"`, AI search bar, `YOUR ACTIVITY` (`View All`, `Recent Applications`, `Upcoming Interview`, `Pending Assignments` showing `Nothing Yet`) | `GET /api/auth/me`, `GET /api/profile`, `GET /api/automation/runs` | Activity cards show empty state when no applications exist |
| 2 | **CampusPe AI Assistant** | `/` & bottom bar in `?section=discover` | Active | `textbox "Ask CampusPe anything..."`, `button "Attach Resume"`, `button "Choose File"`, `button "Search"` (disabled on empty/whitespace), `button "Search by voice"` (on Jobs bar) | `GET /api/jobs/live?country=india&sort=recommended&limit=20&q=...` | Valid prompt redirects to `?section=discover` with matching jobs; floating bar on Jobs overlaps cards at bottom |
| 3 | **Jobs (Discover)** | `/?section=discover` | Active (`3,905 jobs`) | Job Type chips (`All Types`, `Full-Time`, `Part-Time`, `Internship`, `Freelance`, `Gig/Flexible`), Region toggle (`India`, `Worldwide`), `textbox "Location"`, dropdowns (`Work Mode`, `Experience`, `Sort By`, `Salary`, `Posted`), `Upload Resume`, job cards (`View Details`, `Auto Apply`, `Apply`), `Load more jobs` | `GET /api/jobs/live`, `GET /api/jobs/recommended`, `GET /api/jobs/saved`, `POST /api/jobs/live/track` | **Bugs:** Category/Skill misclassification (`MS Fabric Specialist` -> `Doctors & Medical`, `MLRO, Indonesia` -> `Front-End Programming`); background `View Details` blocked while modal open |
| 4 | **Job Details Panel** | `/?section=discover&job=<id>` | Active | Company header, external board domain (`jobs.smartrecruiters.com`, etc.), Share & Close buttons, `Job Description`, `Qualifications`, `Additional information`, `Skills`, `Auto Apply with CampusPe`, `Apply on company site` | `POST /api/jobs/live/track` | Live submission not triggered per non-destructive policy |
| 5 | **Applications** | `/?section=applications` | Active (Empty state) | `APPLICATION TRACKER`, `h1 "Your applications"`, `combobox "Job board"` (11 options: `All job boards`, `Ashby`, `Breezy`, `Greenhouse`, `Lever`, `LinkedIn`, `Naukri`, `Rippling`, `SmartRecruiters`, `Workable`, `Workday`), tabs (`All (0)`, `Needs input (0)`, `Applied (0)`, `Failed (0)`) | `GET /api/automation/runs`, `GET /api/automation/boards`, `GET /api/platform/runs/active?platform=linkedin`, `GET /api/job-connections/naukri/setup` | Populated row actions **Blocked** (0 applications per no-apply constraint) |
| 6 | **Tracker Inbox** | `/?section=inbox` | Active (Empty state) | `h1 "Application Inbox"`, `Your Application Email` (`Active` + `Copy`), `Platform portal password` (masked + `Show`), filter pills (`All mail`, `Applied`, `Interviews`, `Codes`, `Sign-in`, `Rejected`), `textbox "Search mail"`, `Refresh` button, `"No mail yet"` | `GET /api/profile/inbox` | Populated message list **Blocked** (no incoming employer emails yet) |
| 7 | **Resume & Profile (Shell)** | `/?section=application-profile` | Active (`7%` complete) | Top tabs (`Profile`, `Password & Security`), left summary card (`Add profile photo`, `Add your professional title`, completeness %, `Open to Work` switch, 7-step setup nav, `SOCIAL & LINKS`) | `GET /api/profile`, `GET /api/locations/countries` | Left sidebar setup menu requires internal vertical scroll to see step 7 (`Additional information`) |
| 8 | **Resume Upload** | `/?section=application-profile` (Step 1) | Active | `Upload Your Resume` dropzone, `browse files`, `Browse files` (`PDF, DOC, DOCX up to 10 MB`) | Client dropzone + profile parser | Live file upload mutation skipped to avoid altering genuine user profile |
| 9 | **Personal Details** | `/?section=application-profile` (Step 1) | Active | `First Name *`, `Last Name`, `Phone Number *` (country code + number), `Email Address` (pre-filled), `Country`, `State` (disabled until Country selected), `Pin Code`, `City`, `Date of Birth` + date picker, `Gender`, `Add links`, `Back` (disabled), `Skip for now`, `Save & Continue` | `GET /api/profile`, `GET /api/locations/countries` | `State` correctly disabled until country selected; save skipped to preserve profile |
| 10 | **Education** | `/?section=application-profile` (Step 2) | Active | `I don't have a formal education...` checkbox, `Remove`, `Qualification`, `Degree or course program`, `College or university`, `Specialization or Major`, `Graduation Start Year`, `End Year`, `CGPA / Score`, `Currently pursuing...`, `Add another qualification` | `GET /api/profile` | Navigation & inputs verified non-destructively |
| 11 | **Experience** | `/?section=application-profile` (Step 3) | Active | `Do you have any work experience?` radios (`Yes` / `No`), `Job Title *`, `Company Name *`, `Employment Type`, `Location`, Work mode radios (`On-Site`, `Remote`, `Hybrid`), `Start date`, `End date`, `Currently working here`, `Description & Key Contributions`, `Skills and tools used`, `Add another experience` | `GET /api/profile` | Navigation & inputs verified non-destructively |
| 12 | **Projects** | `/?section=application-profile` (Step 4) | Active | `I do not have any projects...` checkbox, `Project Title`, `Project Link (Optional)`, `Project Description (Optional)`, `Project skills`, `Add another project` | `GET /api/profile` | Navigation & inputs verified non-destructively |
| 13 | **Skills & Interests** | `/?section=application-profile` (Step 5) | Active | `textbox "Skills"`, 12 career interest toggle chips (`IT & software`, `Business & management`, `Finance & accounting`, `Sales & marketing`, `Hospitality`, `Human resources`, `Design`, `Manufacturing`, `Healthcare`, `Education`, `Retail`, `Operations`) | `GET /api/profile` | Navigation & chip controls verified |
| 14 | **Job Preferences** | `/?section=application-profile` (Step 6) | Active | `Preferred job titles` + quick chips, `Preferred job locations` + city chips, Work Mode & Work type checkboxes, Min/Max expected compensation (`Currency`, `Pay period`, quick CTC pills), Notice period radios, Relocation/Authorization/Visa Yes/No controls, `Legal authorization basis`, `Add another target country / jurisdiction` | `GET /api/profile` | Navigation & preference controls verified |
| 15 | **Additional Information** | `/?section=application-profile` (Step 7) | Active | 3 multiline fields with live counters (`0/2000`, `0/3000`, `0/3000`), `Voluntary Information` dropdowns (`Gender identity`, `Sexual orientation`, `Race or ethnicity`, `Disability status`, `Veteran status`), `Allow CampusPe to suggest these answers...` switch, `Save profile` | `GET /api/profile` | Navigation & counters verified |
| 16 | **Social & Links** | Left panel of `?section=application-profile` | Active | `+ Add Link` button, `LinkedIn`, `GitHub`, `X (Twitter)`, `Portfolio` inputs | `GET /api/profile` | Present in left profile summary card |
| 17 | **Open to Work** | Left panel of `?section=application-profile` | Active | `switch "Open to Work Inactive"` | `GET /api/profile` | Not toggled permanently to preserve real account state |
| 18 | **Password & Security** | `?section=application-profile` -> Tab 2 | Active | `Change Password`, `Start over`, `New password` (`0/64`) + `Show password`, `Confirm new password` + `Show password`, `Update Password` | Auth / Password update API | Live strength indicator (`Weak`) & mismatch alert (`Doesn't match the new password`) verified; submission blocked per credential safety rule |
| 19 | **Help & Support** | `/?section=help` | Active | `h1 "Help & Support"`, `searchbox`, popular chips (`Auto-Apply status`, `Resume ATS score`, `Interview scheduler`, `Subscription plan`), `Raise a Ticket` (inline form with tabs, `Subject` 0/80, `Issue Description` 0/1000, up to 3 screenshots/10 MB), `Give Feedback`, `Your support requests` (`0 open`), 4 FAQ accordions | Client support / FAQ UI | Searchbox lacks initial `aria-label`; sticky header blurs `Help & Support` heading at top |
| 20 | **Auto Apply Extension** | Sidebar modal trigger | Active | `dialog "Apply to Jobs Faster"`, `link "Add CampusPe to Chrome — It's Free"` (Chrome Web Store URL), `Maybe later`, `Close` | External Chrome Web Store | Extension installation external to web app (**Blocked** for automated install) |
| 21 | **Colleges (`Soon`)** | `/coming-soon/college` | Placeholder | `CampusPe for College`, `h1 "Coming Soon Get Notified When we Launch"`, `Email address`, `Notify Me` validation (`Enter a valid email address.`), `My dashboard`, social links, `Privacy Policy` | Waitlist UI | **Defect:** Direct URL load/refresh returns HTTP 404 |
| 22 | **Employers (`Soon`)** | `/coming-soon/company` | Placeholder | `Coming Soon`, `h1 "Get Notified When we Launch"`, `Email address`, `Notify Me`, `My dashboard` | Waitlist UI | **Defect:** Direct URL load/refresh returns HTTP 404 |
