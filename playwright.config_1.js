// @ts-check
import { defineConfig, devices, expect } from '@playwright/test';
import { permission } from 'node:process';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  projects:[
    {
    name:'safari_execution',
    use: {
    browserName: 'webkit',
    headless: true,
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    screenshot:'off', 
    trace:'on',
    // ...devices['iPhone 11']
    }
  },

  {
    name:'chrome_execution',
    use: {
    browserName: 'chromium',
    headless: false,
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    screenshot:'off',
    trace:'off',
    // igonoreHttpsErrors:true,
    // permissions:['geolocation']
    // viewport:{width:720,height:720}
    }
  }

  ]
  ,
  /* Maximum time one test can run for */
  timeout: 30*1000,
  expect: {
    timeout : 5000
  },
  reporter:'html'
});
module.exports=config

