# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: profile-validation.spec.ts >> CampusPe Profile, Resume Rules, Security & Coming Soon Validation >> PRF-05: Password & Security displays live strength and mismatch validation (non-destructive)
- Location: tests\profile-validation.spec.ts:66:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByText(/Password Strength:/i)
Expected substring: "Weak"
Received string:    "Password Strength:"
Timeout: 5000ms

Call log:
  - Expect "toContainText" getByText(/Password Strength:/i) with timeout 5000ms
  - waiting for getByText(/Password Strength:/i)
    14 × locator resolved to <span>Password Strength:</span>
       - unexpected value "Password Strength:"

```

```yaml
- text: "Password Strength:"
```

# Test source

```ts
  1   | import { test, expect, requireAuthSession } from '../fixtures/auth.fixture';
  2   | 
  3   | test.describe('CampusPe Profile, Resume Rules, Security & Coming Soon Validation', () => {
  4   |   test.beforeEach(async () => {
  5   |     requireAuthSession();
  6   |   });
  7   | 
  8   |   test('PRF-01: Profile settings loads Profile and Password & Security tabs', async ({
  9   |     profilePage,
  10  |   }) => {
  11  |     await profilePage.open();
  12  |     await expect(profilePage.profileTab).toBeVisible();
  13  |     await expect(profilePage.passwordSecurityTab).toBeVisible();
  14  |     await expect(profilePage.resumeDropzoneText).toBeVisible();
  15  |     await expect(profilePage.firstNameInput).toBeVisible();
  16  |   });
  17  | 
  18  |   test('PRF-02: Personal Details displays required markers and keeps State disabled until Country selected', async ({
  19  |     profilePage,
  20  |   }) => {
  21  |     await profilePage.open();
  22  |     await expect(profilePage.page.getByText('First Name *')).toBeVisible();
  23  |     await expect(profilePage.page.getByText('Phone Number *')).toBeVisible();
  24  | 
  25  |     const stateSelect = profilePage.page.getByRole('combobox', { name: /State/i });
  26  |     const countrySelect = profilePage.page.getByRole('combobox', { name: /Country/i });
  27  |     const countryVal = await countrySelect.inputValue();
  28  |     if (!countryVal) {
  29  |       await expect(stateSelect).toBeDisabled();
  30  |     }
  31  |   });
  32  | 
  33  |   test('PRF-03: Resume Upload dropzone states supported PDF/DOC/DOCX up to 10 MB constraint', async ({
  34  |     profilePage,
  35  |   }) => {
  36  |     await profilePage.open();
  37  |     await expect(profilePage.page.getByText(/Supports PDF, DOC, DOCX up to 10 MB/i)).toBeVisible();
  38  |     await expect(profilePage.resumeFileInput).toHaveAttribute('accept', /pdf|doc/i);
  39  |   });
  40  | 
  41  |   test('PRF-04: All 7 Profile Setup steps navigate cleanly without data mutation', async ({
  42  |     profilePage,
  43  |   }) => {
  44  |     await profilePage.open();
  45  | 
  46  |     await profilePage.goToStep('Education');
  47  |     await expect(profilePage.page.getByRole('heading', { name: 'Education Details', level: 2 })).toBeVisible();
  48  | 
  49  |     await profilePage.goToStep('Experience');
  50  |     await expect(profilePage.page.getByRole('heading', { name: /Do you have any work experience\?/i })).toBeVisible();
  51  | 
  52  |     await profilePage.goToStep('Projects');
  53  |     await expect(profilePage.page.getByRole('heading', { name: 'Project', level: 2 })).toBeVisible();
  54  | 
  55  |     await profilePage.goToStep('Skills & interests');
  56  |     await expect(profilePage.page.getByRole('heading', { name: /Skills & interests/i })).toBeVisible();
  57  | 
  58  |     await profilePage.goToStep('Job preferences');
  59  |     await expect(profilePage.page.getByRole('heading', { name: 'Job Preferences', level: 2 })).toBeVisible();
  60  | 
  61  |     await profilePage.goToStep('Additional information');
  62  |     await expect(profilePage.page.getByRole('heading', { name: 'Voluntary Information', level: 2 })).toBeVisible();
  63  |     await expect(profilePage.page.getByRole('button', { name: 'Save profile' })).toBeVisible();
  64  |   });
  65  | 
  66  |   test('PRF-05: Password & Security displays live strength and mismatch validation (non-destructive)', async ({
  67  |     profilePage,
  68  |   }) => {
  69  |     await profilePage.open();
  70  |     await profilePage.openPasswordSecurityTab();
  71  | 
  72  |     await profilePage.newPasswordInput.fill('123');
  73  |     await profilePage.confirmPasswordInput.fill('456');
  74  | 
  75  |     await expect(profilePage.page.getByText('3 / 64')).toBeVisible();
> 76  |     await expect(profilePage.passwordStrengthText).toContainText('Weak');
      |                                                    ^ Error: expect(locator).toContainText(expected) failed
  77  |     await expect(profilePage.passwordMismatchText).toBeVisible();
  78  |     // Never click Update Password to preserve real account credentials
  79  |   });
  80  | 
  81  |   test('CSN-01: Coming Soon waitlist page validates empty and malformed emails via SPA navigation', async ({
  82  |     overviewPage,
  83  |     sidebar,
  84  |   }) => {
  85  |     await overviewPage.open();
  86  |     await sidebar.clickTopColleges();
  87  |     await expect(overviewPage.page).toHaveURL(/\/coming-soon\/college/);
  88  | 
  89  |     const emailInput = overviewPage.page.getByRole('textbox', { name: 'Email address' });
  90  |     const notifyBtn = overviewPage.page.getByRole('button', { name: 'Notify Me' });
  91  | 
  92  |     await notifyBtn.click();
  93  |     await expect(overviewPage.page.getByText('Enter a valid email address.')).toBeVisible();
  94  | 
  95  |     await emailInput.fill('not-an-email');
  96  |     await notifyBtn.click();
  97  |     await expect(overviewPage.page.getByText('Enter a valid email address.')).toBeVisible();
  98  |   });
  99  | });
  100 | 
```