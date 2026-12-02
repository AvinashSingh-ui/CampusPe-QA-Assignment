import { expect, test } from '@playwright/test';
import { API_BASE_URL, hasSavedSession } from '../utils/env';

test.describe('API Contract & Validation', () => {
  test('unauthenticated GET /api/auth/me returns 401', async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ baseURL: API_BASE_URL });
    const res = await ctx.get('/api/auth/me');
    expect(res.status()).toBe(401);
    await ctx.dispose();
  });

  test('unauthenticated GET /api/profile returns 401', async ({ playwright }) => {
    const ctx = await playwright.request.newContext({ baseURL: API_BASE_URL });
    const res = await ctx.get('/api/profile');
    expect(res.status()).toBe(401);
    await ctx.dispose();
  });

  test('overlong search query (>200 chars) returns 400 VALIDATION_ERROR', async ({ request }) => {
    test.skip(!hasSavedSession(), 'Requires saved session');

    const res = await request.get(`${API_BASE_URL}/api/jobs/live`, {
      params: { country: 'india', sort: 'recommended', limit: 20, q: 'a'.repeat(250), offset: 0 },
    });

    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error?.code).toBe('VALIDATION_ERROR');
  });

  test('GET /api/billing/plans returns plan list', async ({ request }) => {
    test.skip(!hasSavedSession(), 'Requires saved session');

    const res = await request.get(`${API_BASE_URL}/api/billing/plans`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body.data?.plans)).toBe(true);
  });

  test('GET /api/automation/boards returns supported job boards', async ({ request }) => {
    test.skip(!hasSavedSession(), 'Requires saved session');

    const res = await request.get(`${API_BASE_URL}/api/automation/boards`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data?.boards).toEqual(
      expect.arrayContaining(['greenhouse', 'lever', 'smartrecruiters', 'workday'])
    );
  });
});
