# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke.spec.ts >> CampusPe Smoke Suite >> SMK-02: Sidebar navigation transitions across all primary sections
- Location: tests\smoke.spec.ts:18:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Raise a Ticket' })
Expected: visible
Error: strict mode violation: getByRole('button', { name: 'Raise a Ticket' }) resolved to 2 elements:
    1) <button type="button">…</button> aka getByRole('button', { name: 'Raise a Ticket' }).first()
    2) <button type="button" class="help-primary">Raise a Ticket</button> aka locator('button').filter({ hasText: /^Raise a Ticket$/ })

Call log:
  - Expect "toBeVisible" getByRole('button', { name: 'Raise a Ticket' }) with timeout 5000ms
  - waiting for getByRole('button', { name: 'Raise a Ticket' })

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
      - button "Help" [active] [ref=e40] [cursor=pointer]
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
      - heading "Help & Support" [level=1] [ref=e79]
      - paragraph [ref=e80]: How can we help you?
      - searchbox [ref=e85]
      - generic [ref=e86]:
        - generic [ref=e87]: "Popular:"
        - button "⚡ Auto-Apply status" [ref=e88] [cursor=pointer]
        - button "Resume ATS score" [ref=e89] [cursor=pointer]
        - button "Interview scheduler" [ref=e90] [cursor=pointer]
        - button "Subscription plan" [ref=e91] [cursor=pointer]
      - generic [ref=e92]:
        - article [ref=e93]:
          - heading "Report an issue" [level=2] [ref=e97]
          - paragraph [ref=e98]: Something not working? Let us know.
          - button "Raise a Ticket" [ref=e100] [cursor=pointer]
        - article [ref=e103]:
          - heading "Share feedback" [level=2] [ref=e107]
          - paragraph [ref=e108]: Share your experience or suggest improvements.
          - generic [ref=e109]:
            - generic [ref=e110]: Reviewed weekly
            - button "Give Feedback" [ref=e111] [cursor=pointer]
      - generic [ref=e114]:
        - heading "Your support requests" [level=2] [ref=e115]
        - generic [ref=e116]: 0 open
        - button "View all requests" [ref=e117] [cursor=pointer]
      - generic [ref=e124]:
        - text: No active support requests
        - paragraph [ref=e125]: Your reported issues will appear here.
      - heading "Frequently asked questions" [level=2] [ref=e127]
      - generic [ref=e128]:
        - button "How does CampusPe Auto Apply work?" [ref=e130] [cursor=pointer]
        - button "How do I track my active job applications & interview stages?" [ref=e135] [cursor=pointer]
        - button "How can I update my profile and ATS resume?" [ref=e140] [cursor=pointer]
        - button "How do I contact CampusPe about a problem?" [ref=e145] [cursor=pointer]
```

# Test source

```ts
  1  | import { Locator, Page, expect } from '@playwright/test';
  2  | import { BasePage } from './BasePage';
  3  | 
  4  | export class HelpPage extends BasePage {
  5  |   readonly heading: Locator;
  6  |   readonly searchBox: Locator;
  7  |   readonly raiseTicketButton: Locator;
  8  |   readonly giveFeedbackButton: Locator;
  9  | 
  10 |   constructor(page: Page) {
  11 |     super(page);
  12 |     this.heading = page.getByRole('heading', { name: 'Help & Support', level: 1 });
  13 |     this.searchBox = page.getByRole('searchbox');
  14 |     this.raiseTicketButton = page.getByRole('button', { name: 'Raise a Ticket' });
  15 |     this.giveFeedbackButton = page.getByRole('button', { name: 'Give Feedback' });
  16 |   }
  17 | 
  18 |   async open(): Promise<void> {
  19 |     await this.goto('/?section=help');
  20 |   }
  21 | 
  22 |   async expectLoaded(): Promise<void> {
  23 |     await expect(this.searchBox).toBeVisible();
> 24 |     await expect(this.raiseTicketButton).toBeVisible();
     |                                          ^ Error: expect(locator).toBeVisible() failed
  25 |   }
  26 | }
  27 | 
```