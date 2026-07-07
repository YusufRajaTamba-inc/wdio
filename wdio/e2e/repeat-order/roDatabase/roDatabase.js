import { When, Then } from '@wdio/cucumber-framework';
import roDatabasePage from '../../../pom/repeat-order/roDatabase/roDatabasePage.js';

When('I navigate to screen RO Database list', async function () {
  await driver.execute('flutter:waitFor', roDatabasePage.menuRoDatabase(), 5000);
  await driver.elementClick(roDatabasePage.menuRoDatabase());
});

Then('I can view leads list', async function () {
  await driver.execute('flutter:waitFor', roDatabasePage.headerRoDatabase(), 5000);
});
