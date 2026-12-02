import { Page } from '@playwright/test';

export class BasePage {
  constructor(readonly page: Page) {}

  async open(urlPath = '/') {
    await this.page.goto(urlPath, { waitUntil: 'domcontentloaded' });
  }

  async hasHorizontalOverflow(): Promise<boolean> {
    return this.page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
  }
}
