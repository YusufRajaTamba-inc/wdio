import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import { checkPopup } from '../commonAction.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import { getTokenARE, agentPerformanceList, agentPerformanceDetail } from '../endpointDefinitions.js';
import agentPerformance from '@pom/agency-square/agentPerformance/agentPerformance.js';
import agentPerformanceFilter from '@pom/agency-square/agentPerformance/agentPerformanceFilter.js';

const env = loadEnvFromJson();
let token, agentList, agentDetail;

When('I Navigate my Agent', async function () {
  token = await getTokenARE(env[process.env.SQUAD].user, env[process.env.SQUAD].password);
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.myAgent());
});

Then('I check data list agent', async function () {
  agentList = await agentPerformanceList(token);
  await expect(agentPerformance.checkDataAgent(agentList.data.data[0].agent_marketing_id, agentList.data.data[0].agent_name));
});
Then('I Check Filter data agent List', async function () {
  await driver.elementClick(agentPerformanceFilter.filterButton());
  await driver.elementClick(agentPerformanceFilter.shortButtonAZ());
  await driver.elementClick(agentPerformanceFilter.shortButtonNTF());
  await driver.elementClick(agentPerformanceFilter.levelingZero());
  await driver.elementClick(agentPerformanceFilter.levelingPlatinum());
  await driver.elementClick(agentPerformanceFilter.buttonTerapkan());
  await driver.elementClick(agentPerformanceFilter.filterButton());
  await driver.elementClick(agentPerformanceFilter.buttonReset());
  await driver.elementClick(agentPerformanceFilter.levelingGold());
  await driver.elementClick(agentPerformanceFilter.buttonTerapkan());
});

Then('I Check Detail Agent', async function () {
  await driver.elementClick(agentPerformance.agentCard(agentList.data.data[0].agent_marketing_id));
  agentDetail = await agentPerformanceDetail(token, agentList.data.data[0].agent_marketing_id);
  await expect(agentPerformance.checkdata(agentList.data.data[0].agent_marketing_id));
  await expect(agentPerformance.checkdata(agentList.data.data[0].phone_number));
  await expect(agentPerformance.checkdata(agentList.data.data[0].expiration_date));
});

Then('I Check Performa Agent', async function () {
  const target = agentDetail.data[0].target;
  const achieved = agentDetail.data[0].achieved;
  const ntfDifference = target.ntf - achieved.ntf;
  const contractDifference = target.contract_count - achieved.contract_count;
  const prospectDifference = target.prospect_count - achieved.prospect_count;
  if (ntfDifference < 0) {
    await expect(agentPerformance.checkPerformaData(ntfDifference));
  }
  if (contractDifference < 0) {
    await expect(agentPerformance.checkPerformaData(contractDifference));
  }
  if (prospectDifference < 0) {
    await expect(agentPerformance.checkPerformaData(prospectDifference));
  }
});
Then('I check Leads Page', async function () {
  await driver.elementClick(agentPerformance.LeadsMenu());
});
