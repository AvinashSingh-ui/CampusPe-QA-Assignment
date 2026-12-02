import { expect, skipIfNotLoggedIn, test } from '../fixtures/auth.fixture';

test.describe('Profile, Security & Coming Soon Validation', () => {
  test.beforeEach(skipIfNotLoggedIn);

  test('profile settings shows tabs, resume upload, and personal fields', async ({ profilePage }) => {
    await profilePage.open();
    await expect(profilePage.profileTab).toBeVisible();
    await expect(profilePage.securityTab).toBeVisible();
    await expect(profilePage.resumeHeading).toBeVisible();
    await expect(profilePage.firstNameInput).toBeVisible();
  });

  test('shows required markers and disables State until Country is chosen', async ({ profilePage }) => {
    await profilePage.open();
    await expect(profilePage.page.getByText('First Name *')).toBeVisible();
    await expect(profilePage.page.getByText('Phone Number *')).toBeVisible();

    const countrySelect = profilePage.page.getByRole('combobox', { name: /Country/i });
    const stateSelect = profilePage.page.getByRole('combobox', { name: /State/i });
    if (!(await countrySelect.inputValue())) {
      await expect(stateSelect).toBeDisabled();
    }
  });

  test('resume dropzone specifies PDF/DOC/DOCX up to 10 MB', async ({ profilePage }) => {
    await profilePage.open();
    await expect(profilePage.page.getByText(/Supports PDF, DOC, DOCX up to 10 MB/i)).toBeVisible();
    await expect(profilePage.resumeInput).toHaveAttribute('accept', /pdf|doc/i);
  });

  test('navigates across all 7 profile steps without saving changes', async ({ profilePage }) => {
    await profilePage.open();

    await profilePage.goToStep('Education');
    await expect(profilePage.page.getByRole('heading', { name: 'Education Details', level: 2 })).toBeVisible();

    await profilePage.goToStep('Experience');
    await expect(profilePage.page.getByRole('heading', { name: /Do you have any work experience\?/i })).toBeVisible();

    await profilePage.goToStep('Projects');
    await expect(profilePage.page.getByRole('heading', { name: 'Project', level: 2 })).toBeVisible();

    await profilePage.goToStep('Skills & interests');
    await expect(profilePage.page.getByRole('heading', { name: /Skills & interests/i })).toBeVisible();

    await profilePage.goToStep('Job preferences');
    await expect(profilePage.page.getByRole('heading', { name: 'Job Preferences', level: 2 })).toBeVisible();

    await profilePage.goToStep('Additional information');
    await expect(profilePage.page.getByRole('heading', { name: 'Voluntary Information', level: 2 })).toBeVisible();
  });

  test('password tab validates weak and mismatched passwords client-side', async ({ profilePage }) => {
    await profilePage.open();
    await profilePage.openSecurityTab();

    await profilePage.newPasswordInput.fill('123');
    await profilePage.confirmPasswordInput.fill('456');

    await expect(profilePage.page.getByText('3 / 64')).toBeVisible();
    await expect(profilePage.page.getByText(/Password Strength:.*Weak/i)).toBeVisible();
    await expect(profilePage.page.getByText(/Doesn.?t match the new password/i)).toBeVisible();
  });

  test('coming soon waitlist rejects empty and invalid emails', async ({ overviewPage, sidebar }) => {
    await overviewPage.open();
    await sidebar.topBar.getByRole('link', { name: /Colleges/i }).click();
    await expect(overviewPage.page).toHaveURL(/\/coming-soon\/college/);

    const notifyBtn = overviewPage.page.getByRole('button', { name: 'Notify Me' });
    await notifyBtn.click();
    await expect(overviewPage.page.getByText('Enter a valid email address.')).toBeVisible();

    await overviewPage.page.getByRole('textbox', { name: 'Email address' }).fill('not-an-email');
    await notifyBtn.click();
    await expect(overviewPage.page.getByText('Enter a valid email address.')).toBeVisible();
  });
});
