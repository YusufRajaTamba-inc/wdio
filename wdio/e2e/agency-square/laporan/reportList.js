import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import { checkPopup } from '../commonAction.js';
import globalKey from '@pom/agency-square/common.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import { getReportlistDetail, getReportlist, getTokenARE } from '../endpointDefinitions.js';
import reportList from '@pom/agency-square/laporan/reportList.js';

const env = loadEnvFromJson();
let token, id, reportListData;

When('I Navigate laporan page', async function () {
  token = await getTokenARE(env[process.env.SQUAD].user, env[process.env.SQUAD].password);
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.laporan());
});

Then('I click button maintain', async function () {
  reportListData = await getReportlist(token);
  await driver.elementClick(reportList.buttonReportList());
});

Then('I Check data is visible', async function () {
  id = reportListData.data.data[0].id;
  await expect(reportList.reportCard(id));
});

Then('I Click report card', async function () {
  const reportDetail = await getReportlistDetail(token, id);
  const employeeName = reportDetail.data.agent_confins.emp_name;
  await expect(reportList.checkText(employeeName));
  await driver.elementClick(reportList.reportCard(id));
  await driver.elementClick(globalKey.buttonClose());
});
