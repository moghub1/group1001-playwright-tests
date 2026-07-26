import { Page, Locator, expect } from '@playwright/test';

export class AboutPage {
  readonly page: Page;
  readonly nav: Locator;
  readonly aboutHeading: Locator;
  readonly aboutUsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nav = page.locator('nav');
    this.aboutHeading = page.locator('h1, h2').first();
    this.aboutUsLink = this.nav.getByRole('link', { name: /about us/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/aboutus');
  }

  async isLoaded(): Promise<void> {
    await expect(this.aboutHeading).toBeVisible();
  }
}
