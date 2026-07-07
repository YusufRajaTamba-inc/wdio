import { Then } from '@wdio/cucumber-framework';
import loginPage from '../../../pom/agency-agenttools/login/loginPage.js';
import homePage from '../../../pom/agency-agenttools/home/homePage.js';
import prospectPage from '@pom/agency-agenttools/prospect/prospectListPage.js';
import logoutPage from '@pom/agency-agenttools/logout/logoutPage.js';

Then('Agent logout from menu daftar prospect', async function () {
  await loginPage.switchToNativeContext();
  await prospectPage.backButtonProspectPage().click();
  await homePage.accountMenu().click();
  await logoutPage.logoutMenu().click();
  await loginPage.switchToFlutterContext();
  await driver.elementClick(logoutPage.logoutKonfirmasiBtn());
});

Then('Agent logout from menu home page', async function () {
  await loginPage.switchToNativeContext();
  await homePage.accountMenu().click();
  await logoutPage.logoutMenu().click();
  await loginPage.switchToFlutterContext();
  await driver.elementClick(logoutPage.logoutKonfirmasiBtn());
});
