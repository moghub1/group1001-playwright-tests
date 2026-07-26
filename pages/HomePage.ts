import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for https://www.group1001.com/home
 *
 * Encapsulates locators and interactions for the homepage so that
 * test files stay readable and resilient to markup changes.
 */
export class HomePage {
  readonly page: Page;

  // Primary navigation
  readonly nav: Locator;
  readonly homeLink: Locator;
  readonly aboutUsLink: Locator;
  readonly partnershipsLink: Locator;
  readonly newsLink: Locator;
  readonly careersLink: Locator;
  readonly companiesLink: Locator;

  // Hero content
  readonly heroHeading: Locator;

  // Call to action
  readonly seeOpenPositionsLink: Locator;

  // Footer
  readonly footer: Locator;
  readonly copyrightText: Locator;

  constructor(page: Page) {
    this.page = page;

    this.nav = page.locator('nav');
    // The site uses a logo anchor for the "home" link (image-only),
    // so select by its href to reliably locate it across browsers.
    // There may be duplicate anchors (e.g., logo + menu copy). Use the
    // first matching anchor inside the nav to satisfy Playwright's strict
    // mode and target the primary home link.
    this.homeLink = this.nav.locator('a[href="/home"]').first();
    this.aboutUsLink = this.nav.getByRole('link', { name: /about us/i });
    this.partnershipsLink = this.nav.getByRole('link', { name: /^partnerships$/i });
    this.companiesLink = this.nav.getByRole('link', { name: /companies/i });
    this.newsLink = this.nav.getByRole('link', { name: /^news$/i });
    this.careersLink = this.nav.getByRole('link', { name: /^careers$/i });

    this.heroHeading = page.getByRole('heading', { name: /grow better/i });

    this.seeOpenPositionsLink = page.getByRole('link', { name: /see open positions/i });

    this.footer = page.locator('footer');
    // The copyright text may not live directly inside a <footer> element
    // in all builds, so locate it globally to avoid missing it.
    this.copyrightText = page.getByText(/all rights reserved/i);
  }

  async goto(): Promise<void> {
    await this.page.goto('/home');
  }

  async isLoaded(): Promise<void> {
    await expect(this.heroHeading).toBeVisible();
  }
}
