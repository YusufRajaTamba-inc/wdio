import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import { checkPopup, isElementExist, toCapitalCase } from '../commonAction.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import leadsTracker from '@pom/agency-square/leadsTracker/leadsTracker.js';
import { getreservedDetail, getreservedList, getTokenARE } from '../endpointDefinitions.js';
import { collaborativeFormStepOne, collaborativeFormStepThree } from '@pom/agency-square/collaborativeform/oldCollaborativeForm.js';
import * as find from 'appium-flutter-finder';
const env = loadEnvFromJson();
let token, content;

When('I Navigate Check leads List', async function () {
  token = await getTokenARE(env[process.env.SQUAD].user, env[process.env.SQUAD].password);
  await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.buttonLeadsTracker());

  const response = await getreservedList(token);
  content = response.data.data.content[0];
  const leadId = content.application_group_id;
  const fullName = content.basic_info.full_name || (content.applications.length > 0 && content.applications[0].name);
  const capitalCaseName = await toCapitalCase(fullName);

  // Check if element exists using fullName
  const isElementExis = await isElementExist(leadsTracker.CheckText(leadId, capitalCaseName));

  if (isElementExis) {
    await driver.elementClick(leadsTracker.CheckText(leadId, capitalCaseName));
  } else {
    console.log(`Element not found for ${capitalCaseName}`);
  }
});

Then('I Check data Costumer', async function () {
  const leadId = content.application_group_id;
  const agentId = content.bravo_agent_id;
  const respons = await getreservedDetail(token, agentId, leadId);
  await expect(collaborativeFormStepOne.checkDataStepOne(respons.data.data.basic_info.full_name));
  await expect(collaborativeFormStepOne.checkDataStepOne(respons.data.data.basic_info.phone_number));
  await expect(collaborativeFormStepOne.checkDataStepOne(respons.data.data.applications[0].vehicle_info.vehicle_license_number));
  await driver.execute('flutter:scroll', find.byType('ListView'), { dx: 0, dy: -800, durationMilliseconds: 200, frequency: 60 });
  await driver.elementClick(collaborativeFormStepOne.buttonLanjut());
});
Then('I Input informasi kendaraan', async function () {
  await driver.elementClick(collaborativeFormStepOne.brandField());
  await driver.elementClick(collaborativeFormStepOne.selectMerk('DAIHATSU'));
  await driver.elementClick(collaborativeFormStepOne.modelField());
  await driver.elementClick(collaborativeFormStepOne.selectModel('AYLA (2013 - 2023)'));
  await driver.elementClick(collaborativeFormStepOne.variantField());
  await driver.elementClick(collaborativeFormStepOne.selectType('DAIHATSU AYLA D 1.0 AT'));
  await driver.elementClick(collaborativeFormStepOne.yearField());
  await driver.elementClick(collaborativeFormStepOne.selectYear('2020'));
  await driver.elementClick(collaborativeFormStepOne.buttonLanjut());
  await driver.execute('flutter:scroll', find.byType('ListView'), { dx: 0, dy: -800, durationMilliseconds: 200, frequency: 60 });
  await driver.elementClick(collaborativeFormStepOne.taxStatus());
  await driver.elementClick(collaborativeFormStepOne.checkDataStepOne('Pajak Hidup'));
  await driver.elementClick(collaborativeFormStepOne.kendaraanAtasNama());
  await driver.elementClick(collaborativeFormStepOne.keberadaanBPKB());
  await driver.elementClick(collaborativeFormStepOne.usiaKonsumen());
  await driver.elementClick(collaborativeFormStepOne.buttonLanjut());
});
Then('I input Pembiayaan', async function () {
  await driver.elementClick(collaborativeFormStepThree.loanField());
  await driver.elementClick(collaborativeFormStepThree.packageField());
  await driver.elementClick(collaborativeFormStepOne.checkDataStepOne('Paket BonBastis'));
  await driver.elementClick(collaborativeFormStepOne.checkDataStepOne('Pilih'));
  await driver.elementClick(collaborativeFormStepThree.tenorField());
  await driver.elementClick(collaborativeFormStepOne.checkDataStepOne('12'));
  await driver.elementClick(collaborativeFormStepThree.buttonLanjut());
});
Then('I sumbit leads', async function () {
  await driver.execute('flutter:scroll', find.byType('ListView'), { dx: 0, dy: -800, durationMilliseconds: 200, frequency: 60 });
  await driver.elementClick(collaborativeFormStepOne.checkDataStepOne('Simpan'));
  await driver.elementClick(collaborativeFormStepOne.checkDataStepOne('Selesai & Bagikan'));
});
