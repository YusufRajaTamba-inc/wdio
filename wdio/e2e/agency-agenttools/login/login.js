import { Given, When, Then } from '@wdio/cucumber-framework';
import loginPage from '../../../pom/agency-agenttools/login/loginPage.js';
import homePage from '../../../pom/agency-agenttools/home/homePage.js';
import { loadEnvFromJson } from '../../../support/readJson.js';
import { isElementExist } from '../../../e2e/agency-square/commonAction.js';
import loungePage from '../../../pom/agency-agenttools/lounge/loungePage.js';
import AppiumHelper from '@support/AppiumHelper';
const env = loadEnvFromJson();

const WAIT_TIMEOUT = 10000;
const WAIT_INTERVAL = 500;

Given('Agent open the app', async function () {
  loginPage.switchToNativeContext();
  if (!(await homePage.buttonLoginForReset().isDisplayed())) {
    await AppiumHelper.resetApp();
  }
  loginPage.switchToFlutterContext();
  await browser.waitUntil(
    async () => {
      const isButtonVisible = await driver.execute('flutter:waitFor', homePage.buttonLogin());
      return isButtonVisible;
    },
    {
      timeout: WAIT_TIMEOUT,
      interval: WAIT_INTERVAL,
      timeoutMsg: 'buttonLogin did not appear within the timeout period'
    }
  );
  await driver.elementClick(homePage.buttonLogin());
});

When('Agent input the phone number {string}', async function (phoneKey) {
  await loginPage.switchToNativeContext();

  let maxRetries = 3;
  let clicked = false;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await loginPage.fieldPhoneNumber().click();
      const isReady = (await loginPage.fieldPhoneNumber().isDisplayed()) && (await loginPage.fieldPhoneNumber().isEnabled());
      if (isReady) {
        clicked = true;
        break;
      }
    } catch (error) {
      console.log(`Attempt ${attempt} failed. Retrying...`);
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  if (!clicked) {
    throw new Error('Failed to click and focus on the phone number field after multiple attempts');
  }

  const phoneNumber = env['agency-agenttools'][phoneKey];
  await loginPage.fieldPhoneNumber().setValue(phoneNumber);
  await loginPage.buttonSendVerifikasi().click();
  await loginPage.switchToFlutterContext();
});

Then('Agent input the OTP', async function () {
  await isElementExist(loginPage.pageTitle());
  await driver.elementSendKeys(loginPage.fieldOTP(), '1111');
});

Then('Agent should see lounge page', async function () {
  await isElementExist(loungePage.profilePhoto());
});
