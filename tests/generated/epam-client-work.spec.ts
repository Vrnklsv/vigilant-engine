import { test, expect } from '@playwright/test';

test('navigate through Services to EPAM Client Work and verify the heading', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  // Dismiss the cookie banner if it is displayed.
  const acceptAll = page.getByRole('button', { name: 'Accept All' });
  if (await acceptAll.isVisible().catch(() => false)) {
    await acceptAll.click();
  }

  await page.getByRole('button', { name: 'Services', exact: true }).click();
  await page.getByRole('link', { name: 'Services', exact: true }).click();
  await expect(page).toHaveURL(/\/services$/);

  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
  await expect(page).toHaveURL(/\/services\/client-work/);
  await expect(
    page.getByRole('heading', { name: 'Client Work', exact: true })
  ).toBeVisible();
});
