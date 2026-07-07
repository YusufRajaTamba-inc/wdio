import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import { checkPopup, isElementExist } from '../commonAction.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import { getKPIIncentif, getTokenARE } from '../endpointDefinitions.js';
import kpiIncentif from '@pom/agency-square/kpi&Incentif/kpiIncentif.js';
const env = loadEnvFromJson();
let token;

When('I Navigate to KPI & Insetif Menu', async function () {
  token = await getTokenARE(env[process.env.SQUAD].user, env[process.env.SQUAD].password);
  await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.tabHome());
  await driver.elementClick(homePage.menuKPI());
});

Then('I Check Warning Information', async function () {
  await expect(kpiIncentif.checkWarningText());
});

Then('I Check data KPI and Insentif', async function () {
  const res = await getKPIIncentif(token);
  await driver.elementClick(kpiIncentif.programnField());
  await driver.elementClick(kpiIncentif.selectProgram());
  await driver.elementClick(kpiIncentif.typeField());
  await driver.elementClick(kpiIncentif.selectType());
  await driver.elementClick(kpiIncentif.periodField());
  await driver.elementClick(kpiIncentif.selectPeriod());
  await driver.elementClick(kpiIncentif.buttonDownload());

  if (res.data.status === '404') {
    // await isElementExist(kpiIncentif.checkText());
    await isElementExist(kpiIncentif.errorPopUp());
  }
});
