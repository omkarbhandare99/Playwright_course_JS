// @ts-check
import { defineConfig, devices, expect } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  // retries:1,
  // workers:3,
  use: {
    browserName: 'chromium',
    headless: false,
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    // screenshot:'on', //on, off, only-on-failure
    // trace:'on',
    // video:'retain-on-failure'
  },
  /* Maximum time one test can run for */
  timeout: 30*1000,
  expect: {
    timeout : 5000
  },
  reporter:'html'
});
module.exports=config

