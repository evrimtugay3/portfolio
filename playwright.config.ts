import { availableParallelism } from 'node:os'
import { defineConfig, devices } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4327'

export default defineConfig({
  testDir: './tests/e2e',
  // The desktop and mobile site crawls share one preview server with the other journeys.
  workers: Math.min(4, Math.ceil(availableParallelism() / 2)),
  forbidOnly: !!process.env['CI'],
  reporter: 'list',
  use: {
    baseURL,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4327',
    url: baseURL + '/en/',
    reuseExistingServer: false,
    timeout: 30_000,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
})
