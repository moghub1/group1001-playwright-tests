import { test, expect } from '@playwright/test';

test.describe('Group 1001 - API', () => {
  test('GET /home returns a successful HTML response with expected content', async ({ request }) => {
    const response = await request.get('/home');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');

    const body = await response.text();
    expect(body).toContain('Group 1001');
    expect(body).toMatch(/grow better/i);
  });

  test('GET /aboutus returns a successful HTML response with about-page content', async ({ request }) => {
    const response = await request.get('/aboutus');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');

    const body = await response.text();
    expect(body).toContain('Group 1001');
    expect(body).toMatch(/about us/i);
  });
});
