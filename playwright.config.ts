import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'http://127.0.0.1:48771',
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 48771',
    url: 'http://127.0.0.1:48771',
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
