import { test, expect } from '../../fixtures/pages';
import { type Page, type TestInfo } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function findNewAccessibilityViolations(page: Page, testInfo: TestInfo, knownViolationRules: string[]) {
  const accessibilityScan = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();

  await testInfo.attach('accessibility-violations', {
    body: JSON.stringify(accessibilityScan.violations, null, 2),
    contentType: 'application/json',
  });

  const violationSummary = accessibilityScan.violations.map((violation) => ({
    rule: violation.id,
    impact: violation.impact,
    affectedElements: violation.nodes.length,
  }));
  console.table(violationSummary);

  return accessibilityScan.violations
    .map((violation) => violation.id)
    .filter((ruleId) => !knownViolationRules.includes(ruleId));
}

test.describe('logged out pages', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('login page has no new accessibility violations', async ({ page, loginPage }, testInfo) => {
    await loginPage.open();
    await expect(loginPage.loginButton).toBeVisible();

    const knownLoginPageRules = ['color-contrast', 'link-name', 'html-has-lang'];
    const newViolationRules = await findNewAccessibilityViolations(page, testInfo, knownLoginPageRules);
    expect(newViolationRules).toEqual([]);
  });

  test('login can be completed with the keyboard only', async ({ page, loginPage }) => {
    await loginPage.open();
    await expect(loginPage.usernameInput).toBeFocused();
    await page.keyboard.type(process.env.ADMIN_USERNAME!);

    await page.keyboard.press('Tab');
    await expect(loginPage.passwordInput).toBeFocused();
    await page.keyboard.type(process.env.ADMIN_PASSWORD!);

    await page.keyboard.press('Enter');
    await loginPage.expectLoggedIn();
  });
});

test('employee list has no new accessibility violations', async ({ page }, testInfo) => {
  await page.goto('/web/index.php/pim/viewEmployeeList', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('row').nth(1)).toBeVisible();

  const knownEmployeeListRules = ['button-name', 'color-contrast', 'html-has-lang', 'label', 'list'];
  const newViolationRules = await findNewAccessibilityViolations(page, testInfo, knownEmployeeListRules);
  expect(newViolationRules).toEqual([]);
});

test('add employee form has no new accessibility violations', async ({ page, pimPage }, testInfo) => {
  await page.goto('/web/index.php/pim/addEmployee', { waitUntil: 'domcontentloaded' });
  await expect(pimPage.firstNameInput).toBeVisible();

  const knownAddEmployeeRules = ['button-name', 'color-contrast', 'html-has-lang', 'label', 'list'];
  const newViolationRules = await findNewAccessibilityViolations(page, testInfo, knownAddEmployeeRules);
  expect(newViolationRules).toEqual([]);
});