import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const adminAuthFile = 'playwright/.auth/admin.json';

setup('log in as admin', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.loginAs(process.env.ADMIN_USERNAME!, process.env.ADMIN_PASSWORD!);
    await loginPage.expectLoggedIn();
    await page.context().storageState({ path: adminAuthFile });
});