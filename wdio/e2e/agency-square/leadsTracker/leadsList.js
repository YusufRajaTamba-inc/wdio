import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import common from '../../../pom/agency-square/common.js';
import { checkPopup, isElementExist, toCapitalCase } from '../commonAction.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import leadsTracker from '@pom/agency-square/leadsTracker/leadsTracker.js';
import { getAgentList, getProspectList, getreservedList, getTokenARE } from '../endpointDefinitions.js';
const env = loadEnvFromJson();
let token;

When('I Navigate to Leads Tracker', async function () {
  token = await getTokenARE(env[process.env.SQUAD].user, env[process.env.SQUAD].password);
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.buttonLeadsTracker());
});

Then('I Check leads List', async function () {
  const response = await getreservedList(token);
  const responseAgentList = await getAgentList(token);
  const capitalCaseNameAgent = await toCapitalCase(responseAgentList);
  for (let i = 0; i < 4 && i < response.data.data.content.length; i++) {
    const content = response.data.data.content[i];
    const leadId = content.application_group_id;
    const fullName = content.basic_info.full_name || (content.applications.length > 0 && content.applications[0].name);
    const capitalCaseName = await toCapitalCase(fullName);

    // Check if element exists using fullName
    const isElementExis = await isElementExist(leadsTracker.CheckText(leadId, capitalCaseName));

    if (isElementExis) {
      console.log(`Element found for ${capitalCaseName}`);
    } else {
      console.log(`Element not found for ${capitalCaseName}`);
    }
  }
  await driver.elementClick(leadsTracker.buttonFilter());
  await driver.elementClick(leadsTracker.fieldAgent());
  await driver.elementClick(leadsTracker.selectAgent(capitalCaseNameAgent));
  await driver.elementClick(leadsTracker.buttonLanjut());
  await driver.elementClick(leadsTracker.buttonApply());
});

Then('I Check Prospect List', async function () {
  await driver.elementClick(common.tabBar('Prospek'));
  const response = await getProspectList(token, 'prospek');
  const responseAgentList = await getAgentList(token);
  const capitalCaseNameAgent = await toCapitalCase(responseAgentList);
  for (let i = 0; i < 4 && i < response.data.data.content.length; i++) {
    const content = response.data.data.content[i];
    const leadId = content.application_id;
    const fullName = content.name;
    const capitalCaseName = await toCapitalCase(fullName);

    // Check if element exists using fullName
    const isElementExis = await isElementExist(leadsTracker.CheckText(leadId, capitalCaseName));

    if (isElementExis) {
      console.log(`Element found for ${capitalCaseName}`);
    } else {
      console.log(`Element not found for ${capitalCaseName}`);
    }
  }
  await driver.elementClick(leadsTracker.buttonFilter());
  await driver.elementClick(leadsTracker.fieldAgent());
  await driver.elementClick(leadsTracker.selectAgent(capitalCaseNameAgent));
  await driver.elementClick(leadsTracker.buttonLanjut());
  await driver.elementClick(leadsTracker.buttonApply());
});

Then('I Check Hasil List', async function () {
  await driver.elementClick(common.tabBar('Hasil'));
  const response = await getProspectList(token, 'hasil');
  const responseAgentList = await getAgentList(token);
  const capitalCaseNameAgent = await toCapitalCase(responseAgentList);
  for (let i = 0; i < 4 && i < response.data.data.content.length; i++) {
    const content = response.data.data.content[i];
    const leadId = content.application_id;
    const fullName = content.name;
    const capitalCaseName = await toCapitalCase(fullName);

    // Check if element exists using fullName
    const isElementExis = await isElementExist(leadsTracker.CheckText(leadId, capitalCaseName));

    if (isElementExis) {
      console.log(`Element found for ${capitalCaseName}`);
    } else {
      console.log(`Element not found for ${capitalCaseName}`);
    }
  }
  await driver.elementClick(leadsTracker.buttonFilter());
  await driver.elementClick(leadsTracker.fieldAgent());
  await driver.elementClick(leadsTracker.selectAgent(capitalCaseNameAgent));
  await driver.elementClick(leadsTracker.buttonLanjut());
  await driver.elementClick(leadsTracker.buttonApply());
});
