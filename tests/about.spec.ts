import { test, expect } from '@playwright/test';
import { AboutPage } from '../pages/AboutPage';

test.describe('Group 1001 - About Us', () => {

  test.beforeEach(async ({ page }) => {
    const about = new AboutPage(page);
    await about.goto();
    await about.isLoaded();
  });

  test('Page loads with correct title and URL', async ({ page }) => {
    await expect(page).toHaveTitle(/Group 1001/i);
    await expect(page).toHaveURL(/\/aboutus/i);
  });

  test('Main heading is visible and non-empty', async ({ page }) => {
    const about = new AboutPage(page);
    await expect(about.aboutHeading).toBeVisible();
    await expect(about.aboutHeading).not.toHaveText('');
  });

  test('Primary navigation persists on About page', async ({ page }) => {
    const about = new AboutPage(page);
    await expect(about.aboutUsLink).toBeVisible();
    // The home link is an image-only anchor on some pages; assert its href
    // rather than visibility to avoid flakiness.
    await expect(page.locator('nav').locator('a[href="/home"]').first()).toHaveAttribute('href', '/home');
  });

});
