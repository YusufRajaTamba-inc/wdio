import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import { checkPopup } from '../commonAction.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import { getAgencyNews, getTokenARE } from '../endpointDefinitions.js';
import agencyNews from '@pom/agency-square/agencyNews/agencyNews.js';
const env = loadEnvFromJson();
let token;

When('I Navigate Agency News page', async function () {
  token = await getTokenARE(env[process.env.SQUAD].user, env[process.env.SQUAD].password);
  //   await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.tabHome());
  await driver.elementClick(homePage.agncyNews());
});
//need enchance next sprint (waiting add test ID on card)

Then('I check updates page', async function () {
  await getAgencyNews(token);
  await driver.elementClick(agencyNews.updatesPage());
});

Then('I check bahan promosi page', async function () {
  await driver.elementClick(agencyNews.bahanPromosiPage());
  await driver.elementClick(agencyNews.videoPage());
  await driver.elementClick(agencyNews.materiPage());
});

Then('I check bahan program loyalti page', async function () {
  await driver.elementClick(agencyNews.programLoyalti());
  await driver.elementClick(agencyNews.videoPage());
  await driver.elementClick(agencyNews.materiPage());
});

Then('I check bahan program Materi training page', async function () {
  await driver.elementClick(agencyNews.materiTraining());
  await driver.elementClick(agencyNews.materiPage());
  await driver.elementClick(agencyNews.videoPage());
});
