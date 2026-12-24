import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';

type PageObjects = {
    loginPage: LoginPage;
    pimPage: PimPage;
};

export const test = base.extend<PageObjects>({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    },
    pimPage: async ({page}, use) => {
        await use(new PimPage(page));
    },
});

export { expect } from '@playwright/test';