# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: routing-and-bugs.spec.ts >> CampusPe Defect Regression Checks >> BUG-08: Auto Apply extension modal opens cleanly and closes via Maybe later
- Location: tests\routing-and-bugs.spec.ts:52:3

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('navigation', { name: 'Dashboard navigation' }).getByRole('button', { name: /Auto Apply/i })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - complementary [ref=e4]:
    - button "CampusPe home" [ref=e5] [cursor=pointer]:
      - img "CampusPe" [ref=e6]
    - button "Collapse sidebar" [expanded] [ref=e7] [cursor=pointer]
    - navigation "Dashboard navigation" [ref=e11]:
      - paragraph [ref=e12]: Discover
      - button "Overview" [ref=e13] [cursor=pointer]
      - button "Jobs" [ref=e17] [cursor=pointer]
      - paragraph [ref=e22]: My activity
      - button "Applications" [ref=e23] [cursor=pointer]
      - button "Tracker inbox" [ref=e28] [cursor=pointer]
      - paragraph [ref=e32]: My career
      - button "Resume & Profile 10%" [ref=e33] [cursor=pointer]:
        - text: Resume & Profile
        - generic [ref=e38]: 10%
      - paragraph [ref=e39]: Support
      - button "Help" [ref=e40] [cursor=pointer]
    - button "Auto Apply Install extension" [ref=e45] [cursor=pointer]:
      - generic [ref=e46]:
        - generic [ref=e47]: Auto Apply
        - generic [ref=e48]: Install extension
    - button "A Avinash Free" [ref=e52] [cursor=pointer]:
      - generic [ref=e53]: A
      - generic [ref=e54]:
        - generic [ref=e55]: Avinash
        - generic [ref=e56]: Free
  - main [ref=e59]:
    - generic [ref=e60]:
      - navigation "CampusPe" [ref=e61]:
        - link [ref=e62] [cursor=pointer]:
          - /url: /coming-soon/college
          - text: Colleges
          - emphasis [ref=e63]: Soon
        - link [ref=e64] [cursor=pointer]:
          - /url: /coming-soon/company
          - text: Employers
          - emphasis [ref=e65]: Soon
        - link "Jobs" [ref=e66] [cursor=pointer]:
          - /url: /
      - button "Tracker inbox, 0 messages" [ref=e67] [cursor=pointer]
      - button "A Avinash" [ref=e72] [cursor=pointer]:
        - generic [ref=e73]: A
        - generic [ref=e74]: Avinash
    - generic [ref=e78]:
      - region "Profile completeness" [ref=e79]:
        - generic [ref=e80]: 10%
        - generic [ref=e82]:
          - heading "Complete your profile" [level=2] [ref=e83]
          - paragraph [ref=e84]: "Missing: Personal details, Education, Work experience +2 more"
        - button "Complete Profile" [ref=e85] [cursor=pointer]
        - button "Dismiss" [ref=e90] [cursor=pointer]
      - generic [ref=e94]:
        - heading "What are you looking for today?" [level=1] [ref=e96]
        - paragraph [ref=e97]: Explore colleges, courses, full-time jobs, part-time jobs, internships, events and more.
        - generic [ref=e98]:
          - textbox "Ask CampusPe anything" [ref=e99]:
            - /placeholder: Ask CampusPe anything... Find jobs, colleges, internships & more
          - generic [ref=e100]:
            - button "Attach Resume" [ref=e101] [cursor=pointer]
            - button "Choose File" [ref=e104]
            - button "Search" [disabled] [ref=e105]
      - generic [ref=e108]:
        - generic [ref=e109]:
          - generic [ref=e110]: Your activity
          - button "View All" [ref=e111] [cursor=pointer]
        - generic [ref=e114]:
          - button "Recent Applications Nothing Yet" [ref=e115] [cursor=pointer]:
            - generic [ref=e116]: Recent Applications
            - generic [ref=e118]: Nothing Yet
          - button "Upcoming Interview Nothing Yet" [ref=e121] [cursor=pointer]:
            - generic [ref=e122]: Upcoming Interview
            - generic [ref=e124]: Nothing Yet
          - button "Pending Assignments Nothing Yet" [ref=e127] [cursor=pointer]:
            - generic [ref=e128]: Pending Assignments
            - generic [ref=e130]: Nothing Yet
```

# Test source

```ts
  1  | import { Locator, Page } from '@playwright/test';
  2  | import { BasePage } from './BasePage';
  3  | 
  4  | export class SidebarNav extends BasePage {
  5  |   readonly sidebar: Locator;
  6  |   readonly topNav: Locator;
  7  |   readonly mobileNav: Locator;
  8  | 
  9  |   constructor(page: Page) {
  10 |     super(page);
  11 |     this.sidebar = page.getByRole('navigation', { name: 'Dashboard navigation' });
  12 |     this.topNav = page.getByRole('navigation', { name: 'CampusPe' });
  13 |     this.mobileNav = page.getByRole('navigation', { name: 'Mobile dashboard navigation' });
  14 |   }
  15 | 
  16 |   navItem(name: string | RegExp): Locator {
  17 |     return this.sidebar
  18 |       .getByRole('button', { name })
  19 |       .or(this.sidebar.getByRole('link', { name }));
  20 |   }
  21 | 
  22 |   async goToOverview(): Promise<void> {
  23 |     await this.navItem(/^Overview$/i).click();
  24 |   }
  25 | 
  26 |   async goToJobs(): Promise<void> {
  27 |     await this.navItem(/^Jobs$/i).click();
  28 |   }
  29 | 
  30 |   async goToApplications(): Promise<void> {
  31 |     await this.navItem(/^Applications$/i).click();
  32 |   }
  33 | 
  34 |   async goToTrackerInbox(): Promise<void> {
  35 |     await this.navItem(/^Tracker inbox$/i).click();
  36 |   }
  37 | 
  38 |   async goToResumeProfile(): Promise<void> {
  39 |     await this.navItem(/Resume & Profile/i).click();
  40 |   }
  41 | 
  42 |   async goToHelp(): Promise<void> {
  43 |     await this.navItem(/^Help$/i).click();
  44 |   }
  45 | 
  46 |   async openAutoApplyModal(): Promise<void> {
> 47 |     await this.sidebar.getByRole('button', { name: /Auto Apply/i }).click();
     |                                                                     ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  48 |   }
  49 | 
  50 |   async toggleCollapseSidebar(): Promise<void> {
  51 |     await this.page.getByRole('button', { name: /Collapse sidebar|Expand sidebar/i }).click();
  52 |   }
  53 | 
  54 |   async clickTopColleges(): Promise<void> {
  55 |     await this.topNav.getByRole('link', { name: /Colleges/i }).click();
  56 |   }
  57 | 
  58 |   async clickTopEmployers(): Promise<void> {
  59 |     await this.topNav.getByRole('link', { name: /Employers/i }).click();
  60 |   }
  61 | 
  62 |   topRightUserMenuButton(): Locator {
  63 |     return this.topNav.locator('button[aria-haspopup="menu"]');
  64 |   }
  65 | 
  66 |   sidebarUserMenuButton(): Locator {
  67 |     return this.sidebar.locator('button[aria-haspopup="menu"]');
  68 |   }
  69 | }
  70 | 
```