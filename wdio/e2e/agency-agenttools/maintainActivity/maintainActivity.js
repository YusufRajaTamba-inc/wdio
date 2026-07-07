import { Then } from '@wdio/cucumber-framework';
import maintainActivityPage from '@pom/agency-agenttools/maintainActivity/maintainActivityPage';
import { postMaintainReport, postMaintainSchedule } from '../../../e2e/agency-agenttools/endpointDefinitions.js';
import { generateRandomPastTime } from '../commonAction.js';

Then('Agent should be able to see pop up beri rating and submit the rating', async function () {
  const time = await generateRandomPastTime(12);
  const schedule = await postMaintainSchedule('luthf465', ['01134MK465'], time);
  const scheduleId = schedule.data.id;
  const report = await postMaintainReport(scheduleId, ['01134MK465']);
  console.log(report);
  await maintainActivityPage.switchToNativeContext();
  await maintainActivityPage.ratingAlertIcon().isExisting();
  await maintainActivityPage.ratingAlertTitle().isExisting();
  await maintainActivityPage.ratingAlertMessage().isExisting();
  await maintainActivityPage.beriRatingButton().click();
  const items = await maintainActivityPage.maintainList();
  for (let i = 0; i < items.length; i++) {
    const itemText = await items[i].$(`./android.view.View[@content-desc]`).getAttribute('content-desc');
    if (itemText.includes('Menunggu Penilaian')) {
      await items[i].click();
      console.log(`Clicked item ${i + 1} containing 'Menunggu Penilaian'`);
      break;
    }
  }
  await maintainActivityPage.ratingMax().click();
  await maintainActivityPage.switchToFlutterContext();
  await driver.elementClick(maintainActivityPage.ratingTextButton('Komunikasi'));
  await driver.elementClick(maintainActivityPage.ratingTextButton('Wawasan'));
  await driver.elementClick(maintainActivityPage.ratingTextButton('Emosional'));
  await driver.elementClick(maintainActivityPage.ratingTextButton('Sikap'));
  await driver.elementClick(maintainActivityPage.ratingTextButton('Kecepatan Respon'));
  await driver.elementClick(maintainActivityPage.ratingTextButton('Suportif'));
  await maintainActivityPage.switchToNativeContext();
  await maintainActivityPage.fieldRatingNotes().click();
  await maintainActivityPage.fieldRatingNotes().setValue('Good Job');
  await maintainActivityPage.submitPenilaianButton().click();
  await maintainActivityPage.openDetailRatingButton().click();
  await maintainActivityPage.okButton().click();
});
