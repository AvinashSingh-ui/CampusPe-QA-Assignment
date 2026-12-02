import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ApplicationsPage extends BasePage {
  readonly heading: Locator;
  readonly boardSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Your applications', level: 1 });
    this.boardSelect = page.getByRole('combobox', { name: /Job board/i }).or(page.locator('select').first());
  }

  async open() {
    await super.open('/?section=applications');
  }

  tab(label: 'All' | 'Needs input' | 'Applied' | 'Failed'): Locator {
    const pattern = new RegExp(`^${label}\\s*\\(`, 'i');
    return this.page.getByRole('tab', { name: pattern }).or(this.page.getByRole('button', { name: pattern }));
  }
}
