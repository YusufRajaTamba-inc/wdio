import { Given, When, Then } from '@wdio/cucumber-framework';
import loginPage from '../../../pom/agency-square/login/loginPage.js';
import homePage from '../../../pom/agency-square/home/homePage.js';
import common from '../../../pom/agency-square/common.js';
import { isElementExist } from '../../../e2e/agency-square/commonAction.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
const env = loadEnvFromJson();

Given('I open the app', async function () {
  if (await isElementExist(loginPage.buttonWarningUpdate())) {
    await driver.elementClick(loginPage.buttonWarningUpdate());
  }
  await driver.execute('flutter:waitFor', loginPage.buttonLogin());
  await driver.elementClick(loginPage.buttonLogin());
});

When('I input the username and password', async function () {
  await loginPage.switchToNativeContext();
  await loginPage.fieldUsername().setValue(env[process.env.SQUAD].user);
  await loginPage.fieldPassword().setValue(env[process.env.SQUAD].password);
  await loginPage.buttonLoginKeycloak().click();
  await loginPage.switchToFlutterContext();
});

When('I input the username and password PBF', async function () {
  await loginPage.switchToNativeContext();
  await loginPage.fieldUsername().setValue(env[process.env.SQUAD].userPBF);
  await loginPage.fieldPassword().setValue(env[process.env.SQUAD].password);
  await loginPage.buttonLoginKeycloak().click();
  await loginPage.switchToFlutterContext();
});

Then('I should see the app', async function () {
  if (await isElementExist(homePage.buttonAlert())) {
    await driver.elementClick(homePage.buttonAlert());
    await driver.elementClick(homePage.buttonBack());
  }
  if (await isElementExist(common.buttonClose())) {
    await driver.elementClick(common.buttonClose());
  }
  if (await isElementExist(homePage.buttonCoachmark())) {
    await driver.elementClick(homePage.buttonCoachmark());
  }
  await driver.execute('flutter:waitFor', homePage.buttonMaintain());
});
