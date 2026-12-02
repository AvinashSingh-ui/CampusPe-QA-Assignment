# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api.spec.ts >> CampusPe API Contract & Negative Tests >> API-03: Overlong query (>200 chars) on /api/jobs/live returns 400 VALIDATION_ERROR
- Location: tests\api.spec.ts:27:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 400
Received: 403
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { ENV, isAuthTestsEnabled } from '../utils/env';
  3  | 
  4  | test.describe('CampusPe API Contract & Negative Tests', () => {
  5  |   test('API-01: Unauthenticated GET /api/auth/me returns 401 Unauthorized', async ({ playwright }) => {
  6  |     const apiContext = await playwright.request.newContext({
  7  |       baseURL: ENV.apiBaseUrl,
  8  |       extraHTTPHeaders: { Accept: 'application/json' },
  9  |     });
  10 | 
  11 |     const response = await apiContext.get('/api/auth/me');
  12 |     expect(response.status()).toBe(401);
  13 |     await apiContext.dispose();
  14 |   });
  15 | 
  16 |   test('API-02: Unauthenticated GET /api/profile returns 401 Unauthorized', async ({ playwright }) => {
  17 |     const apiContext = await playwright.request.newContext({
  18 |       baseURL: ENV.apiBaseUrl,
  19 |       extraHTTPHeaders: { Accept: 'application/json' },
  20 |     });
  21 | 
  22 |     const response = await apiContext.get('/api/profile');
  23 |     expect(response.status()).toBe(401);
  24 |     await apiContext.dispose();
  25 |   });
  26 | 
  27 |   test('API-03: Overlong query (>200 chars) on /api/jobs/live returns 400 VALIDATION_ERROR', async ({
  28 |     request,
  29 |   }) => {
  30 |     test.skip(!isAuthTestsEnabled(), 'Requires authenticated storageState for /api/jobs/live');
  31 | 
  32 |     const longQuery = 'a'.repeat(250);
  33 |     const response = await request.get(`${ENV.apiBaseUrl}/api/jobs/live`, {
  34 |       params: { country: 'india', sort: 'recommended', limit: 20, q: longQuery, offset: 0 },
  35 |     });
  36 | 
> 37 |     expect(response.status()).toBe(400);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  38 |     const body = await response.json();
  39 |     expect(body.error?.code).toBe('VALIDATION_ERROR');
  40 |   });
  41 | 
  42 |   test('API-04: Authenticated GET /api/billing/plans returns expected structure and flags preprod mode', async ({
  43 |     request,
  44 |   }) => {
  45 |     test.skip(!isAuthTestsEnabled(), 'Requires authenticated storageState');
  46 | 
  47 |     const response = await request.get(`${ENV.apiBaseUrl}/api/billing/plans`);
  48 |     expect(response.status()).toBe(200);
  49 |     const body = await response.json();
  50 |     expect(Array.isArray(body.data?.plans)).toBe(true);
  51 |     expect(body.data?.gateway).toBeTruthy();
  52 |   });
  53 | 
  54 |   test('API-05: Authenticated GET /api/automation/boards returns supported job boards list', async ({
  55 |     request,
  56 |   }) => {
  57 |     test.skip(!isAuthTestsEnabled(), 'Requires authenticated storageState');
  58 | 
  59 |     const response = await request.get(`${ENV.apiBaseUrl}/api/automation/boards`);
  60 |     expect(response.status()).toBe(200);
  61 |     const body = await response.json();
  62 |     expect(body.data?.boards).toEqual(
  63 |       expect.arrayContaining(['greenhouse', 'lever', 'smartrecruiters', 'workday'])
  64 |     );
  65 |   });
  66 | });
  67 | 
```