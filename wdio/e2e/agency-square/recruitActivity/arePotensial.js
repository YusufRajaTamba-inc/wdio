import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import common from '../../../pom/agency-square/common.js';
import { checkPopup, isElementExist } from '../commonAction.js';
import AreaPotensial from '@pom/agency-square/rekrutmen/areaPotensial.js';
import { getAreaPotensial } from '../endpointDefinitions.js';
let idCity;

When('I tap areaPotensial menu bar', async function () {
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.buttonRecruitment());
  await driver.elementClick(common.tabBar('Area Potensial'));
});

Then('I Check areaPotensial UI from response API', async function () {
  const sortedData = await getAreaPotensial();
  idCity = sortedData[0].city;
  await isElementExist(AreaPotensial.cityPotensial(idCity));
  console.log(idCity);
});

Then('I Navigate to Detail Area Potensial', async function () {
  await driver.elementClick(AreaPotensial.cityPotensial(idCity));
});
