import { When, Then } from '@wdio/cucumber-framework';
import agentNewsPage from '../../../pom/agency-agenttools/agentNews/agentNewsPage.js';
import { isElementExist } from '../../../e2e/agency-square/commonAction.js';
import loungePage from '../../../pom/agency-agenttools/lounge/loungePage.js';

When('Agent navigate to agent news page', async function () {
  await driver.elementClick(loungePage.lihatSemuaButton());
});

Then('Check updates page', async function () {
  await agentNewsPage.switchToNativeContext();
  await agentNewsPage.updatesButton().isExisting();
  await agentNewsPage.updatesImage1().isExisting();
  await agentNewsPage.updatesImage2().isExisting();
  await agentNewsPage.updatesImage3().isExisting();
});

Then('Check modul belajar page', async function () {
  await agentNewsPage.switchToFlutterContext();
  await driver.elementClick(agentNewsPage.programLoyaltiChips());
  await agentNewsPage.swipeRightToClickChip();
  await isElementExist(agentNewsPage.materiModulBelajar());
  await agentNewsPage.switchToNativeContext();
  await isElementExist(agentNewsPage.modulBelajarContent());
});

Then('Check bahan promosi page', async function () {
  await agentNewsPage.switchToFlutterContext();
  await driver.elementClick(agentNewsPage.bahanPromosiChips());
  await isElementExist(agentNewsPage.bahanPromosiContentVideo());
  await isElementExist(agentNewsPage.bahanPromosiContentMateri());
  await agentNewsPage.switchToNativeContext();
  await agentNewsPage.bahanPromosiContent1().isExisting();
  await agentNewsPage.downloadButton().click();
  await agentNewsPage.downloadNotification().isExisting();
  await agentNewsPage.bahanPromosiContent1().click();
  await agentNewsPage.imageView().isExisting();
  await agentNewsPage.closeImage().click();
});

Then('Check loyalty program page', async function () {
  await agentNewsPage.switchToFlutterContext();
  await driver.elementClick(agentNewsPage.loyaltyProgram());
  await isElementExist(agentNewsPage.loyaltyProgramContentTittle());
  await agentNewsPage.switchToNativeContext();
  await agentNewsPage.loyaltyProgramContent1().isExisting();
  await agentNewsPage.loyaltyProgramDownloadButton(0).click();
  await agentNewsPage.downloadNotification().isExisting();
  await agentNewsPage.loyaltyProgramContent2().isExisting();
  await agentNewsPage.loyaltyProgramShareButton(1).click();
});
