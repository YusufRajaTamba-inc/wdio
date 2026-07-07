import { Given, When, Then } from '@wdio/cucumber-framework';
import AppiumHelper from '@support/AppiumHelper';
import LandingPage from '@pom/customer/landing/landingPage';
import VerificationPage from '@pom/customer/landing/verificationPage';
import ComponentPage from '@pom/customer/componentPage';
import { setCustomerByProductType, getCustomer } from '@fixtures/digital-customer/customer';
import InputPINpage from '@pom/customer/kyc/inputPINpage';
import { getEnv } from '../commonAction.js';

Given('I open the Customer App', async function () {
  if (!(await LandingPage.tncBottomSheetButton().isDisplayed())) {
    await AppiumHelper.resetApp();
  }

  const tncBottomSheetButton = await LandingPage.tncBottomSheetButton();
  await expect(tncBottomSheetButton).toBeDisplayed();
  tncBottomSheetButton.click();
  const noHpField = await LandingPage.noHpField();
  await expect(noHpField).toBeDisplayed();
});

When('I choose as GUEST user', async function () {
  const exploreApplication = await ComponentPage.elementByDesc('Jelajahi Aplikasi');
  if (await exploreApplication.isDisplayed()) {
    await exploreApplication.click();
  }
});

When('I sign in with phone number', async function () {
  let phoneNumber = getEnv().phoneNumber;
  await signInWithPhoneNumber(phoneNumber);
});

function phoneNumberLogin(phoneNumber) {
  if (phoneNumber === '') {
    return getEnv().phoneNumber;
  }

  if (phoneNumber.includes('random')) {
    if (phoneNumber.includes('2W')) {
      setCustomerByProductType('2W');
      let customerData = getCustomer();
      return customerData.phoneNumber;
    }

    if (phoneNumber.includes('4W')) {
      setCustomerByProductType('4W');
      let customerData = getCustomer();
      return customerData.phoneNumber;
    }
  }

  const envKey = phoneNumber + 'PhoneNumber';
  if (getEnv()[envKey]) {
    return getEnv()[envKey];
  }

  return phoneNumber;
}

When('I sign in with phone number {string}', async function (phoneNumber) {
  const numberToUse = phoneNumberLogin(phoneNumber);
  await signInWithPhoneNumber(numberToUse);

  setCustomerByProductType('4W');
  let customerData = getCustomer();
  customerData.phoneNumber = numberToUse;
});

async function signInWithPhoneNumber(phoneNumber) {
  if (await LandingPage.noHpField().isDisplayed()) {
    await LandingPage.noHpField().click();
  }

  const noHpField = await VerificationPage.noHpField();

  await noHpField.setValue(phoneNumber);

  const sendVerificationButton = await VerificationPage.sendVerificationButton();
  if (await sendVerificationButton.isEnabled()) {
    await sendVerificationButton.click();
  }
}

When('I skip profile preference pop up', async function () {
  if (await InputPINpage.skipProfilePreferenceButton().isDisplayed()) {
    await InputPINpage.skipProfilePreferenceButton().click();
  }
});

When('I tap KYC later on kyc pop up', async function () {
  if (await InputPINpage.kycLaterButton().isDisplayed()) {
    await InputPINpage.kycLaterButton().click();
  }
});

When(/I choose "(SMS|WA)" and fill the OTP(?: with "(\d{4})")?/, async function (type, customOTP) {
  if (type === 'SMS') {
    await VerificationPage.smsButton().click();
  } else {
    await VerificationPage.waButton().click();
  }

  const otpValue = customOTP || '1111';
  await VerificationPage.otpField().setValue(otpValue);

  await AppiumHelper.sleep(5000);
  const permissionMessage = await ComponentPage.elementByDesc('Nanti Saja');
  if (await permissionMessage.isDisplayed()) {
    await permissionMessage.click();
  }
});

When(/I fill the OTP(?: with "(\d{4})")?/, async function (customOtp) {
  await AppiumHelper.sleep(5000);
  await VerificationPage.otpField().waitForDisplayed();
  const otpValue = customOtp || '1111';
  await VerificationPage.otpField().setValue(otpValue);
});

When(/I select "(SMS|WA)" button/, async function (type) {
  if (type === 'SMS') {
    await VerificationPage.smsButton().click();
  } else {
    await VerificationPage.waButton().click();
  }
});

When('I tap clear phone number button', async function () {
  await VerificationPage.clearPhoneNumberButton().click();
});

When('I enter PIN {string}', async function (pin) {
  await expect(ComponentPage.elementByDesc('PIN')).toBeDisplayed(5000);
  pin.split('').forEach(async (p) => {
    await InputPINpage.inputPIN(p).click();
  });
});

Then('I should see login popup displayed', async function () {
  await expect(await ComponentPage.elementByDesc('Masuk atau Daftar untuk Melanjutkan')).toBeDisplayed();
  await expect(
    await ComponentPage.elementByDesc(
      'Untuk dapat melakukan pengajuan pinjaman Anda di haruskan untuk masuk atau daftar akun terlebih dahulu.'
    )
  ).toBeDisplayed();

  await LandingPage.loginButton().click();
});
