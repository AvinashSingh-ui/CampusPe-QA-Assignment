import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HelpPage extends BasePage {
  readonly searchBox: Locator;
  readonly raiseTicketBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.searchBox = page.getByRole('searchbox');
    this.raiseTicketBtn = page.getByRole('button', { name: 'Raise a Ticket' });
  }

  async open() {
    await super.open('/?section=help');
  }
}
