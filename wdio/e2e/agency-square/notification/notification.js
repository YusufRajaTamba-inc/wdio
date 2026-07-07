import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import { checkPopup } from '../commonAction.js';
import globalKey from '@pom/agency-square/common.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import { getNotification, getTokenARE } from '../endpointDefinitions.js';
import notification from '@pom/agency-square/notification/notification.js';

const env = loadEnvFromJson();
let token;
let notificationData;
let res;

When('I Navigate notification page', async function () {
  token = await getTokenARE(env[process.env.SQUAD].user, env[process.env.SQUAD].password);
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.notificationIcon());
});

Then('I Check data end point is available', async function () {
  notificationData = await getNotification(token);
  res = notificationData.data.data.notidications[0].code;
});

Then('I Check data is visible', async function () {
  const id = res.data.data[0].code;
  await driver.elementClick(notification.cardNotification(id));
  await driver.elementClick(globalKey.back());
});

Then('I Click agency filter', async function () {
  await driver.elementClick(notification.buttonAgency());
});

Then('I Click Aplikasi filter', async function () {
  await driver.elementClick(notification.buttonAplikasi());
});
