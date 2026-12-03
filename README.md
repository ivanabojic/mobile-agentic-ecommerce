# Mobile Agentic E-commerce

JavaScript-based Android UI automation for a demo e-commerce app using [Mobilewright](https://github.com/mobile-next/mobilewright) and its Playwright-style test API.

The tests cover app launch and a complete shopping flow: registration, product selection, cart verification, coupon application, and order confirmation.

## Requirements

- Node.js 22 or later
- npm
- Android SDK Platform Tools (`adb`)
- A running Android emulator or connected Android device with USB debugging enabled
- The Android app APK (see below)

Confirm that the device is available to ADB:

```bash
adb devices
```

## Setup

Install the project dependencies:

```bash
npm ci
```

Make the app APK available at `apps/app-debug.apk`. The APK is not intended to be committed to this repository. Alternatively, create a local `.env` file in the project root and set a different APK path:

```dotenv
APP_APK_PATH=path/to/app-debug.apk
```

The app's default application ID is `com.qademo.qashop`. To override it, add this to `.env`:

```dotenv
APP_ID=your.android.application.id
```

Both settings are optional when using the defaults. The local `.env` file is ignored by Git.

## Run tests

Run all tests:

```bash
npm test
```

Run only the end-to-end or smoke tests:

```bash
npm run test:e2e
npm run test:smoke
```

Tests run against the connected Android emulator or device. The device screen is visible while tests execute; a separate browser-style headed option is not needed for this native app run.

## Reports

After a test run, open the HTML report with:

```bash
npx playwright show-report
```

Test output is written to `test-results/`, and the HTML report is written to `playwright-report/`. These generated directories are ignored by Git.

## GitHub Actions

The workflow in `.github/workflows/mobile-tests.yml` runs on pushes, pull requests, and manual dispatch. It sets up Node.js 22 and Java 17, boots an Android API 34 emulator, runs the tests, and uploads test results and the HTML report.

The workflow expects `apps/app-debug.apk` to exist in the checked-out workspace. Since the APK is not committed, make it available to the job from your app build or an artifact before the tests run; otherwise, the workflow's APK check will fail.

## Project structure

```text
src/
  components/   Shared UI components
  data/         Test users, products, and coupons
  fixtures/     Mobilewright test fixtures
  screens/      Screen objects and app interactions
  utils/        Environment and price helpers
tests/
  e2e/          End-to-end purchase scenarios
  smoke/        App launch checks
apps/           Local Android app build
```
