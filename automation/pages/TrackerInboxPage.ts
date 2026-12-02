import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class TrackerInboxPage extends BasePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly refreshBtn: Locator;
  readonly copyEmailBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Application Inbox', level: 1 });
    this.searchInput = page.getByRole('textbox', { name: 'Search mail' });
    this.refreshBtn = page.getByRole('button', { name: 'Refresh' });
    this.copyEmailBtn = page.getByRole('button', { name: 'Copy' });
  }

  async open() {
    await super.open('/?section=inbox');
  }

  filterPill(name: 'All mail' | 'Applied' | 'Interviews' | 'Codes' | 'Sign-in' | 'Rejected'): Locator {
    return this.page.getByRole('button', { name, exact: true });
  }
}
