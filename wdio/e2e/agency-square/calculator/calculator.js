import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import calculatorPage from '../../../pom/agency-square/calculator/calculatorPage.js';
import { checkPopup } from '../commonAction.js';
import * as find from 'appium-flutter-finder';
import assert from 'assert';
// import { loadEnvFromJson } from '../../../support/readJson.js';
import { getAddress } from '../endpointDefinitions.js';
// const env = loadEnvFromJson();

When('I filled with valid vehicle in the form', async function () {
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.buttonCalculator());
  await driver.elementClick(calculatorPage.fieldDomisili());
  const response = await getAddress('silalas');
  await driver.elementSendKeys(calculatorPage.fieldSearchDomisili(), 'silalas');
  await driver.elementClick(calculatorPage.listDomisili(response.data.content[0].sub_district_code));
  await driver.elementClick(calculatorPage.fieldMerek());
  await driver.elementClick(calculatorPage.listVehicle('DAIHATSU'));
  await driver.elementClick(calculatorPage.fieldModel());
  await driver.elementClick(calculatorPage.listVehicle('AYLA (2013 - 2023)'));
  await driver.elementClick(calculatorPage.fieldTipe());
  await driver.elementClick(calculatorPage.listVehicle('DAIHATSU AYLA D 1.0 AT'));
  await driver.elementClick(calculatorPage.fieldTahun());
  await driver.execute('flutter:scroll', find.byType('CupertinoPicker'), { dx: 0, dy: -400, durationMilliseconds: 200, frequency: 30 });
  await driver.elementClick(calculatorPage.buttonPilih());
  await driver.elementClick(calculatorPage.buttonNamaSendiri());
  await driver.elementClick(calculatorPage.buttonUsiaUnder50());
  await driver.execute('flutter:scroll', find.byType('_StatelessSectionHeader'), {
    dx: 0,
    dy: -400,
    durationMilliseconds: 200,
    frequency: 30
  });
  await driver.elementClick(calculatorPage.buttonLanjut());
});

Then('I can see the result details', async function () {
  assert.strictEqual(await driver.getElementText(calculatorPage.titleHasil()), 'Hasil Hitung');
});
