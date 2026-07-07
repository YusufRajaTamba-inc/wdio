import { Then, When } from '@wdio/cucumber-framework';
import homePage from '../../../pom/agency-square/home/homePage.js';
import { checkPopup, isElementExist, generateRandomPhoneNumber, generateAgentName } from '../commonAction.js';
import recruitAssignmentPage from '../../../pom/agency-square/rekrutmen/recruitAssignmentPage.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import * as find from 'appium-flutter-finder';
import common from '../../../pom/agency-square/common.js';
const env = loadEnvFromJson();

When('I tap menu Recruitmen', async function () {
  await driver.activateApp(env[process.env.SQUAD].appId);
  await checkPopup();
  await driver.elementClick(homePage.buttonRecruitmen());
});
When('I tap assignment bar', async function () {
  await driver.elementClick(common.tabBar('Ongoing'));
  await driver.elementClick(common.tabBar('Assignment'));
});

When('I tap button create new agent recruit', async function () {
  await driver.elementClick(recruitAssignmentPage.buttonRekrut());
  await isElementExist(recruitAssignmentPage.titleInfoAgent());
});

When('I input data new agent recruit with offline Recruitmen', async function () {
  await driver.elementClick(recruitAssignmentPage.fieldNamaAgent());
  await driver.switchContext('NATIVE_APP');
  if (await isElementExist(recruitAssignmentPage.container())) {
    await recruitAssignmentPage.buttonAllowContact().click();
  }
  const agentName = await generateAgentName();
  const phoneNumber = await generateRandomPhoneNumber();
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:enterText', agentName);
  await driver.elementClick(recruitAssignmentPage.closeButton());
  await driver.switchContext('NATIVE_APP');
  await recruitAssignmentPage.phoneNumber().click();
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:enterText', phoneNumber);
  await driver.elementClick(recruitAssignmentPage.occupationField());
  await driver.elementClick(recruitAssignmentPage.selectPosition());
  await driver.elementClick(recruitAssignmentPage.industryField());
  await driver.elementClick(recruitAssignmentPage.pilihBidangUsaha());
  await driver.elementClick(recruitAssignmentPage.workPositionField());
  await driver.elementClick(recruitAssignmentPage.pilihJabatan());
  await driver.elementClick(recruitAssignmentPage.notesField());
  await driver.execute('flutter:enterText', 'Babakan, Setu, Tangerang Selatan');
  await driver.execute('flutter:scroll', find.byType('CustomScrollView'), { dx: 0, dy: -900, durationMilliseconds: 200, frequency: 30 });
  await driver.elementClick(recruitAssignmentPage.selectRecruitmenType('Online'));
  await driver.elementClick(recruitAssignmentPage.selectRecruitmenType('Offline'));
  await driver.elementClick(recruitAssignmentPage.areaField());
  await driver.elementClick(recruitAssignmentPage.searchBar());
  await driver.execute('flutter:enterText', 'Babakan, Setu, Tangerang Selatan');
  await driver.elementClick(recruitAssignmentPage.selectLocation());
  await driver.elementClick(recruitAssignmentPage.ambilFoto());
  await driver.switchContext('NATIVE_APP');
  await recruitAssignmentPage.shutterButton().click();
  await recruitAssignmentPage.buttonDone().click();
  await recruitAssignmentPage.lanjutPreview().click();
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:scroll', find.byType('CustomScrollView'), { dx: 0, dy: -1000, durationMilliseconds: 200, frequency: 30 });
  await driver.elementClick(recruitAssignmentPage.buttonLanjut());
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:scroll', find.byType('ListView'), {
    dx: 0,
    dy: -400,
    durationMilliseconds: 200,
    frequency: 60
  });
  await driver.elementClick(recruitAssignmentPage.buttonSimpan());
  await driver.elementClick(recruitAssignmentPage.buttonBagikan());
  await driver.switchContext('NATIVE_APP');
  await recruitAssignmentPage.contenPage().click();
  await driver.switchContext('FLUTTER');
});

