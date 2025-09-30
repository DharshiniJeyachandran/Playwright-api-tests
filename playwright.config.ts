import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',
  use: {
    baseURL: 'https://reqres.in/api',
    // ✅ add your key (free tier works)
    extraHTTPHeaders: {
      // Option A:
      'x-api-key': process.env.REQRES_API_KEY || 'reqres-free-v1',
      // Option B (either/or): Authorization header also works
      // 'Authorization': `Bearer ${process.env.REQRES_API_KEY || 'reqres-free-v1'}`
      'Content-Type': 'application/json',
    },
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
  ],
});
