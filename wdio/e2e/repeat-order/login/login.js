import { Given, When, Then } from '@wdio/cucumber-framework';
import loginPage from '../../../pom/repeat-order/login/loginPage.js';
import { isElementExist } from '../../../e2e/repeat-order/commonAction.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
const env = loadEnvFromJson();

Given('I open the RO app', async function () {
  await loginPage.switchToNativeContext();
  if (await loginPage.allowAccess().isDisplayed()) {
    await loginPage.allowAccess().click();
  }
  await loginPage.switchToFlutterContext();
  if (await isElementExist(loginPage.allowLocation())) {
    await driver.elementClick(loginPage.allowLocation());
  }
  await loginPage.switchToNativeContext();
  if (await loginPage.allowLocation2().isDisplayed()) {
    await loginPage.allowLocation2().click();
  }
  await loginPage.buttonLoginKeycloak().isDisplayed();
});

When('I input the username and password CRE', async function () {
  await loginPage.fieldUsername().click();
  await loginPage.fieldUsername().setValue(env.repeatOrder.user);
  await loginPage.fieldPassword().click();
  await loginPage.fieldPassword().setValue(env.repeatOrder.password);
  await loginPage.buttonLoginKeycloak().click();
});

Then('I should see the RO app', async function () {
  await loginPage.switchToFlutterContext();
  await driver.execute('flutter:waitFor', loginPage.menuPanduan(), 5000);
});