Then('I tap button create new agent recruit with employee phone number', async function () {
  await driver.elementClick(recruitAssignmentPage.fieldNamaAgent());
  await driver.switchContext('NATIVE_APP');
  if (await isElementExist(recruitAssignmentPage.container())) {
    await recruitAssignmentPage.buttonAllowContact().click();
  }
  const agentName = await generateAgentName();
  const phoneNumber = await generateRandomPhoneNumber();
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:enterText', agentName);
  await driver.elementClick(recruitAssignmentPage.closeButton());
  await driver.switchContext('NATIVE_APP');
  await recruitAssignmentPage.phoneNumber().click();
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:enterText', '82276471331');
  await driver.elementClick(recruitAssignmentPage.occupationField());
  await driver.elementClick(recruitAssignmentPage.selectPosition());
  await driver.elementClick(recruitAssignmentPage.industryField());
  await driver.elementClick(recruitAssignmentPage.pilihBidangUsaha());
  await driver.elementClick(recruitAssignmentPage.workPositionField());
  await driver.elementClick(recruitAssignmentPage.pilihJabatan());
  await driver.elementClick(recruitAssignmentPage.notesField());
  await driver.execute('flutter:enterText', 'Babakan, Setu, Tangerang Selatan');
  await driver.execute('flutter:scroll', find.byType('CustomScrollView'), { dx: 0, dy: -900, durationMilliseconds: 200, frequency: 30 });
  await driver.elementClick(recruitAssignmentPage.selectRecruitmenType('Online'));
  await driver.elementClick(recruitAssignmentPage.selectRecruitmenType('Offline'));
  await driver.elementClick(recruitAssignmentPage.areaField());
  await driver.elementClick(recruitAssignmentPage.searchBar());
  await driver.execute('flutter:enterText', 'Babakan, Setu, Tangerang Selatan');
  await driver.elementClick(recruitAssignmentPage.selectLocation());
  await driver.elementClick(recruitAssignmentPage.ambilFoto());
  await driver.switchContext('NATIVE_APP');
  await recruitAssignmentPage.shutterButton().click();
  await recruitAssignmentPage.buttonDone().click();
  await recruitAssignmentPage.lanjutPreview().click();
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:scroll', find.byType('CustomScrollView'), { dx: 0, dy: -1000, durationMilliseconds: 200, frequency: 30 });
  await driver.elementClick(recruitAssignmentPage.buttonLanjut());
  await driver.elementClick(recruitAssignmentPage.buttonOK());
  await driver.switchContext('NATIVE_APP');
  await recruitAssignmentPage.phoneNumber().click();
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:enterText', phoneNumber);
  await driver.execute('flutter:scroll', find.byType('CustomScrollView'), { dx: 0, dy: -1000, durationMilliseconds: 200, frequency: 30 });
  await driver.elementClick(recruitAssignmentPage.buttonLanjut());
  await driver.execute('flutter:scroll', find.byType('ListView'), {
    dx: 0,
    dy: -400,
    durationMilliseconds: 200,
    frequency: 60
  });
  await driver.elementClick(recruitAssignmentPage.buttonSimpan());
  await driver.elementClick(recruitAssignmentPage.buttonBagikan());
  await driver.switchContext('NATIVE_APP');
  await recruitAssignmentPage.contenPage().click();
  await driver.switchContext('FLUTTER');
});

When('I input data new agent recruit with online Recruitmen', async function () {
  //Informasi Agent
  await driver.elementClick(recruitAssignmentPage.fieldNamaAgent());
  await driver.switchContext('NATIVE_APP');
  if (await isElementExist(recruitAssignmentPage.container())) {
    await recruitAssignmentPage.buttonAllowContact().click();
  }
  const agentName = await generateAgentName();
  const phoneNumber = await generateRandomPhoneNumber();
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:enterText', agentName);
  await driver.elementClick(recruitAssignmentPage.closeButton());
  await driver.switchContext('NATIVE_APP');
  await recruitAssignmentPage.phoneNumber().click();
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:enterText', phoneNumber);
  //Informasi Pekerjaan
  await driver.elementClick(recruitAssignmentPage.occupationField());
  await driver.elementClick(recruitAssignmentPage.selectPosition());
  await driver.elementClick(recruitAssignmentPage.industryField());
  await driver.elementClick(recruitAssignmentPage.pilihBidangUsaha());
  await driver.elementClick(recruitAssignmentPage.workPositionField());
  await driver.elementClick(recruitAssignmentPage.pilihJabatan());
  await driver.elementClick(recruitAssignmentPage.notesField());
  await driver.execute('flutter:enterText', 'Test Automation');
  await driver.execute('flutter:scroll', find.byType('CustomScrollView'), { dx: 0, dy: -900, durationMilliseconds: 200, frequency: 30 });
  //Detail Rekrutmen
  await driver.elementClick(recruitAssignmentPage.selectRecruitmenType('Online'));
  await driver.elementClick(recruitAssignmentPage.mediaField());
  await driver.elementClick(recruitAssignmentPage.selectMedia());
  await driver.elementClick(recruitAssignmentPage.ambilFoto());
  await driver.switchContext('NATIVE_APP');
  await recruitAssignmentPage.selectFotoLocal().click();
  await recruitAssignmentPage.lanjutPreview().click();
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:scroll', find.byType('CustomScrollView'), { dx: 0, dy: -1000, durationMilliseconds: 200, frequency: 30 });
  await driver.elementClick(recruitAssignmentPage.buttonLanjut());
  await driver.switchContext('FLUTTER');
  await driver.execute('flutter:scroll', find.byType('ListView'), {
    dx: 0,
    dy: -400,
    durationMilliseconds: 200,
    frequency: 60
  });
  await driver.elementClick(recruitAssignmentPage.buttonSimpan());
  await driver.elementClick(recruitAssignmentPage.buttonBagikan());
  await driver.switchContext('NATIVE_APP');
  await recruitAssignmentPage.contenPage().click();
  await driver.switchContext('FLUTTER');
});
