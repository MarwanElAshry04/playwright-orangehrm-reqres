import {test, expect} from '../../fixtures/pages';

test.beforeEach(async ({ page }) => {
    await page.goto('/web/index.php/dashboard/index', {waitUntil: 'domcontentloaded'});
});

test('add employee requires a name, then saves successefully', async ({ page, pimPage }) => {
    const uniqueLastName = `Employee${Date.now()}`;
    
    await pimPage.openAddEmployeeForm();
    await expect(page).toHaveURL(/addEmployee/);

    await pimPage.saveEmployeeButton.click();
    await expect(pimPage.requiredFieldErrors).toHaveCount(2);

    await pimPage.addEmployee('Testing', 'uniqueLastName');
    await expect(page).toHaveURL(/viewPersonalDetails/);

    await expect(pimPage.firstNameInput).toHaveValue('Testing');
    await expect(pimPage.lastNameInput).toHaveValue(uniqueLastName);
});