import { Then } from '@wdio/cucumber-framework';
import { isElementExist } from '../../../e2e/agency-square/commonAction.js';
import loungePage from '@pom/agency-agenttools/lounge/loungePage.js';

Then('Agent should be able to see Agency News Section', async function () {
  await isElementExist(loungePage.agencyNewsSectionTitle());
  await isElementExist(loungePage.lihatSemuaButton());
  await loungePage.switchToNativeContext();
  await loungePage.agencyNewsImage().isExisting();
  await loungePage.agencyNewsPagination(1).click();
  await loungePage.agencyNewsPagination(2).click();
  await loungePage.agencyNewsPagination(3).click();
});
