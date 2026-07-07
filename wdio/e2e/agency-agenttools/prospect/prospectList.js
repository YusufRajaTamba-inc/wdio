import { Given, Then, When } from '@wdio/cucumber-framework';
import { isElementExist } from '../../../e2e/agency-square/commonAction.js';
import loungePage from '@pom/agency-agenttools/lounge/loungePage';
import prospectPage from '@pom/agency-agenttools/prospect/prospectListPage';
import { formatDate, getFormattedDateDaysAgo, generateLicenseNumber } from '../commonAction.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import {
  generateOTP,
  getTokenAgentMarketing,
  postSubmitBravoLeadStepOneApplication,
  postSubmitLoanInfo,
  postSubmitVehicleAndAddressInfo
} from '../../../e2e/agency-agenttools/endpointDefinitions.js';

const env = loadEnvFromJson();
let transactionId;
const otp = '1111';

When('Agent navigate to list prospect page', async function () {
  await loungePage.switchToNativeContext();
  await loungePage.goDaftarProspekButton().click();
});

When('Agent navigate to filter chips options', async function () {
  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Semua'));
  await loungePage.switchToNativeContext();
  await prospectPage.tampilkanHasilButton().click();
});

When('Agent filter status Pengajuan Agent', async function () {
  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Pengajuan Agent'));
  await driver.elementClick(prospectPage.filterButton('Pengajuan Agent'));
  await loungePage.switchToNativeContext();
  await prospectPage.tampilkanHasilButton().click();
});

When('Agent filter status Pengajuan Konsumen', async function () {
  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Pengajuan Konsumen'));
  await driver.elementClick(prospectPage.filterButton('Pengajuan Konsumen'));
  await loungePage.switchToNativeContext();
  await prospectPage.tampilkanHasilButton().click();
});

When('Agent filter status Survei', async function () {
  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Proses Survei'));
  await driver.elementClick(prospectPage.filterButton('Proses Survei'));
  await loungePage.switchToNativeContext();
  await prospectPage.tampilkanHasilButton().click();
});

When('Agent filter status Persetujuan', async function () {
  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Proses Persetujuan'));
  await driver.elementClick(prospectPage.filterButton('Proses Persetujuan'));
  await loungePage.switchToNativeContext();
  await prospectPage.tampilkanHasilButton().click();
});

When('Agent filter status Pencairan', async function () {
  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Pencairan Berhasil'));
  await driver.elementClick(prospectPage.filterButton('Pencairan Berhasil'));
  await loungePage.switchToNativeContext();
  await prospectPage.tampilkanHasilButton().click();
});

When('Agent filter status Ditolak', async function () {
  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Ditolak/Batal/Kedaluwarsa'));
  await driver.elementClick(prospectPage.filterButton('Ditolak/Batal/Kedaluwarsa'));
  await loungePage.switchToNativeContext();
  await prospectPage.tampilkanHasilButton().click();
});

When('Agent filter status Lainnya', async function () {
  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Lainnya'));
  await driver.elementClick(prospectPage.filterButton('Lainnya'));
  await loungePage.switchToNativeContext();
  await prospectPage.tampilkanHasilButton().click();
});

Then('Agent filter by range date', async function () {
  const endDate = new Date();
  const formattedEndDate = await formatDate(endDate);

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 14);
  const formattedStartDate = await formatDate(startDate);

  const selectedStartDate = await getFormattedDateDaysAgo(6);
  console.log(selectedStartDate);
  const selectedEndDate = await getFormattedDateDaysAgo(2);

  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Reset'));
  await driver.elementClick(prospectPage.filterButton('Reset'));
  await prospectPage.switchToNativeContext();
  const startDateElement = await prospectPage.filterByDate(String(formattedStartDate));
  if (await startDateElement.isDisplayed()) {
    await startDateElement.click();
  } else {
    console.error('End date element not found or not displayed.');
  }
  try {
    await prospectPage.selectDate(String(selectedStartDate)).click();
  } catch (error) {
    await prospectPage.datePickerNextMonthButton().click();
    await prospectPage.selectDate(String(selectedStartDate)).click();
  }
  await prospectPage.confirmDate().click();
  const endDateElement = await prospectPage.filterByDate(String(formattedEndDate));

  if (await endDateElement.isDisplayed()) {
    await endDateElement.click();
  } else {
    console.error('End date element not found or not displayed.');
  }
  await prospectPage.selectDate(String(selectedEndDate)).click();
  await prospectPage.confirmDate().click();
  await prospectPage.tampilkanHasilButton().click();
});

When('Agent filter semua combine with list order by terbaru', async function () {
  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Terbaru'));
  await driver.elementClick(prospectPage.filterButton('Terbaru'));
  await isElementExist(prospectPage.filterButton('Semua'));
  await driver.elementClick(prospectPage.filterButton('Semua'));
  await loungePage.switchToNativeContext();
  await prospectPage.tampilkanHasilButton().click();
});

When('Agent filter semua combine with list order by terlama', async function () {
  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Terlama'));
  await driver.elementClick(prospectPage.filterButton('Terlama'));
  await isElementExist(prospectPage.filterButton('Semua'));
  await driver.elementClick(prospectPage.filterButton('Semua'));
  await loungePage.switchToNativeContext();
  await prospectPage.tampilkanHasilButton().click();
});

When('Agent filter pengajuan agent combine with list order by segera kedaluwarsa', async function () {
  await prospectPage.switchToFlutterContext();
  await driver.elementClick(prospectPage.filterChipsButton());
  await isElementExist(prospectPage.filterButton('Segera kedaluwarsa'));
  await driver.elementClick(prospectPage.filterButton('Segera kedaluwarsa'));
  await isElementExist(prospectPage.filterButton('Pengajuan Agent'));
  await driver.elementClick(prospectPage.filterButton('Pengajuan Agent'));
  await loungePage.switchToNativeContext();
  await prospectPage.tampilkanHasilButton().click();
});

Given('Agent create all step lead submission using API', async function () {
  const phone = env[process.env.SQUAD]?.phone4w;
  if (!phone) throw new Error('Phone number is not defined for the specified SQUAD');
  transactionId = await generateOTP(phone);
  console.log('Transaction ID:', transactionId);
  const accessToken = await getTokenAgentMarketing(transactionId, phone, otp);
  const licenseNumber = await generateLicenseNumber();
  const response = await postSubmitBravoLeadStepOneApplication(accessToken, licenseNumber, 'cf439819-1015-4364-9551-1c0d528eb896');

  // if (!response || !response.data) throw new Error('Invalid response data');
  const groupCode = response.application_group_code;
  const groupId = response.application_group_id;
  const appId = response.applications[0].application_id;

  const responseStep2 = await postSubmitVehicleAndAddressInfo(accessToken, groupCode, groupId, appId);
  console.log(responseStep2);
  const responseStep3 = await postSubmitLoanInfo(accessToken, groupCode, groupId, appId);
  if (!response || !response.application_group_code) throw new Error('Invalid response data');
  console.log(responseStep3);
});

Then('Agent can resend link on prospect page', async function () {
  await prospectPage.firstResendLinkBtn(1).click();
  await prospectPage.resendLinkPageTitle().isDisplayed();
  await prospectPage.customerNameField().isDisplayed();
  await prospectPage.phoneNumberField().isDisplayed();
  await prospectPage.confirmPhoneText().isExisting();
  await prospectPage.changeNumberBtn().click();
  await prospectPage.customerNameField().isDisplayed();
  await prospectPage.phoneNumberField().isDisplayed();
});
