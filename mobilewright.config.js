import { defineConfig } from 'mobilewright';
import { appId, appApkPath } from './src/utils/env.js';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  platform: 'android',
  bundleId: appId,
  installApps: appApkPath,
  timeout: 120_000,
  expect: {
    timeout: 10_000,
  },
  retries: 0,
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]],
  outputDir: 'test-results',
});
