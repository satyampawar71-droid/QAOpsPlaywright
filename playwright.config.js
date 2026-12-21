// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config =({
  testDir: './tests',
  
  timeout:40*1000,
  expect: {
    timeout:5000,},
    reporter: 'html',
    
  use:
  {
  actionTimeout: 10 * 1000,
   navigationTimeout: 30 * 1000,
   browserName: 'chromium',
   headless: false,
   screenshot: 'on',
   trace: 'retain-on-failure'

  }
  
});
//module.exports=config

