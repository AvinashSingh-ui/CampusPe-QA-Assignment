import { test as base, expect } from '@playwright/test';
import { ApplicationsPage } from '../pages/ApplicationsPage';
import { HelpPage } from '../pages/HelpPage';
import { JobsPage } from '../pages/JobsPage';
import { OverviewPage } from '../pages/OverviewPage';
import { ProfilePage } from '../pages/ProfilePage';
import { SidebarNav } from '../pages/SidebarNav';
import { TrackerInboxPage } from '../pages/TrackerInboxPage';
import { hasSavedSession } from '../utils/env';

type AppFixtures = {
  sidebar: SidebarNav;
  overviewPage: OverviewPage;
  jobsPage: JobsPage;
  applicationsPage: ApplicationsPage;
  inboxPage: TrackerInboxPage;
  profilePage: ProfilePage;
  helpPage: HelpPage;
  consoleErrors: string[];
};

export const test = base.extend<AppFixtures>({
  consoleErrors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));
    await use(errors);
  },
  sidebar: async ({ page }, use) => use(new SidebarNav(page)),
  overviewPage: async ({ page }, use) => use(new OverviewPage(page)),
  jobsPage: async ({ page }, use) => use(new JobsPage(page)),
  applicationsPage: async ({ page }, use) => use(new ApplicationsPage(page)),
  inboxPage: async ({ page }, use) => use(new TrackerInboxPage(page)),
  profilePage: async ({ page }, use) => use(new ProfilePage(page)),
  helpPage: async ({ page }, use) => use(new HelpPage(page)),
});

export function skipIfNotLoggedIn(): void {
  test.skip(
    !hasSavedSession(),
    'Run "npm run auth:save" once to capture your logged-in session before running UI tests.'
  );
}

export { expect };
