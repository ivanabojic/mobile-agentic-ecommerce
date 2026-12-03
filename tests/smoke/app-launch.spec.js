import { test, expect } from '@mobilewright/test';

test('app launches and shows the welcome screen', async ({ screen }) => {
  await expect(screen.getByText('Welcome')).toBeVisible();
});
