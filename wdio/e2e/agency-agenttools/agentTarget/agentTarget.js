import { When, Then } from '@wdio/cucumber-framework';
import { isElementExist } from '../../../e2e/agency-square/commonAction.js';
import loungePage from '../../../pom/agency-agenttools/lounge/loungePage.js';
import agentTarget from '../../../pom/agency-agenttools/agentTarget/agentTatget.js';

When('Agent navigate to target peforma page', async function () {
  await loungePage.switchToNativeContext();
  await loungePage.goTargetPerformaMenu().click();
});

Then('Agent set target', async function () {
  await agentTarget.defaultVehicleTypeButton().isExisting();
  await agentTarget.switchToFlutterContext();
  await isElementExist(agentTarget.notesTargetBanner());
  await agentTarget.switchToNativeContext();
  await agentTarget.ubahTargerButton().click();
  await agentTarget.ubahTargetFormTitle().isExisting();
  await agentTarget.targetAmoutFormTittle().isExisting();
  await agentTarget.maksimalkanButton().click();
  await loungePage.switchToFlutterContext();
  await isElementExist(agentTarget.notesUbahTarget());
  await loungePage.switchToNativeContext();
  await agentTarget.simpanButton().click();
});
