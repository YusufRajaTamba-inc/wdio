import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import common from '../../../pom/agency-square/common.js';
import { checkPopup, isElementExist } from '../commonAction.js';
// import { loadEnvFromJson } from '../../../support/readJson.js';
import historiRekrutmen from '../../../pom/agency-square/rekrutmen/historiRekrutmen.js';
import { getHistoriRekrutmen } from '../endpointDefinitions.js';
// const env = loadEnvFromJson();
let agents;

When('I tap histori menu bar', async function () {
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.buttonRecruitment());
  await driver.elementClick(common.tabBar('Histori'));
});

Then('I will filter on 3 month before', async function () {
  await driver.elementClick(historiRekrutmen.buttonFilter());
  await driver.elementClick(historiRekrutmen.buttonStatus('Terdaftar'));
  await driver.elementClick(historiRekrutmen.buttonStatus('Expired'));
  await driver.elementClick(historiRekrutmen.buttonStatus('Gagal'));
  await driver.elementClick(historiRekrutmen.monthFIeld());
  await driver.elementClick(historiRekrutmen.buttonPilih());
  await driver.elementClick(historiRekrutmen.buttonTerapkan());
});

Then('I check hisrtori list of agent from response API', async function () {
  const response = await getHistoriRekrutmen();
  agents = response.data.data.content;
  const data = response.data.data.content[0];
  await agents.forEach(async (agent) => {
    const agentId = agent.agent_recruit_id;
    const agentName = agent.agent_name;
    await isElementExist(historiRekrutmen.checkId(agentId));
    await isElementExist(historiRekrutmen.checkName(agentId, agentName));
  });
  await driver.elementClick(historiRekrutmen.checkName(data.agent_recruit_id, data.agent_name));
  await isElementExist(historiRekrutmen.checkData(data.agent_name));
  await isElementExist(historiRekrutmen.checkData(data.occupation));
});
