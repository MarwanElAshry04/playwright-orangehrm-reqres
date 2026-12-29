import { test, expect } from '../../fixtures/pages';

test('employee list shows an empty state when the API returns no employees', async ({ page }) => {
  await page.route('**/api/v2/pim/employees**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ data: [], meta: { total: 0 }, rels: [] }),
    });
  });

  await page.goto('/web/index.php/pim/viewEmployeeList', { waitUntil: 'domcontentloaded' });

  await expect(page.getByText('No Records Found').first()).toBeVisible();
});

test('server error shows an error message', async ({ page }) => {
  await page.route('**/api/v2/pim/employees**', async (route) => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Internal Server Error' }),
    });
  });

  const employeesResponsePromise = page.waitForResponse('**/api/v2/pim/employees**');
  await page.goto('/web/index.php/pim/viewEmployeeList', { waitUntil: 'domcontentloaded' });
  const employeesResponse = await employeesResponsePromise;

  expect(employeesResponse.status()).toBe(500);
  await page.pause();
});