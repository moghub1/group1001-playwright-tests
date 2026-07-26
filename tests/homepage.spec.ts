import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

/**
 * Test Suite: Group 1001 - Homepage
 * Target: https://www.group1001.com/home
 *
 * These tests validate core homepage rendering and primary navigation
 * behavior for the public marketing site. No authentication is required.
 */
test.describe('Group 1001 - Homepage', () => {

  test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.isLoaded();
  });

  test('TC-01: Homepage loads with expected hero content and primary navigation @smoke', async ({ page }) => {
    const homePage = new HomePage(page);

    // Verify page-level metadata
    await expect(page).toHaveTitle(/Group 1001/i);
    await expect(page).toHaveURL(/\/home$/);

    // Verify hero section renders the expected headline
    await expect(homePage.heroHeading).toBeVisible();
    await expect(homePage.heroHeading).toHaveText(/grow better/i);

    // Verify primary navigation items are present. The home link is an
    // image-only logo and may be hidden from a11y APIs, so assert its href
    // rather than visibility to avoid flaky assertions.
    await expect(homePage.homeLink).toHaveAttribute('href', '/home');
    for (const link of [
      homePage.aboutUsLink,
      homePage.companiesLink,
      homePage.partnershipsLink,
      homePage.newsLink,
      homePage.careersLink,
    ]) {
      await expect(link).toBeVisible();
    }

    // Verify the careers CTA is present and points to the correct external
    // Workday careers portal (not just visible, but wired to the right URL)
    await expect(homePage.seeOpenPositionsLink).toBeVisible();
    await expect(homePage.seeOpenPositionsLink).toHaveAttribute(
      'href',
      /myworkdayjobs\.com\/Careers/i
    );

    // Verify the footer renders a copyright notice
    await expect(homePage.copyrightText).toBeVisible();
  });

  test('TC-02: "About Us" navigation link routes to the About Us page @regression', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.aboutUsLink.click();

    // URL should update to the About Us route
    await expect(page).toHaveURL(/\/aboutus/i);

    // The destination page should finish loading with a real heading,
    // confirming this is a full navigation and not a broken/dead link
    await expect(page.locator('h1, h2').first()).toBeVisible();

    // Sanity check: the primary navigation persists on the destination page
    await expect(page.locator('nav').getByRole('link', { name: /about us/i })).toBeVisible();
  });

});
