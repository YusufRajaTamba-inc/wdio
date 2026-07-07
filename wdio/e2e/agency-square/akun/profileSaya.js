import { When, Then } from '@wdio/cucumber-framework';
import * as find from 'appium-flutter-finder';
import homePage from '../../../pom/agency-square/home/homePage.js';
import common from '../../../pom/agency-square/common.js';
import { checkPopup, isElementExist } from '../commonAction.js';
import { getTokenARE, profile } from '../endpointDefinitions.js';
import { loadEnvFromJson } from '@support/readJson.js';
import akunPage from '@pom/agency-square/akun/akunPage.js';
const env = loadEnvFromJson();
let token;

When('I tap menu akun', async function () {
  token = await getTokenARE(env[process.env.SQUAD].user, env[process.env.SQUAD].password);
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.akunMenu());
});

Then('I Check Profile data UI from response API', async function () {
  const responseData = await profile(token);
  await isElementExist(akunPage.akunName(responseData.data.data.agent.agent_name));
  await expect(akunPage.checkDataProfile(responseData.data.data.agent_confins.marketing_id));
  await expect(akunPage.checkDataProfile(responseData.data.data.agent_confins.corporate_email));
  await driver.execute('flutter:scroll', find.byType('SingleChildScrollView'), {
    dx: 0,
    dy: -400,
    durationMilliseconds: 200,
    frequency: 60
  });
  await expect(akunPage.checkDataProfile(responseData.data.data.agent_confins.address));
  await driver.elementClick(common.back());
});

Then('I Check Pusat Bantuan Data', async function () {
  await driver.elementClick(akunPage.pusatBantuan());
});
Then('I Check perubahan Istilah', async function () {
  await driver.elementClick(akunPage.checkDataProfile('Perubahan Istilah'));
  await driver.elementClick(common.back());
});
Then('I Check Kamus', async function () {
  await driver.elementClick(akunPage.checkDataProfile('Kamus'));
  await driver.elementClick(common.back());
});
Then('I Check Panduan', async function () {
  await driver.elementClick(akunPage.checkDataProfile('Panduan'));
  await driver.elementClick(akunPage.checkDataProfile('Kalkulator'));
  await driver.elementClick(akunPage.checkDataProfile('My Agent'));
  await driver.elementClick(akunPage.myAgent());
  await driver.elementClick(common.back());
  await driver.elementClick(common.back());
  await driver.elementClick(common.back());
});
