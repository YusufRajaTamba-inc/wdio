import { Then } from '@wdio/cucumber-framework';
import ComponentPage from '@pom/customer/componentPage';
import { getEnv, formatPhoneNumber } from '../commonAction';

Then('Account information displayed with valid phone number and name', async function () {
  const phoneNumber = `+62${getEnv().phoneNumber}`;
  const userName = getEnv().accountName;

  const formattedPhoneNumber = formatPhoneNumber(phoneNumber);

  await expect(await ComponentPage.elementByDesc(formattedPhoneNumber)).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc(userName)).toBeDisplayed();
});

Then('Account information displayed with {string} phone number', async function (type) {
  const phoneNumber = `+62${getEnv()[type + 'PhoneNumber']}`;
  const formattedPhoneNumber = formatPhoneNumber(phoneNumber);

  await expect(await ComponentPage.elementByDesc(formattedPhoneNumber)).toBeDisplayed();
});

Then('Logout bottomsheet displayed', async function () {
  await expect(await ComponentPage.elementByDesc('yakin ingin keluar')).toBeDisplayed();
  await expect(await ComponentPage.elementByAccessibilityId('Keluar')).toBeDisplayed();
  await expect(await ComponentPage.elementByAccessibilityId('Batalkan')).toBeDisplayed();
});
