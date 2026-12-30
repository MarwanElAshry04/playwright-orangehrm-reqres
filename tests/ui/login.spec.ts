import {test, expect} from '../../fixtures/pages';

test.use({ storageState: 'playwright/.auth/admin.json' });

test('admin should login successefully', async ({ loginPage}) => {
    await loginPage.open();
    await loginPage.loginAs(process.env.ADMIN_USERNAME!, process.env.ADMIN_PASSWORD!);
    await loginPage.expectLoggedIn();
    await expect(loginPage.page).toHaveURL(/dashboard/);
});

const invalidLoginCases = [
  { caseName: 'wrong password', username: 'Admin', password: 'wrong', expectedMessage: 'Invalid credentials' },
  { caseName: 'unknown user', username: 'unknown', password: 'admin123', expectedMessage: 'Invalid credentials' },
  { caseName: 'Empty username', username: '', password: 'admin123', expectedMessage: 'Required' },
  { caseName: 'Empty password', username: 'Admin', password: '', expectedMessage: 'Required' }
];

for (const loginCase of invalidLoginCases) {
  test(`login fails with ${loginCase.caseName}`, async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.loginAs(loginCase.username, loginCase.password);
    await expect(page.getByText(loginCase.expectedMessage)).toBeVisible();
    await expect(page).toHaveURL(/auth\/login/);

  });
}

test('login fails with empty credentials', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.loginAs('', '');
    await expect(page.getByText('Required')).toHaveCount(2);
    await expect(page).toHaveURL(/auth\/login/);
});

test('protected page redirects to login when not logged in', async ({ page, loginPage }) => {
    await page.goto('/web/index.php/viewEmployeeList', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/auth\/login/);
    await expect(loginPage.loginButton).toBeVisible();

});

test('logout redirects to login page', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.loginAs(process.env.ADMIN_USERNAME!, process.env.ADMIN_PASSWORD!);
    await loginPage.expectLoggedIn();
    await loginPage.logout();
    await expect(page).toHaveURL(/auth\/login/);

    await page.goto('/web/index.php/dashboard/index', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/auth\/login/);

});