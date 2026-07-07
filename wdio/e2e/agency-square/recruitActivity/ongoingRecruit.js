import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import ongoingRekrutmen from '../../../pom/agency-square/rekrutmen/ongoingRekrutmen.js';
import common from '../../../pom/agency-square/common.js';
import { checkPopup, isElementExist } from '../commonAction.js';
import * as find from 'appium-flutter-finder';
// import { loadEnvFromJson } from '../../../support/readJson.js';
import { getOngoingRecruit } from '../endpointDefinitions.js';
// const env = loadEnvFromJson();
let agents;

When('I tap ongoing menu bar', async function () {
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.buttonRecruitment());
  await driver.elementClick(common.tabBar('Ongoing'));
});

Then('I check search agent on list', async function () {
  const response = await getOngoingRecruit();
  agents = response.data.data.content;
  const agentName = response.data.data.content[1].agent_name;
  await driver.switchContext('NATIVE_APP');
  await ongoingRekrutmen.buttonFieldSearch().click();
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:enterText', agentName);
  await driver.elementClear(find.byType('TextField'));
});

Then('I check list of agent from response API', async function () {
  // await driver.elementClick(ongoingRekrutmen.buttonBagikan())
  // await driver.switchContext('FLUTTER');
  await agents.forEach(async (agent) => {
    const agentId = agent.agent_recruit_id;
    await isElementExist(ongoingRekrutmen.buttonAgentList(agentId));
  });
});
