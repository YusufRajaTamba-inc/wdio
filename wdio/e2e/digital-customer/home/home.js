import { Then, When } from '@wdio/cucumber-framework';
import HomePage from '@pom/customer/home/homePage';
import { setCustomerByProductType } from '@fixtures/digital-customer/customer';
import Gestures from '@support/Gestures';
import { formatCurrency } from '../commonAction';
import LoanSimulationPage from '@pom/customer/loan-simulation/loanSimulationPage';
import ComponentPage from '@pom/customer/componentPage';
import LoanStepInfo from '@pom/customer/loan-step-info/loanStepInfo';
import NotificationPage from '@pom/customer/notification/notificationPage';
import Notification from '../../../api/bff/notificationApi';

When('I tap {string} in home page', async function (menuName) {
  await HomePage.menuByName(menuName).click();
});

When(/I choose "(Mobil|Motor)" in home page simulation section/, async function (type) {
  const productType = type === 'Mobil' ? '4W' : '2W';
  setCustomerByProductType(productType);
  await Gestures.checkIfDisplayedWithSwipeUp(await HomePage.vehicleType(type));
  await HomePage.vehicleType(type).click();

  await Gestures.checkIfDisplayedWithSwipeUp(await HomePage.addressField());
  await HomePage.addressField().click();
});

Then('Simulation loan amount should show {string} with tenor {string}', async function (loanAmount, tenor) {
  await Gestures.swipeUp();
  await LoanSimulationPage.setTenorField(tenor);
  await expect(ComponentPage.elementByDesc(formatCurrency(loanAmount, 'Rp'))).toBeDisplayed();
  await expect(ComponentPage.elementByDesc(tenor)).toBeDisplayed();
});

When('I want to choose see more promo', async function () {
  const morePromo = await HomePage.seeMorePromoButton();
  await Gestures.checkIfDisplayedWithSwipeUp(morePromo);
  await morePromo.click();
});

When('I choose promo {string} in promo detail page', async function (promoName) {
  const promoBanner = await HomePage.promoByName(promoName);
  await Gestures.checkIfDisplayedWithSwipeUp(promoBanner);
  await promoBanner.click();
});

When('I choose banner promo {string} in home page', async function (promoName) {
  await Gestures.checkIfDisplayedWithSwipeUp(await ComponentPage.elementByDesc('Promo Untukmu'));
  await HomePage.swipeRightToSearchBanner(await HomePage.promoBannerSection(), promoName);
  const promoBanner = await HomePage.promoByName(promoName);
  await promoBanner.click();
});

Then('I should be able to redirect to apply loan form', async function () {
  await LoanStepInfo.tncChecklist().click();
  await Gestures.swipeUp();
  await ComponentPage.elementByDesc('Setuju').click();
  await expect(await ComponentPage.elementByDesc('Form Pengajuan')).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc('Informasi Pribadi')).toBeDisplayed();
});

When(/I want to click "(Ajukan Sekarang|Hitung Pinjaman)" from information banner "(.*)"/, async function (buttonName, bannerName) {
  await HomePage.tapInfoBannerByName(bannerName, buttonName);
});

When('I tap {string} form menu section {string}', async function (menuName, sectionName) {
  await HomePage.tapMenuBySection(sectionName, menuName).click();
});

Then('I tap notification icon', async function () {
  await NotificationPage.iconNotification().click();
});

Then('I should be back to home page', async function () {
  await expect(await ComponentPage.elementByAccessibilityId('Selamat Datang')).toBeDisplayed();
});

Then('I should see logout popup displayed', async function () {
  await expect(await ComponentPage.elementByDesc('Anda Telah Keluar dari Akun')).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc('Sesi Anda telah berakhir, silakan login kembali')).toBeDisplayed();
  await ComponentPage.elementByDesc('OK').click();
});

Then('Inbox should display notification list', async function () {
  const emptyNotificationState = await ComponentPage.elementByDesc('Belum Ada Notifikasi');
  if (await emptyNotificationState.isDisplayed()) {
    await ComponentPage.elementByDesc('Pantau halaman ini untuk Informasi terbaru terkait Pengajuan & Pinjaman Anda');
  } else {
    const notification = new Notification();
    const { data: notifications } = await notification.getListNotification();

    for (const item of notifications) {
      const titleElement = await ComponentPage.elementByDesc(item.title);
      const descElement = await ComponentPage.elementByDesc(item.description);

      await expect(titleElement).toBeDisplayed();
      await expect(descElement).toBeDisplayed();
    }
  }
});

Then('Notification icon should be displayed', async function () {
  await expect(await NotificationPage.iconNotification()).toBeDisplayed();
});

Then('Notification icon should not be displayed', async function () {
  await expect(await NotificationPage.iconNotification()).not.toBeDisplayed();
});
