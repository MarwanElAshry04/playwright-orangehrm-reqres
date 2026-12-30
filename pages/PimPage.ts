import { type Page, type Locator, expect } from '@playwright/test';

export class PimPage {

    readonly page: Page;
    readonly pimMenu: Locator;
    readonly addEmployeeButton: Locator;
    readonly saveEmployeeButton: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly requiredFieldErrors: Locator;
    readonly employeeListTab: Locator;
    readonly employeeNameSearchInput: Locator;
    readonly searchButton: Locator;
    readonly personalDetailsSaveButton: Locator;
    readonly confirmDeleteButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pimMenu = page.getByRole('link', { name: 'PIM' });
        this.addEmployeeButton = page.getByRole('button', { name: 'Add'});
        this.saveEmployeeButton = page.getByRole('button', { name: 'Save'});
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.requiredFieldErrors = page.getByText('Required', { exact: true });
        this.employeeListTab = page.getByRole('link', { name: 'Employee List' });
        this.employeeNameSearchInput = page.locator('.oxd-input-group', { hasText: 'Employee Name' }).getByPlaceholder('Type for hints...');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.personalDetailsSaveButton = page.locator('form').filter({ has: this.lastNameInput }).getByRole('button', { name: 'Save' });
        this.confirmDeleteButton = page.getByRole('button', { name: 'Yes, Delete' });
    }

    async openAddEmployeeForm() {
        await this.pimMenu.click();
        await this.addEmployeeButton.click();
    }

    async addEmployee(firstName: string, lastName: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.saveEmployeeButton.click();

    }

    async searchEmployeeByName(employeeName: string) {
        await this.pimMenu.click();
        await this.employeeNameSearchInput.fill(employeeName);
        await this.searchButton.click();
}

    async deleteEmployeeByName(employeeName: string) {
        const employeeRow = this.page.getByRole('row').filter({ hasText: employeeName });
        await employeeRow.getByRole('button').first().click();
        await this.confirmDeleteButton.click();
}

}