import ComponentPage from '@pom/customer/componentPage';
import PersonalInformationFormPage from '@pom/customer/loan-form/personalInformationFormPage';
import Gestures from '@support/Gestures';
import { loadEnvFromJson } from '@support/readJson';
import { Then, When } from '@wdio/cucumber-framework';
import moment from 'moment';
import Keyboard from '@support/Keyboard';
import AppiumHelper from '@support/AppiumHelper';
const ENV = loadEnvFromJson();

export function getEnv() {
  return ENV['digital-customer'];
}

export async function tapByElementField(selector, percentage = 0.6) {
  const { x, y } = await selector.getLocation();
  const { height, width } = await selector.getSize();

  await driver.performActions([
    {
      type: 'pointer',
      id: 'finger1',
      parameters: { pointerType: 'touch' },
      actions: [
        { type: 'pointerMove', duration: 0, x: x + width * percentage, y: y + height * percentage },
        { type: 'pointerDown', button: 0 },
        { type: 'pointerUp', button: 0 }
      ]
    }
  ]);
}

export function reformatDate({ originalDate, formatFrom, formatTo }) {
  return moment(originalDate, formatFrom).format(formatTo);
}

export const formatPhoneNumber = (phone) => {
  const baseNumber = phone.startsWith('+62') ? phone.slice(3) : phone;

  if (baseNumber.length <= 4) {
    return `+62 ${baseNumber}`;
  } else if (baseNumber.length <= 7) {
    return `+62 ${baseNumber.slice(0, 3)}-${baseNumber.slice(3)}`;
  } else if (baseNumber.length <= 8) {
    return `+62 ${baseNumber.slice(0, 3)}-${baseNumber.slice(3, 7)}-${baseNumber.slice(7)}`;
  } else if (baseNumber.length <= 11) {
    return `+62 ${baseNumber.slice(0, 3)}-${baseNumber.slice(3, 7)}-${baseNumber.slice(7)}`;
  }
  return `+62 ${baseNumber.slice(0, 3)}-${baseNumber.slice(3, 7)}-${baseNumber.slice(7, 11)}-${baseNumber.slice(11)}`;
};

export function formatCurrency(amount, currency = '') {
  return `${currency}${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

export function formatTitleCase(str) {
  return str
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function optionElement(value) {
  if (driver.isIOS) {
    return $(`//XCUIElementTypeStaticText[@name="${value}"]`);
  }
  return $(`//android.view.View[@content-desc="${value}"]`);
}

export async function setDatePicker(birtDateParams) {
  await PersonalInformationFormPage.setBirtDate(birtDateParams);
}

When('I tap {string}', async function (str) {
  const element = await ComponentPage.elementByDesc(str);
  await Gestures.checkIfDisplayedWithSwipeUp(await element);
  await element.waitForDisplayed();
  await element.click();
});

When('I tap {string} button to input PIN', async function (str) {
  const element = await ComponentPage.elementByAccessibilityId(str);
  await element.waitForDisplayed();

  for (let i = 0; i < 6; i++) {
    await element.click();
    await AppiumHelper.sleep(100);
  }
});

When('I tap {string} button', async function (str) {
  if (str === 'Kirim Ulang') {
    if (!driver.isIOS) {
      await Keyboard.hideKeyboard();
    }
    const element = ComponentPage.elementByAccessibilityId(str);
    await element.waitForDisplayed({ timeout: 120000 });
  }
  // to handle resend scenario where button visible after 90 seconds
  const element = await ComponentPage.elementByAccessibilityId(str);
  await Gestures.checkIfDisplayedWithSwipeUp(await element);
  await element.waitForDisplayed();
  await element.click();
});

When('I want to relaunch Customer App', async function () {
  const SQUAD = process.env.SQUAD;
  const APP_ID = ENV[SQUAD].appId;
  const chromePackage = 'com.android.chrome';

  if (driver.isIOS) {
    await driver.execute('mobile: terminateApp', { bundleId: APP_ID });
    await driver.execute('mobile: terminateApp', { bundleId: chromePackage });
    await driver.execute('mobile: launchApp', { bundleId: APP_ID });
  } else {
    await driver.execute('mobile: terminateApp', { appId: APP_ID });
    await driver.execute('mobile: terminateApp', { appId: chromePackage });
    await driver.execute('mobile: activateApp', { appId: APP_ID });
  }
});

Then('Page header {string} should show', async function (str) {
  await expect(await ComponentPage.elementByDesc(str)).toBeDisplayed();
});

Then('Page should have content: {string}', async function (str) {
  await expect(await ComponentPage.elementByDesc(str)).toBeDisplayed();
});

Then('Page should not have content: {string}', async function (str) {
  await expect(await ComponentPage.elementByDesc(str)).not.toBeDisplayed();
});

Then('Webview should contain {string}', async function (str) {
  await expect(await ComponentPage.elementByText(str)).toBeDisplayed();
});

When('I tap back button on navigation bar', async function () {
  await driver.back();
});

Then(/^Page should display (error|hint error|hint) message:? "(.*)"$/, async function (messageType, str) {
  if (messageType === 'error') {
    await expect(await ComponentPage.elementByDesc(str)).toBeDisplayed();
  } else {
    await expect(await ComponentPage.elementByHint(str)).toBeDisplayed();
  }
});

When('I tap back button on {string} page', async function (pageHeader) {
  const backButton = await ComponentPage.backButton(pageHeader);
  await backButton.click();
});
