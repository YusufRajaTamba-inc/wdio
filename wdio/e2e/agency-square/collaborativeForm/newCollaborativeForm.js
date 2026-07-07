import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import { checkPopup, isElementExist, toCapitalCase } from '../commonAction.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import leadsTracker from '@pom/agency-square/leadsTracker/leadsTracker.js';
import { getreservedDetail, getreservedList, getTokenARE } from '../endpointDefinitions.js';
import { collaborativeFormStepOne, collaborativeFormStepThree } from '@pom/agency-square/collaborativeform/oldCollaborativeForm.js';
import * as find from 'appium-flutter-finder';
import newCollaborativeForm from '@pom/agency-square/collaborativeform/newCollaborativeForm.js';
const env = loadEnvFromJson();
let token, content;

When('I Navigate leads List', async function () {
  token = await getTokenARE(env[process.env.SQUAD].user, env[process.env.SQUAD].password);
  await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.buttonLeadsTracker());

  const response = await getreservedList(token);
  content = response.data.data.content[response.data.data.content.length - 1];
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

Then('I Check and input data Costumer', async function () {
  const leadId = content.application_group_id;
  const agentId = content.bravo_agent_id;
  const respons = await getreservedDetail(token, agentId, leadId);
  await expect(collaborativeFormStepOne.checkDataStepOne(respons.data.data.basic_info.full_name));
  await expect(collaborativeFormStepOne.checkDataStepOne(respons.data.data.basic_info.phone_number));
  await expect(collaborativeFormStepOne.checkDataStepOne(respons.data.data.applications[0].vehicle_info.vehicle_license_number));
  await driver.execute('flutter:scroll', find.byType('CustomScrollView'), { dx: 0, dy: -800, durationMilliseconds: 200, frequency: 60 });
  await driver.elementClick(collaborativeFormStepOne.buttonLanjut());
});
Then('I Input informasi kendaraan new form', async function () {
  await driver.elementClick(newCollaborativeForm.selectVehicle());

  if (await isElementExist(newCollaborativeForm.fieldSearchVehicle())) {
    await driver.switchContext('NATIVE_APP');
    await newCollaborativeForm.fieldSearch().click();
    await driver.switchContext('FLUTTER');
    await driver.execute('flutter:enterText', 'Toyota');
    await driver.elementClick(newCollaborativeForm.selectMerkKendaraan());
    await driver.elementClick(newCollaborativeForm.selectYear());
    await driver.elementClick(newCollaborativeForm.buttonLanjut());
    await driver.elementClick(newCollaborativeForm.fieldBPKBOwnership());
    await driver.elementClick(newCollaborativeForm.selectOwnerShip());
    await driver.elementClick(newCollaborativeForm.selectbpkbAvailability());
    await driver.elementClick(newCollaborativeForm.selectTaxStatus());
  } else {
    await driver.elementClick(newCollaborativeForm.clickUbah());
    await driver.switchContext('NATIVE_APP');
    await newCollaborativeForm.fieldSearch().click();
    await driver.switchContext('FLUTTER');
    await driver.execute('flutter:enterText', 'Toyota');
    await driver.elementClick(newCollaborativeForm.selectMerkKendaraan());
    await driver.elementClick(newCollaborativeForm.selectYear());
    await driver.elementClick(newCollaborativeForm.buttonLanjut());
    await driver.elementClick(newCollaborativeForm.buttonTitleField());
  }

  await driver.elementClick(newCollaborativeForm.fieldcustomerAge());
  await driver.elementClick(newCollaborativeForm.selectcustomerAge());
  await driver.elementClick(newCollaborativeForm.buttonLanjut());
  await driver.elementClick(newCollaborativeForm.buttonLanjut());
  await driver.execute('flutter:scroll', find.byType('SingleChildScrollView'), {
    dx: 0,
    dy: -1800,
    durationMilliseconds: 15000,
    frequency: 60
  });
  await driver.elementClick(newCollaborativeForm.buttonKirim());
  await driver.elementClick(newCollaborativeForm.buttonBagikan());
  await driver.elementClick(newCollaborativeForm.buttonLihatDaftarProspek());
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
