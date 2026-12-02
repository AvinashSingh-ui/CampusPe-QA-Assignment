# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: routing-and-bugs.spec.ts >> CampusPe Defect Regression Checks >> BUG-04: AI prompt >200 chars should be prevented by maxLength or friendly client validation (not 400 LinkedIn setup error)
- Location: tests\routing-and-bugs.spec.ts:36:3

# Error details

```
Error: BUG-04: Input lacks maxLength=200 enforcement matching backend /api/jobs/live constraint

expect(received).toBeLessThanOrEqual(expected)

Expected: <= 200
Received:    351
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
          - textbox "Ask CampusPe anything" [active] [ref=e99]:
            - /placeholder: Ask CampusPe anything... Find jobs, colleges, internships & more
            - text: software engineering internship software engineering internship software engineering internship software engineering internship software engineering internship software engineering internship software engineering internship software engineering internship software engineering internship software engineering internship software engineering internship
          - generic [ref=e100]:
            - button "Attach Resume" [ref=e101] [cursor=pointer]
            - button "Choose File" [ref=e104]
            - button "Search" [ref=e105] [cursor=pointer]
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
  1  | import { test, expect, requireAuthSession } from '../fixtures/auth.fixture';
  2  | 
  3  | test.describe('CampusPe Defect Regression Checks', () => {
  4  |   test.beforeEach(async () => {
  5  |     requireAuthSession();
  6  |   });
  7  | 
  8  |   test('BUG-01: Direct deep-link to /coming-soon/college and /coming-soon/company should serve HTTP 200 SPA fallback', async ({
  9  |     page,
  10 |   }) => {
  11 |     const collegeResp = await page.goto('/coming-soon/college', { waitUntil: 'domcontentloaded' });
  12 |     expect(collegeResp?.status(), 'BUG-01: /coming-soon/college returned 404 on direct load').toBe(200);
  13 | 
  14 |     const companyResp = await page.goto('/coming-soon/company', { waitUntil: 'domcontentloaded' });
  15 |     expect(companyResp?.status(), 'BUG-01: /coming-soon/company returned 404 on direct load').toBe(200);
  16 |   });
  17 | 
  18 |   test('BUG-02: Clicking user menu button should open accessible menu containing Logout option', async ({
  19 |     overviewPage,
  20 |     sidebar,
  21 |   }) => {
  22 |     await overviewPage.open();
  23 |     await overviewPage.expectLoaded();
  24 | 
  25 |     const userMenuBtn = sidebar.topRightUserMenuButton();
  26 |     await expect(userMenuBtn).toBeVisible();
  27 |     await userMenuBtn.click();
  28 | 
  29 |     const menuItems = overviewPage.page.getByRole('menuitem');
  30 |     await expect(
  31 |       menuItems.first(),
  32 |       'BUG-02: Clicking user profile button did not render an accessible dropdown menu'
  33 |     ).toBeVisible({ timeout: 3000 });
  34 |   });
  35 | 
  36 |   test('BUG-04: AI prompt >200 chars should be prevented by maxLength or friendly client validation (not 400 LinkedIn setup error)', async ({
  37 |     overviewPage,
  38 |   }) => {
  39 |     await overviewPage.open();
  40 |     await overviewPage.expectLoaded();
  41 | 
  42 |     const longQuery = 'software engineering internship '.repeat(11).trim(); // >300 chars
  43 |     await overviewPage.aiPromptInput.fill(longQuery);
  44 |     const actualLen = (await overviewPage.aiPromptInput.inputValue()).length;
  45 | 
  46 |     expect(
  47 |       actualLen,
  48 |       'BUG-04: Input lacks maxLength=200 enforcement matching backend /api/jobs/live constraint'
> 49 |     ).toBeLessThanOrEqual(200);
     |       ^ Error: BUG-04: Input lacks maxLength=200 enforcement matching backend /api/jobs/live constraint
  50 |   });
  51 | 
  52 |   test('BUG-08: Auto Apply extension modal opens cleanly and closes via Maybe later', async ({
  53 |     overviewPage,
  54 |     sidebar,
  55 |   }) => {
  56 |     await overviewPage.open();
  57 |     await sidebar.openAutoApplyModal();
  58 | 
  59 |     const dialog = overviewPage.page.getByRole('dialog', { name: 'Apply to Jobs Faster' });
  60 |     await expect(dialog).toBeVisible();
  61 |     await expect(dialog.getByRole('link', { name: /Add CampusPe to Chrome/i })).toBeVisible();
  62 | 
  63 |     await dialog.getByRole('button', { name: 'Maybe later' }).click();
  64 |     await expect(dialog).toBeHidden();
  65 |   });
  66 | });
  67 | 
```