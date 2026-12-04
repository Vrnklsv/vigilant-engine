import { test, expect } from '@playwright/test';

test('navigate to EPAM Client Work and verify the page heading', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  // Dismiss the cookie banner if it is displayed.
  const acceptAll = page.getByRole('button', { name: 'Accept All' });
  if (await acceptAll.isVisible().catch(() => false)) {
    await acceptAll.click();
  }

  // Use the homepage link as the available path to Client Work.
  await page
    .getByRole('link', { name: 'Explore Our Client Work' })
    .first()
    .click();

  await expect(page).toHaveURL(/\/services\/client-work/);
  await expect(
    page.getByRole('heading', { name: 'Client Work', exact: true })
  ).toBeVisible();
});
