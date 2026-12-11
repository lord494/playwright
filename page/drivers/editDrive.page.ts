import { Locator, Page } from "@playwright/test";
import { BasePage } from "../../helpers/base";
import { Constants } from "../../helpers/constants";

export class EditDriver extends BasePage {
    readonly page: Page;
    readonly driverName: Locator;
    readonly secondDrverName: Locator;
    readonly owner: Locator;
    readonly board: Locator;
    readonly dispatcher: Locator;
    readonly substituteDispatcher: Locator;
    readonly payroll: Locator;
    readonly trailerManager: Locator;
    readonly recruiter: Locator;
    readonly dissField: Locator;
    readonly diss2Field: Locator;
    readonly diss3Field: Locator;
    readonly diss4Field: Locator;
    readonly company: Locator;
    readonly phone: Locator;
    readonly ownerPhone: Locator;
    readonly truck: Locator;
    readonly trailer: Locator;
    readonly trailerType: Locator;
    readonly noteBox: Locator;
    readonly fcTogglebuttonOff: Locator;
    readonly fcTogglebuttonOn: Locator;
    readonly isPriorityToggleButton: Locator;
    readonly isNewToggleButton: Locator;
    readonly isCompanyToggleButton: Locator;
    readonly isTimeToggleButton: Locator;
    readonly isActiveCheckbox: Locator;
    readonly noCutCheckbox: Locator;
    readonly hassAnAppAccount: Locator;
    readonly showTrailerHistoryToggleButton: Locator;
    readonly saveButton: Locator;
    readonly ownerOption: Locator;
    readonly secondOwnerOption: Locator;
    readonly b1Board: Locator;
    readonly b2Board: Locator;
    readonly adminDispatcher: Locator;
    readonly testPassDispatcher: Locator;
    readonly adminSubstituteDispatcher: Locator;
    readonly secondSubstituteDsipatcher: Locator;
    readonly adminPayroll: Locator;
    readonly secondPayroll: Locator;
    readonly adminTrailerManager: Locator;
    readonly secondTrailerManager: Locator;
    readonly playwrightRecruiterOption: Locator;
    readonly adminCompany: Locator;
    readonly secondCompany: Locator;
    readonly truckName: Locator;
    readonly secondTruckName: Locator;
    readonly trailerName: Locator;
    readonly secondTrailerName: Locator;
    readonly errorMessage: Locator;
    readonly invalidMessage: Locator;
    readonly trailerHistoryList: Locator;
    readonly pencilIconOnTrailerHistory: Locator;
    readonly confirmIconOnTrailerHistory: Locator;
    readonly noteTexbox: Locator;
    readonly firstHistoryTrailer: Locator;
    readonly firtsDeleteIconOnHistoryTrailer: Locator;
    readonly snackContent: Locator;
    readonly cancelButton: Locator;
    readonly editDriverTitle: Locator;
    readonly editDriverModal: Locator;
    readonly dispeckoDispatcherOption: Locator;
    readonly addButton: Locator;
    readonly noTrailerHistory: Locator;
    readonly trailerHistoryDeleteIcons: Locator;

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.driverName = page.locator('#name');
        this.secondDrverName = page.locator('#second_driver');
        this.owner = page.getByRole('textbox', { name: 'Owner', exact: true });
        this.board = page.getByRole('textbox', { name: 'Board' });
        this.dispatcher = page.getByRole('textbox', { name: 'Dispatcher', exact: true });
        this.substituteDispatcher = page.getByRole('textbox', { name: 'Substitute Dispatcher' });
        this.payroll = page.getByRole('textbox', { name: 'Payroll' });
        this.trailerManager = page.getByRole('textbox', { name: 'Trailer manager' });
        this.recruiter = page.getByRole('textbox', { name: 'Driver recruiter', exact: true });
        this.dissField = page.locator('#dispatcher_ext');
        this.diss2Field = page.locator('#dispatcher_ext_second');
        this.diss3Field = page.locator('#dispatcher_ext_third');
        this.diss4Field = page.locator('#dispatcher_ext_fourth');
        this.company = page.locator('#company');
        this.phone = page.locator('#phone');
        this.ownerPhone = page.locator('#owner_phone');
        this.truck = page.locator('#truck');
        this.trailer = page.locator('#trailer');
        this.trailerType = page.locator('#type_trailer');
        this.noteBox = page.locator('#note');
        this.fcTogglebuttonOff = page.getByText('FC OFF', { exact: true }).locator('..');
        this.fcTogglebuttonOn = page.getByText('FC ON', { exact: true }).locator('..');
        this.isPriorityToggleButton = page.getByText('Is priority', { exact: true });
        this.isNewToggleButton = page.getByText('Is new', { exact: true });
        this.isCompanyToggleButton = page.getByText('Is company', { exact: true });
        this.isTimeToggleButton = page.getByText('Is time', { exact: true });
        this.isActiveCheckbox = page.getByText('Is active', { exact: true });
        this.noCutCheckbox = page.getByText('NO CUT', { exact: true });
        this.hassAnAppAccount = page.getByText('Has an app account?', { exact: true });
        this.showTrailerHistoryToggleButton = page.getByText('Show trailer history', { exact: true });
        this.saveButton = page.locator('.v-btn__content', { hasText: 'Save' });
        this.ownerOption = page.getByRole('option', { name: 'ALZ Express Ohio LLC Third' });
        this.secondOwnerOption = page.getByRole('option', { name: 'Ace Trans Inc.' });
        this.b1Board = page.getByRole('option', { name: 'B1' });
        this.b2Board = page.getByRole('option', { name: 'B2' });
        this.adminDispatcher = page.getByRole('option', { name: 'Ray' });
        this.testPassDispatcher = page.getByRole('option', { name: 'Pex' });
        this.adminSubstituteDispatcher = page.getByRole('option', { name: 'QA Test' });
        this.dispeckoDispatcherOption = page.getByRole('option', { name: 'Dispecko' });
        this.secondSubstituteDsipatcher = page.getByRole('option', { name: 'Simonovic' });
        this.adminPayroll = page.getByRole('option', { name: 'Pejrol' });
        this.secondPayroll = page.getByRole('option', { name: 'PayrollTest' });
        this.adminTrailerManager = page.getByRole('option', { name: 'trailer manager' });
        this.secondTrailerManager = page.getByRole('option', { name: 'smeker2trailer' });
        this.playwrightRecruiterOption = page.getByRole('option', { name: Constants.plawrightRecruiter, exact: true });
        this.adminCompany = page.getByRole('option', { name: 'TC7' });
        this.secondCompany = page.getByRole('option', { name: 'FY' });
        this.truckName = page.getByRole('option', { name: '11996' });
        this.secondTruckName = page.getByRole('option', { name: '4721' });
        this.trailerName = page.getByRole('option', { name: '118185' });
        this.secondTrailerName = page.getByRole('option', { name: '243648' });
        this.errorMessage = page.locator('.v-text-field__details .v-messages.error--text');
        this.invalidMessage = page.locator('.v-messages__message');
        this.trailerHistoryList = page.locator('.v-list.trailer-history');
        this.pencilIconOnTrailerHistory = page.locator('.v-icon--link.mdi.mdi-pencil');
        this.confirmIconOnTrailerHistory = page.locator('.mdi-checkbox-marked-circle');
        this.noteTexbox = page.locator('.history-wraper .v-text-field__slot');
        this.firstHistoryTrailer = page.locator(".bottom-history").first();
        this.firtsDeleteIconOnHistoryTrailer = page.locator('.history-actions .v-icon--link.mdi.mdi-delete');
        this.snackContent = page.locator('.v-snack__content');
        this.cancelButton = page.getByRole('button', { name: 'Cancel' });
        this.editDriverTitle = page.locator('.v-card__title');
        this.editDriverModal = page.locator('.v-dialog.v-dialog--active');
        this.addButton = this.editDriverModal.getByRole('button', { name: 'Add', exact: true });
        this.noTrailerHistory = page.locator('.no-history');
        this.trailerHistoryDeleteIcons = page.locator('.history-actions .v-icon--link.mdi.mdi-delete');
    }

    async selectFromMenu(menu: Locator, optionFromMenu: Locator) {
        await menu.waitFor({ state: 'visible', timeout: 3000 });
        await menu.click();
        await this.page.waitForLoadState('networkidle');
        await optionFromMenu.click();
    }

    async fillInputField(locator: Locator, text: string): Promise<void> {
        await locator.click();
        await locator.clear();
        await locator.type(text, { delay: 30 });
    }

    async enterComment(locator: Locator, text: string, textbox: Locator, confirmIcon: Locator): Promise<void> {
        await locator.click();
        await this.page.keyboard.press('Control+A');
        await this.page.keyboard.press('Backspace');
        await textbox.type(text, { delay: 30 });
        await confirmIcon.click();
    }

    async enterCommentWithCTRLandE(locator: Locator, text: string, textbox: Locator): Promise<void> {
        await locator.click();
        await this.page.keyboard.press('Control+A');
        await this.page.keyboard.press('Backspace');
        await textbox.type(text, { delay: 30 });
        await this.page.keyboard.press('Control+Enter');
    }

    async fillAndSelectOption(locator: Locator, text: string, locator2: Locator): Promise<void> {
        await locator.click();
        await locator.clear();
        await locator.type(text, { delay: 30 });
        await locator2.waitFor({ state: 'visible', timeout: 3000 });
        await locator2.click();
    }

    async isCheckedFC(): Promise<void> {
        const isChecked = await this.fcTogglebuttonOff.isChecked();
        if (!isChecked) {
            await this.fcTogglebuttonOff.click();
        }
    }

    async unCheckFC(): Promise<void> {
        if (await this.fcTogglebuttonOff.isVisible()) {
            await this.fcTogglebuttonOff.click();
        }
    }

    // Board change reloads the Dispatcher list (GET /api/users/get-users-by-board/{id}),
    // so the dispatcher can only be picked once that response is back.
    async selectBoard(boardOption: Locator): Promise<void> {
        await Promise.all([
            this.page.waitForResponse(res =>
                res.url().includes('/api/users/get-users-by-board/') &&
                (res.status() === 200 || res.status() === 304)
            ),
            this.selectFromMenu(this.board, boardOption),
        ]);
    }

    // Fills only the required fields (Name, Board, Dispatcher, Phone, Truck) + second driver
    // in an already opened Add Driver modal. Returns the _id of the created driver.
    async createDriver(name: string): Promise<string> {
        await this.fillInputField(this.driverName, name);
        await this.fillInputField(this.secondDrverName, Constants.secondDriver);
        await this.selectBoard(this.b1Board);
        await this.selectFromMenu(this.dispatcher, this.adminDispatcher);
        await this.fillInputField(this.phone, Constants.adminPhone);
        await this.fillAndSelectOption(this.truck, Constants.truckName, this.truckName);
        const [response] = await Promise.all([
            this.page.waitForResponse(res =>
                new URL(res.url()).pathname === '/api/drivers' && res.request().method() === 'POST'
            ),
            this.addButton.click(),
        ]);
        if (!response.ok()) {
            throw new Error(`Creating driver "${name}" failed: ${response.status()} ${await response.text()}`);
        }
        await this.editDriverModal.waitFor({ state: 'detached', timeout: 10000 });
        return (await response.json())._id;
    }

    // === Named field actions for the Add/Edit Driver modal ===

    async enterDriverName(name: string): Promise<void> {
        await this.fillInputField(this.driverName, name);
    }

    async enterSecondDriverName(name: string): Promise<void> {
        await this.fillInputField(this.secondDrverName, name);
    }

    async selectOwnerFromMenu(ownerOption: Locator): Promise<void> {
        await this.selectFromMenu(this.owner, ownerOption);
    }

    async selectDispatcherFromMenu(dispatcherOption: Locator): Promise<void> {
        await this.selectFromMenu(this.dispatcher, dispatcherOption);
    }

    async searchAndSelectSubstituteDispatcher(searchText: string, dispatcherOption: Locator): Promise<void> {
        await this.fillAndSelectOption(this.substituteDispatcher, searchText, dispatcherOption);
    }

    async selectPayrollFromMenu(payrollOption: Locator): Promise<void> {
        await this.selectFromMenu(this.payroll, payrollOption);
    }

    async selectTrailerManagerFromMenu(trailerManagerOption: Locator): Promise<void> {
        await this.selectFromMenu(this.trailerManager, trailerManagerOption);
    }

    // Recruiter is an autocomplete that renders its options lazily (only the first ~20),
    // so type to filter first instead of relying on the option already being in the list.
    async searchAndSelectRecruiter(searchText: string, recruiterOption: Locator): Promise<void> {
        await this.fillAndSelectOption(this.recruiter, searchText, recruiterOption);
    }

    async enterDispatcherExt(ext: string): Promise<void> {
        await this.fillInputField(this.dissField, ext);
    }

    async enterSecondDispatcherExt(ext: string): Promise<void> {
        await this.fillInputField(this.diss2Field, ext);
    }

    async enterThirdDispatcherExt(ext: string): Promise<void> {
        await this.fillInputField(this.diss3Field, ext);
    }

    async enterFourthDispatcherExt(ext: string): Promise<void> {
        await this.fillInputField(this.diss4Field, ext);
    }

    async selectCompanyFromMenu(companyOption: Locator): Promise<void> {
        await this.selectFromMenu(this.company, companyOption);
    }

    async enterPhone(phone: string): Promise<void> {
        await this.fillInputField(this.phone, phone);
    }

    async enterOwnerPhone(phone: string): Promise<void> {
        await this.fillInputField(this.ownerPhone, phone);
    }

    async searchAndSelectTruck(truckNumber: string, truckOption: Locator): Promise<void> {
        await this.fillAndSelectOption(this.truck, truckNumber, truckOption);
    }

    async searchAndSelectTrailer(trailerNumber: string, trailerOption: Locator): Promise<void> {
        await this.fillAndSelectOption(this.trailer, trailerNumber, trailerOption);
    }

    async enterTrailerType(trailerType: string): Promise<void> {
        await this.fillInputField(this.trailerType, trailerType);
    }

    async enterNote(note: string): Promise<void> {
        await this.fillInputField(this.noteBox, note);
    }

    async openTrailerHistory(): Promise<void> {
        await this.check(this.showTrailerHistoryToggleButton);
        await this.noTrailerHistory.or(this.trailerHistoryList).first().waitFor({ state: 'visible', timeout: 10000 });
    }

    // Every delete fires a native confirm — the caller must register a dialog handler.
    async deleteAllTrailerHistory(): Promise<void> {
        let count = await this.trailerHistoryDeleteIcons.count();
        while (count > 0) {
            await this.trailerHistoryDeleteIcons.first().click();
            await this.trailerHistoryDeleteIcons.nth(count - 1).waitFor({ state: 'detached', timeout: 10000 });
            count = await this.trailerHistoryDeleteIcons.count();
        }
    }
}
