import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SidebarNav extends BasePage {
  readonly sidebar: Locator;
  readonly topBar: Locator;
  readonly mobileBar: Locator;

  constructor(page: Page) {
    super(page);
    this.sidebar = page.getByRole('navigation', { name: 'Dashboard navigation' });
    this.topBar = page.getByRole('navigation', { name: 'CampusPe' });
    this.mobileBar = page.getByRole('navigation', { name: 'Mobile dashboard navigation' });
  }

  async openSection(label: 'Overview' | 'Jobs' | 'Applications' | 'Tracker inbox' | 'Help') {
    const pattern = new RegExp(`^${label}$`, 'i');
    await this.sidebar.getByRole('button', { name: pattern }).or(
      this.sidebar.getByRole('link', { name: pattern })
    ).click();
  }

  async openProfile() {
    await this.sidebar.getByRole('button', { name: /Resume & Profile/i }).or(
      this.sidebar.getByRole('link', { name: /Resume & Profile/i })
    ).click();
  }

  async openAutoApplyModal() {
    await this.sidebar.getByRole('button', { name: /Auto Apply/i }).click();
  }
}
