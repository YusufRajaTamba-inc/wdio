import { When, Then } from '@wdio/cucumber-framework';
import loginPage from '../../../pom/agency-square/login/loginPage.js';
import homePage from '../../../pom/agency-square/home/homePage.js';
import maintainPage from '../../../pom/agency-square/maintain/maintainSchedulePage.js';
import common from '../../../pom/agency-square/common.js';
import { checkPopup, isElementExist } from '../commonAction.js';
import assert from 'assert';
import { loadEnvFromJson } from '../../../support/readJson.js';
import { getAssignmentList, getMaintainable } from '../endpointDefinitions.js';
const bfiTower = 'ChIJFXkD8S_7aS4RhjZD_0X5MAo';
const env = loadEnvFromJson('');

When('I navigate to screen schedule list', async function () {
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.buttonMaintain());
  await driver.elementClick(maintainPage.tabSchedule());
  if (await isElementExist(homePage.bottomsheetReminder())) {
    await common.back();
  }
});

When('I navigate to screen assignment list', async function () {
  await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.buttonMaintain());
  // if (await isElementExist(homePage.buttonClose())) {
  //     await driver.elementClick(homePage.buttonClose());
  // }
});

Then('I can create meeting schedule directly', async function () {
  await driver.elementClick(maintainPage.buttonTambahJadwal());
  await driver.elementClick(maintainPage.buttonAgentList());
  const response = await getMaintainable();
  await driver.elementClick(maintainPage.agentList(response[0].agent_confins.marketing_id));
  await driver.elementClick(maintainPage.buttonLanjut());
  await driver.elementClick(maintainPage.buttonTanggal());
  await driver.elementClick(maintainPage.buttonOke());
  await driver.elementClick(maintainPage.buttonJam());
  await driver.elementClick(maintainPage.buttonOke());
  await driver.elementClick(maintainPage.buttonLokasi());
  await loginPage.switchToNativeContext();
  if (await maintainPage.grantLocationAccess().isDisplayed()) {
    await maintainPage.grantLocationAccess().click();
  }
  await loginPage.switchToFlutterContext();
  await driver.elementSendKeys(maintainPage.fieldSearchLocation(), 'bfi tower');
  await driver.elementClick(maintainPage.listLocation(bfiTower));
  await driver.elementClick(maintainPage.buttonSimpan());
  assert.strictEqual(await driver.getElementText(maintainPage.snackbarSuccess()), 'Berhasil menambah jadwal');
});

Then('I can create call schedule directly', async function () {
  await driver.elementClick(maintainPage.buttonTambahJadwal());
  await driver.elementClick(maintainPage.tabCall());
  await driver.elementClick(maintainPage.buttonAgentList());
  const response = await getMaintainable();
  await driver.elementClick(maintainPage.agentList(response[0].agent_confins.marketing_id));
  await driver.elementClick(maintainPage.buttonLanjut());
  await driver.elementClick(maintainPage.buttonTanggal());
  await driver.elementClick(maintainPage.buttonOke());
  await driver.elementClick(maintainPage.buttonJam());
  await driver.elementClick(maintainPage.buttonOke());
  await driver.elementClick(maintainPage.buttonSimpan());
  assert.strictEqual(await driver.getElementText(maintainPage.snackbarSuccess()), 'Berhasil menambah jadwal');
});

Then('I can create meeting schedule', async function () {
  const assignmentList = await getAssignmentList();
  assert.strictEqual(typeof assignmentList[0], 'object', 'No Assignment Available');
  await driver.elementClick(maintainPage.buttonSetSchedule(assignmentList[0].id));
  await driver.elementClick(maintainPage.buttonTanggal());
  await driver.elementClick(maintainPage.buttonOke());
  await driver.elementClick(maintainPage.buttonJam());
  await driver.elementClick(maintainPage.buttonOke());
  await driver.elementClick(maintainPage.buttonLokasi());
  await loginPage.switchToNativeContext();
  if (await maintainPage.grantLocationAccess().isDisplayed()) {
    await maintainPage.grantLocationAccess().click();
  }
  await loginPage.switchToFlutterContext();
  await driver.elementSendKeys(maintainPage.fieldSearchLocation(), 'bfi tower');
  await driver.elementClick(maintainPage.listLocation(bfiTower));
  await driver.elementClick(maintainPage.buttonSimpan());
  assert.strictEqual(await driver.getElementText(maintainPage.snackbarSuccess()), 'Berhasil menambah jadwal');
});

Then('I can create call schedule', async function () {
  const assignmentList = await getAssignmentList();
  assert.strictEqual(typeof assignmentList[0], 'object', 'No Assignment Available');
  await driver.elementClick(maintainPage.buttonSetSchedule(assignmentList[0].id));
  await driver.elementClick(maintainPage.tabCall());
  await driver.elementClick(maintainPage.buttonTanggal());
  await driver.elementClick(maintainPage.buttonOke());
  await driver.elementClick(maintainPage.buttonJam());
  await driver.elementClick(maintainPage.buttonOke());
  await driver.elementClick(maintainPage.buttonSimpan());
  assert.strictEqual(await driver.getElementText(maintainPage.snackbarSuccess()), 'Berhasil menambah jadwal');
});
