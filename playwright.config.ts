import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './e2e',
  use: {
    serviceWorkers: 'block',
    launchOptions: { executablePath: process.env.CHROME_BIN }
  }
})
