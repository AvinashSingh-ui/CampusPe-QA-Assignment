import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class JobsPage extends BasePage {
  readonly heading: Locator;
  readonly locationInput: Locator;
  readonly loadMoreBtn: Locator;
  readonly clearFiltersBtn: Locator;
  readonly noResultsMsg: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1, name: /Good (morning|afternoon|evening),/i });
    this.locationInput = page.getByRole('textbox', { name: 'Location' });
    this.loadMoreBtn = page.getByRole('button', { name: 'Load more jobs' });
    this.clearFiltersBtn = page.getByRole('button', { name: /Clear all|Clear filters/i });
    this.noResultsMsg = page.getByText('No jobs match these filters');
  }

  async open() {
    await super.open('/?section=discover');
  }

  async filterByType(type: 'All Types' | 'Full-Time' | 'Part-Time' | 'Internship' | 'Freelance' | 'Gig/Flexible') {
    await this.page.getByRole('button', { name: type, exact: true }).click();
  }

  async switchRegion(region: 'India' | 'Worldwide') {
    await this.page.getByRole('button', { name: region, exact: true }).click();
  }

  async searchLocation(location: string) {
    await this.locationInput.fill(location);
    await this.locationInput.press('Enter');
  }
}
