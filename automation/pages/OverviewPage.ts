import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class OverviewPage extends BasePage {
  readonly heading: Locator;
  readonly promptInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'What are you looking for today?', level: 1 });
    this.promptInput = page.getByRole('textbox', { name: /Ask CampusPe anything/i });
    this.searchButton = page.getByRole('button', { name: 'Search' }).first();
  }

  async open() {
    await super.open('/');
  }

  async ask(query: string) {
    await this.promptInput.fill(query);
    await expect(this.searchButton).toBeEnabled();
    await this.searchButton.click();
  }
}
