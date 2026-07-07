import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import directReportSchedule from '../../../pom/agency-square/maintain/maintainReportPage.js';
import maintainPage from '../../../pom/agency-square/maintain/maintainSchedulePage.js';
import * as find from 'appium-flutter-finder';
import common from '../../../pom/agency-square/common.js';
import { isElementExist } from '../commonAction.js';
// import { loadEnvFromJson } from '../../../support/readJson.js';
import { getMaintainable } from '../endpointDefinitions.js';
// const env = loadEnvFromJson();

When('I navigate to direct report schedule form', async function () {
  // await driver.activateApp(env[process.env.SQUAD].appId);
  if (await isElementExist(homePage.buttonClose())) {
    await driver.elementClick(homePage.buttonClose());
  }
  await driver.elementClick(homePage.tabHome());
  await driver.elementClick(directReportSchedule.reportMenu());
});

When('I set status to {string} and type to {string}', async function (status, type) {
  await driver.elementClick(directReportSchedule.addAgent());
  const response = await getMaintainable();
  await driver.elementClick(maintainPage.agentList(response[0].agent_confins.marketing_id));
  await driver.elementClick(common.buttonLanjut());
  await driver.execute('flutter:scroll', find.byType('ListView'), { dx: 0, dy: -400, durationMilliseconds: 200, frequency: 30 });
  await driver.elementClick(directReportSchedule.buttonStatusVisit(status));
  if (status === 'Ya') {
    await driver.elementClick(directReportSchedule.buttonVisitType(type));
    await driver.elementClick(directReportSchedule.buttonActivityField());
    await driver.elementClick(directReportSchedule.buttonActivityList('Training'));
    await driver.elementClick(directReportSchedule.buttonTakePhoto());
    await driver.switchContext('NATIVE_APP');
    await directReportSchedule.buttonCamera().click();
    await directReportSchedule.buttonCameraDone().click();
    await directReportSchedule.buttonLanjut().click();
    await driver.switchContext('FLUTTER');
    await driver.execute('flutter:scroll', find.byType('ListView'), { dx: 0, dy: -800, durationMilliseconds: 200, frequency: 60 });
  }
  await driver.elementClick(common.buttonNotesField());
  await driver.execute('flutter:enterText', 'Automation');
  await driver.elementClick(common.buttonLanjut());
});

Then('I complete create direct schedule', async function () {
  await driver.execute('flutter:scroll', find.byType('SingleChildScrollView'), {
    dx: 0,
    dy: -400,
    durationMilliseconds: 200,
    frequency: 60
  });
  await driver.elementClick(directReportSchedule.buttonBuatLaporan());
  await driver.switchContext('NATIVE_APP');
  if (await common.allowAccesLocation().isDisplayed()) {
    await common.allowAccesLocation().click();
  }
  await driver.switchContext('FLUTTER');
});
