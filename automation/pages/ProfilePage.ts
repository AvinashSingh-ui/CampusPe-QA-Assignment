import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProfilePage extends BasePage {
  readonly profileTab: Locator;
  readonly securityTab: Locator;
  readonly resumeHeading: Locator;
  readonly resumeInput: Locator;
  readonly firstNameInput: Locator;
  readonly newPasswordInput: Locator;
  readonly confirmPasswordInput: Locator;

  constructor(page: Page) {
    super(page);
    this.profileTab = page.getByRole('tab', { name: 'Profile' }).or(page.getByRole('button', { name: 'Profile', exact: true }));
    this.securityTab = page.getByRole('tab', { name: 'Password & Security' }).or(page.getByRole('button', { name: 'Password & Security' }));
    this.resumeHeading = page.getByRole('heading', { name: 'Upload Your Resume', level: 2 });
    this.resumeInput = page.locator('input[type="file"]').first();
    this.firstNameInput = page.getByLabel(/First Name/i);
    this.newPasswordInput = page.getByLabel('New password', { exact: true });
    this.confirmPasswordInput = page.getByLabel('Confirm new password');
  }

  async open() {
    await super.open('/?section=application-profile');
  }

  async goToStep(step: string) {
    await this.page.getByRole('button', { name: new RegExp(step, 'i') }).click();
  }

  async openSecurityTab() {
    await this.securityTab.click();
    await expect(this.page.getByRole('heading', { name: 'Change Password', level: 2 })).toBeVisible();
  }
}
