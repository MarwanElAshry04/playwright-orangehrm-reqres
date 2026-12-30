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

test('search finds a newly added employee', async ({ page, pimPage }) => {
    const uniqueLastName = `Employee${Date.now()}`;

    await pimPage.openAddEmployeeForm();
    await pimPage.addEmployee('Testing', uniqueLastName);
    await expect(page).toHaveURL(/viewPersonalDetails/);

    await pimPage.searchEmployeeByName(uniqueLastName);
    await expect(page.getByText('(1) Record Found')).toBeVisible();
    await expect(page.getByRole('row').filter({ hasText: uniqueLastName })).toHaveCount(1);
});

test('search finds no results for a non-existent employee', async ({ page, pimPage }) => {
    const noSuchEmployee = `NoSuchEmployee${Date.now()}`;

    await pimPage.searchEmployeeByName(noSuchEmployee);
    await expect(page.getByText('No Records Found').first()).toBeVisible();
    await expect(page.getByRole('row').filter({ hasText: noSuchEmployee })).toHaveCount(0);
});

test('edit an employee/s last name and verify the change' , async ({ page, pimPage }) => {
    const uniqueLastName = `Employee${Date.now()}`;
    const updatedLastName = `Updated${Date.now()}`;

    await pimPage.openAddEmployeeForm();
    await pimPage.addEmployee('Testing', uniqueLastName);
    await expect(page).toHaveURL(/viewPersonalDetails/);

    await expect(pimPage.lastNameInput).toHaveValue(uniqueLastName);

    await pimPage.lastNameInput.fill(updatedLastName);    
    await pimPage.personalDetailsSaveButton.click();
    await expect(page.getByText('Successfully Updated')).toBeVisible();

    await page.reload();
    await expect(pimPage.lastNameInput).toHaveValue(updatedLastName);

});

test('delete an employee and verify they are no longer found in search', async ({ page, pimPage }) => {
    const uniqueLastName = `Employee${Date.now()}`;

    await pimPage.openAddEmployeeForm();
    await pimPage.addEmployee('Testing', uniqueLastName);
    await expect(page).toHaveURL(/viewPersonalDetails/);

    await pimPage.deleteEmployeeByName(uniqueLastName);
    await expect(page.getByText('Successfully Deleted')).toBeVisible();

    await pimPage.searchEmployeeByName(uniqueLastName);
    await expect(page.getByText('No Records Found').first()).toBeVisible();

});

