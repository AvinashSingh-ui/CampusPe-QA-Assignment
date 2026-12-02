# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke.spec.ts >> CampusPe Smoke Suite >> SMK-06: Help & Support filters FAQs and opens Raise a Ticket form cleanly
- Location: tests\smoke.spec.ts:88:3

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
      - button "Resume & Profile" [ref=e33] [cursor=pointer]
      - paragraph [ref=e38]: Support
      - button "Help" [ref=e39] [cursor=pointer]
    - button "Auto Apply Install extension" [ref=e44] [cursor=pointer]:
      - generic [ref=e45]:
        - generic [ref=e46]: Auto Apply
        - generic [ref=e47]: Install extension
    - button "A Avinash Free" [ref=e51] [cursor=pointer]:
      - generic [ref=e52]: A
      - generic [ref=e53]:
        - generic [ref=e54]: Avinash
        - generic [ref=e55]: Free
  - main [ref=e58]:
    - generic [ref=e59]:
      - navigation "CampusPe" [ref=e60]:
        - link [ref=e61] [cursor=pointer]:
          - /url: /coming-soon/college
          - text: Colleges
          - emphasis [ref=e62]: Soon
        - link [ref=e63] [cursor=pointer]:
          - /url: /coming-soon/company
          - text: Employers
          - emphasis [ref=e64]: Soon
        - link "Jobs" [ref=e65] [cursor=pointer]:
          - /url: /
      - button "Tracker inbox, 0 messages" [ref=e66] [cursor=pointer]
      - button "A Avinash" [ref=e71] [cursor=pointer]:
        - generic [ref=e72]: A
        - generic [ref=e73]: Avinash
    - generic [ref=e77]:
      - heading "Help & Support" [level=1] [ref=e78]
      - paragraph [ref=e79]: How can we help you?
      - searchbox [ref=e84]
      - generic [ref=e85]:
        - generic [ref=e86]: "Popular:"
        - button "⚡ Auto-Apply status" [ref=e87] [cursor=pointer]
        - button "Resume ATS score" [ref=e88] [cursor=pointer]
        - button "Interview scheduler" [ref=e89] [cursor=pointer]
        - button "Subscription plan" [ref=e90] [cursor=pointer]
      - generic [ref=e91]:
        - article [ref=e92]:
          - heading "Report an issue" [level=2] [ref=e96]
          - paragraph [ref=e97]: Something not working? Let us know.
          - button "Raise a Ticket" [ref=e99] [cursor=pointer]
        - article [ref=e102]:
          - heading "Share feedback" [level=2] [ref=e106]
          - paragraph [ref=e107]: Share your experience or suggest improvements.
          - generic [ref=e108]:
            - generic [ref=e109]: Reviewed weekly
            - button "Give Feedback" [ref=e110] [cursor=pointer]
      - generic [ref=e113]:
        - heading "Your support requests" [level=2] [ref=e114]
        - generic [ref=e115]: 0 open
        - button "View all requests" [ref=e116] [cursor=pointer]
      - generic [ref=e123]:
        - text: No active support requests
        - paragraph [ref=e124]: Your reported issues will appear here.
      - heading "Frequently asked questions" [level=2] [ref=e126]
      - generic [ref=e127]:
        - button "How does CampusPe Auto Apply work?" [ref=e129] [cursor=pointer]
        - button "How do I track my active job applications & interview stages?" [ref=e134] [cursor=pointer]
        - button "How can I update my profile and ATS resume?" [ref=e139] [cursor=pointer]
        - button "How do I contact CampusPe about a problem?" [ref=e144] [cursor=pointer]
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