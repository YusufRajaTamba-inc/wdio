import { When, Then } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import { checkPopup } from '../commonAction.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import { getJoinVisit, getSummary, getTokenARE } from '../endpointDefinitions.js';
import BranchAcitivty from '@pom/agency-square/laporan/branchActivity.js';

const env = loadEnvFromJson();
let token;

When('I Navigate Branch Activity page', async function () {
  token = await getTokenARE(env[process.env.SQUAD].user, env[process.env.SQUAD].password);
  // await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.laporan());
  await driver.elementClick(BranchAcitivty.buttonBranchAcitivty());
});

Then('I click penilaian page', async function () {
  await driver.elementClick(BranchAcitivty.pagePenilaian());
  await driver.elementClick(BranchAcitivty.buttonLihatSemua());
  await driver.elementClick(homePage.buttonClose());
});

Then('I Validate data penilaian', async function () {
  const summaryData = await getSummary(token);
  const recruitCategories = summaryData.data.data.report_summary[0].categories;
  const maintainCategories = summaryData.data.data.report_summary[1].categories;

  const softSkill = recruitCategories.find((cat) => cat.category === 'Skill').average;
  const knowledge = maintainCategories.find((cat) => cat.category === 'Knowledge').average;
  await expect(BranchAcitivty.checkdataSkillRekrutmen(softSkill));
  await expect(BranchAcitivty.checkdataKnowledgeMaintain(knowledge));
});

Then('I Click Join Visit page', async function () {
  await driver.elementClick(BranchAcitivty.pageJoinVisit());
  const joinVisitData = await getJoinVisit(token);
  const id = joinVisitData.data.data[0].id;
  const tanggal = joinVisitData.data.data[0].created_at;
  const nilai = joinVisitData.data.data[0].average_score;
  const ulasan = joinVisitData.data.data[0].feedback_score;
  await expect(BranchAcitivty.checkDataJoinVisitTanggal(id, tanggal));
  await expect(BranchAcitivty.checkDataJoinVisitNilai(id, nilai));
  await expect(BranchAcitivty.checkDataJoinVisitUlasan(id, ulasan));
});
