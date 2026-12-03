import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const envFile = resolve(dirname(fileURLToPath(import.meta.url)), '../../.env');
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

export const appId = process.env.APP_ID || 'com.qademo.qashop';
export const appApkPath = process.env.APP_APK_PATH || 'apps/app-debug.apk';
