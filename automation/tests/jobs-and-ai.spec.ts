import { expect, skipIfNotLoggedIn, test } from '../fixtures/auth.fixture';

test.describe('Jobs Discovery & AI Search', () => {
  test.beforeEach(skipIfNotLoggedIn);

  test('keeps search disabled for empty and whitespace prompts', async ({ overviewPage }) => {
    await overviewPage.open();
    await expect(overviewPage.searchButton).toBeDisabled();

    await overviewPage.promptInput.fill('   ');
    await expect(overviewPage.searchButton).toBeDisabled();
  });

  test('submitting a valid prompt navigates to matching jobs', async ({ overviewPage, jobsPage }) => {
    await overviewPage.open();

    const jobsResponse = overviewPage.page.waitForResponse(
      (res) => res.url().includes('/api/jobs/live') && res.url().includes('q=')
    );

    await overviewPage.ask('remote python internship');
    expect((await jobsResponse).status()).toBe(200);

    await expect(overviewPage.page).toHaveURL(/section=discover/);
    await expect(jobsPage.heading).toBeVisible();
    await expect(jobsPage.clearFiltersBtn).toBeVisible();
  });

  test('filtering by Internship narrows results and shows Clear all', async ({ jobsPage }) => {
    await jobsPage.open();
    await expect(jobsPage.heading).toBeVisible();

    const filteredRes = jobsPage.page.waitForResponse(
      (res) => res.url().includes('/api/jobs/live') && res.url().includes('type=Internship')
    );

    await jobsPage.filterByType('Internship');
    expect((await filteredRes).status()).toBe(200);
    await expect(jobsPage.clearFiltersBtn).toBeVisible();
  });

  test('switching between India and Worldwide updates job query', async ({ jobsPage }) => {
    await jobsPage.open();

    const worldwideRes = jobsPage.page.waitForResponse(
      (res) => res.url().includes('/api/jobs/live') && res.url().includes('country=all')
    );
    await jobsPage.switchRegion('Worldwide');
    expect((await worldwideRes).status()).toBe(200);

    const indiaRes = jobsPage.page.waitForResponse(
      (res) => res.url().includes('/api/jobs/live') && res.url().includes('country=india')
    );
    await jobsPage.switchRegion('India');
    expect((await indiaRes).status()).toBe(200);
  });

  test('non-existent location shows zero-results empty state', async ({ jobsPage }) => {
    await jobsPage.open();

    const emptyRes = jobsPage.page.waitForResponse(
      (res) => res.url().includes('/api/jobs/live') && res.url().includes('XyzInvalidCity999')
    );
    await jobsPage.searchLocation('XyzInvalidCity999');
    expect((await emptyRes).status()).toBe(200);

    await expect(jobsPage.noResultsMsg).toBeVisible();
    await expect(jobsPage.page.getByRole('button', { name: 'Clear filters' })).toBeVisible();
  });

  test('load more pagination increments offset and details drawer opens/closes', async ({ jobsPage }) => {
    await jobsPage.open();

    const pageTwoRes = jobsPage.page.waitForResponse(
      (res) => res.url().includes('/api/jobs/live') && res.url().includes('offset=20')
    );
    await jobsPage.loadMoreBtn.click();
    expect((await pageTwoRes).status()).toBe(200);

    await jobsPage.page.getByRole('button', { name: 'View Details' }).first().click();
    await expect(jobsPage.page).toHaveURL(/job=/);
    await expect(jobsPage.page.getByRole('heading', { name: 'Qualifications', level: 4 })).toBeVisible();
    await jobsPage.page.getByRole('button', { name: 'Close' }).click();
  });
});
