import { expect, skipIfNotLoggedIn, test } from '../fixtures/auth.fixture';

test.describe('Smoke Checks', () => {
  test.beforeEach(skipIfNotLoggedIn);

  test('loads overview dashboard without console errors', async ({ overviewPage, consoleErrors }) => {
    await overviewPage.open();
    await expect(overviewPage.heading).toBeVisible();
    await expect(overviewPage.page.getByText('YOUR ACTIVITY')).toBeVisible();
    expect(consoleErrors).toEqual([]);
  });

  test('sidebar switches across all dashboard sections', async ({
    overviewPage,
    sidebar,
    jobsPage,
    applicationsPage,
    inboxPage,
    profilePage,
    helpPage,
  }) => {
    await overviewPage.open();

    await sidebar.openSection('Jobs');
    await expect(jobsPage.heading).toBeVisible();
    await expect(overviewPage.page).toHaveURL(/section=discover/);

    await sidebar.openSection('Applications');
    await expect(applicationsPage.heading).toBeVisible();
    await expect(overviewPage.page).toHaveURL(/section=applications/);

    await sidebar.openSection('Tracker inbox');
    await expect(inboxPage.heading).toBeVisible();
    await expect(overviewPage.page).toHaveURL(/section=inbox/);

    await sidebar.openProfile();
    await expect(profilePage.resumeHeading).toBeVisible();
    await expect(overviewPage.page).toHaveURL(/section=application-profile/);

    await sidebar.openSection('Help');
    await expect(helpPage.searchBox).toBeVisible();
    await expect(overviewPage.page).toHaveURL(/section=help/);
  });

  test('top bar renders Colleges, Employers, and Jobs links', async ({ overviewPage, sidebar }) => {
    await overviewPage.open();
    await expect(sidebar.topBar.getByRole('link', { name: /Colleges/i })).toBeVisible();
    await expect(sidebar.topBar.getByRole('link', { name: /Employers/i })).toBeVisible();
    await expect(sidebar.topBar.getByRole('link', { name: /Jobs/i })).toBeVisible();
  });

  test('applications page shows board filter and status tabs', async ({ applicationsPage }) => {
    await applicationsPage.open();
    await expect(applicationsPage.heading).toBeVisible();
    await expect(applicationsPage.boardSelect).toBeVisible();
    await expect(applicationsPage.tab('All')).toBeVisible();
    await expect(applicationsPage.tab('Needs input')).toBeVisible();
    await expect(applicationsPage.tab('Applied')).toBeVisible();
    await expect(applicationsPage.tab('Failed')).toBeVisible();
  });

  test('tracker inbox shows application email, filters, and search', async ({ inboxPage }) => {
    await inboxPage.open();
    await expect(inboxPage.heading).toBeVisible();
    await expect(inboxPage.copyEmailBtn).toBeVisible();
    await expect(inboxPage.searchInput).toBeVisible();
    await expect(inboxPage.refreshBtn).toBeVisible();
    await expect(inboxPage.filterPill('All mail')).toBeVisible();
    await expect(inboxPage.filterPill('Interviews')).toBeVisible();
  });

  test('help search filters FAQs and ticket form opens/closes cleanly', async ({ helpPage }) => {
    await helpPage.open();
    await helpPage.searchBox.fill('resume');
    await expect(helpPage.page.getByText(/How can I update my profile and ATS resume\?/i)).toBeVisible();

    await helpPage.raiseTicketBtn.click();
    await expect(helpPage.page.getByRole('button', { name: 'Submit Ticket' })).toBeVisible();
    await helpPage.page.getByRole('button', { name: 'Back' }).click();
    await expect(helpPage.raiseTicketBtn).toBeVisible();
  });
});
