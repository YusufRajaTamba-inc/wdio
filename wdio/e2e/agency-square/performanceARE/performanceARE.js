import * as find from 'appium-flutter-finder';
import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import { calculatePercentageDifference, checkPopup, isElementExist } from '../commonAction.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import { getAREPerformance, getTokenARE } from '../endpointDefinitions.js';
import performanceARE from '@pom/agency-square/performanceARE/performanceARE.js';

const env = loadEnvFromJson();
let token;

When('I Navigate to Performa Menu', async function () {
  token = await getTokenARE(env[process.env.SQUAD].user, env[process.env.SQUAD].password);
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.performa());
});

Then('I Navigate to page Bulan Ini', async function () {
  await expect(performanceARE.tabBar('Bulan Ini'));
});

Then('I Check data Performa', async function () {
  const res = await getAREPerformance(token);
  const data = res.data.data[0];

  //bagian performance
  const performance = {
    month: data.month,
    year: data.year,
    are_marketing_id: data.are_marketing_id,
    are_name: data.are_name,
    product_id: data.product_id,
    ntf_total: data.ntf_total || 0, // Ubah null menjadi 0 jika null
    contract_total: data.contract_total || 0,
    prospect_total: data.prospect_total || 0,
    active_agent: data.active_agent || 0,
    new_agent: data.new_agent || 0,
    prospect_agent: data.prospect_agent || 0,
    productive_agent: data.productive_agent || 0,
    maintain_agent: data.maintain_agent || 0,
    success_rate: data.success_rate || 0,
    percentage_prospect_agent: data.percentage_prospect_agent || 0,
    funding_rate: data.funding_rate || 0,
    ticket_size: data.ticket_size || 0,
    dtm_upd: data.dtm_upd || 0
  };

  //bagian target
  const target = {
    total_contract_value: data.target.total_contract_value || 0,
    total_prospect: data.target.total_prospect || 0,
    total_registered_agent: data.target.total_registered_agent || 0,
    total_contract: data.target.total_contract || 0,
    funding_rate: data.target.funding_rate || 0,
    ntf_target: data.target.ntf_target || 0,
    bap: data.target.bap || 0,
    success_rate: data.target.success_rate || 0,
    prospect_agent: data.target.prospect_agent || 0,
    active_agent: data.target.active_agent || 0,
    counter: data.target.counter || 0
  };

  // Hitung selisih ntf_total
  const selisih = target.ntf_target - performance.ntf_total;
  const percentageKontrak = await calculatePercentageDifference(target.total_contract, performance.contract_total);
  const percentageProspek = await calculatePercentageDifference(target.total_prospect, performance.prospect_total);
  const percentageBAProductif = await calculatePercentageDifference(target.bap, performance.productive_agent);
  const percentageBAAktif = await calculatePercentageDifference(target.prospect_agent, performance.prospect_agent);
  const percentageBARegister = await calculatePercentageDifference(target.active_agent, performance.active_agent);
  const percentageBARU = await calculatePercentageDifference(target.total_registered_agent, performance.new_agent);
  await isElementExist(performanceARE.CheckText('Target NTF', target.ntf_target));
  await isElementExist(performanceARE.CheckText('NTF Saat Ini', performance.ntf_total));
  await isElementExist(performanceARE.CheckTextSelisih('Selisih', selisih));
  await isElementExist(performanceARE.CheckTextPercent('Kontrak', percentageKontrak));
  await isElementExist(performanceARE.CheckText('Target', target.total_contract));
  await isElementExist(performanceARE.CheckText('Saat Ini', performance.contract_total));
  await isElementExist(performanceARE.CheckTextPercent('BA Produktif', percentageProspek));
  await isElementExist(performanceARE.CheckText('Target', target.total_prospect));
  await isElementExist(performanceARE.CheckText('Saat Ini', performance.prospect_total));
  await isElementExist(performanceARE.CheckTextPercent('BA Aktif', percentageBAProductif));
  await isElementExist(performanceARE.CheckText('Target', target.bap));
  await driver.execute('flutter:scroll', find.byType('CustomScrollView'), { dx: 0, dy: -500, durationMilliseconds: 200, frequency: 30 });
  await isElementExist(performanceARE.CheckText('Saat Ini', performance.productive_agent));
  await isElementExist(performanceARE.CheckTextPercent('BA Register', percentageBAAktif));
  await isElementExist(performanceARE.CheckText('Target', target.prospect_agent));
  await isElementExist(performanceARE.CheckText('Saat Ini', performance.prospect_agent));
  await isElementExist(performanceARE.CheckTextPercent('BA Baru', percentageBARegister));
  await isElementExist(performanceARE.CheckText('Target', target.active_agent));
  await isElementExist(performanceARE.CheckText('Saat Ini', performance.active_agent));
  await driver.execute('flutter:scroll', find.byType('CustomScrollView'), { dx: -500, dy: -700, durationMilliseconds: 200, frequency: 30 });
  await isElementExist(performanceARE.CheckTextPercent('Prospek', percentageBARU));
  await isElementExist(performanceARE.CheckText('Target', target.active_agent));
  await isElementExist(performanceARE.CheckText('Saat Ini', performance.new_agent));
});

Then('I Navigate to page Bulan Ini', async function () {
  await expect(performanceARE.tabBar('Histori'));
});
