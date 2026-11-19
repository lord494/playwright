import { expect } from '@playwright/test';
import { Constants } from '../../helpers/constants';
import { generateRandomLetters } from '../../helpers/dateUtilis';
import { test } from '../fixtures/fixtures';

test('Korisnik moze da doda i obrise drivera', async ({ addDriverSetup, driverOverview }) => {
    addDriverSetup.page.on('dialog', async (dialog) => {
        await dialog.accept();
    });
    const driverName = generateRandomLetters();
    await addDriverSetup.enterDriverName(driverName);
    await addDriverSetup.enterSecondDriverName(Constants.secondDriverTest);
    await addDriverSetup.selectOwnerFromMenu(addDriverSetup.secondOwnerOption);
    await addDriverSetup.selectBoard(addDriverSetup.b2Board);
    await addDriverSetup.selectDispatcherFromMenu(addDriverSetup.testPassDispatcher);
    await addDriverSetup.searchAndSelectSubstituteDispatcher(Constants.test, addDriverSetup.secondSubstituteDsipatcher);
    await addDriverSetup.selectPayrollFromMenu(addDriverSetup.secondPayroll);
    await addDriverSetup.selectTrailerManagerFromMenu(addDriverSetup.secondTrailerManager);
    await addDriverSetup.searchAndSelectRecruiter(Constants.plawrightRecruiter, addDriverSetup.playwrightRecruiterOption);
    await addDriverSetup.enterDispatcherExt(Constants.secondDiss);
    await addDriverSetup.enterSecondDispatcherExt(Constants.secondDiss);
    await addDriverSetup.enterThirdDispatcherExt(Constants.secondDiss);
    await addDriverSetup.enterFourthDispatcherExt(Constants.secondDiss);
    await addDriverSetup.selectCompanyFromMenu(addDriverSetup.secondCompany);
    await addDriverSetup.enterPhone(Constants.secondPhone);
    await addDriverSetup.enterOwnerPhone(Constants.secondOwnerPhone);
    await addDriverSetup.searchAndSelectTruck(Constants.secondTruckName, addDriverSetup.secondTruckName);
    await addDriverSetup.searchAndSelectTrailer(Constants.secondTrailerName, addDriverSetup.secondTrailerName);
    await addDriverSetup.enterTrailerType(Constants.secondTrailerType);
    await addDriverSetup.enterNote(Constants.noteSecond);
    await addDriverSetup.addButton.click();
    await addDriverSetup.editDriverModal.waitFor({ state: 'detached', timeout: 5000 });
    const response = await driverOverview.searchDriverByName(driverName);
    expect([200, 304]).toContain(response.status());
    await expect(driverOverview.driverNameColumn).toContainText(driverName);
    await expect(driverOverview.driverNameColumn).toContainText(Constants.secondOwner);
    await expect(driverOverview.driverNameColumn).toContainText(Constants.secondDriverTest);
    await expect(driverOverview.recruitmentColumn).toContainText(Constants.plawrightRecruiter);
    await expect(driverOverview.trailerTypeColumn).toContainText(Constants.secondTrailerType);
    await expect(driverOverview.companyColumn).toContainText(Constants.secondSCompany);
    await expect(driverOverview.dispExtColumn).toContainText(Constants.secDis);
    await expect(driverOverview.truckColumn).toContainText(Constants.secondTruckName);
    await expect(driverOverview.trailerColumn).toContainText(Constants.secondTrailerName);
    await expect(driverOverview.phoneColumn).toContainText(Constants.secondPhone);
    await expect(driverOverview.boardColumn).toContainText(Constants.secondBoard);
    await driverOverview.driverRow(driverName).locator('.mdi-delete').click();
    await expect(driverOverview.snackMessage).toContainText(driverName + " " + 'successfully deleted')
});