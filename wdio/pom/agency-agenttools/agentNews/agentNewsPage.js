import * as find from 'appium-flutter-finder';
import Gestures from '@support/Gestures';
import { isElementExist } from '../../../e2e/agency-square/commonAction.js';

export default class agentNewsPage {
  static switchToNativeContext() {
    return driver.switchContext('NATIVE_APP');
  }

  static switchToFlutterContext() {
    return driver.switchContext('FLUTTER');
  }

  static updatesButton() {
    return $('//*[@resource-id="updatesButton-Updates"]');
  }

  static updatesImage1() {
    return $('//*[@resource-id="updatesImage-BANNER SATU"]');
  }

  static updatesImage2() {
    return $('//*[@resource-id="updatesImage-BANNER DUA"]');
  }

  static updatesImage3() {
    return $('//*[@resource-id="updatesImage-BANNER TIGA"]');
  }

  static modulBelajarChips() {
    return $('//*[@resource-id="updatesButton-Modul Belajar"]');
  }

  static bahanPromosiChips() {
    return find.byText('Bahan Promosi');
  }

  static loyaltyProgram() {
    return find.byText('Program Loyalti');
  }

  static programLoyaltiChips() {
    return find.byText('Program Loyalti');
  }

  static elementLocator() {
    return driver.$('//android.widget.ScrollView/android.view.View[1]');
  }

  static buttonSendVerifikasi() {
    return driver.$('//android.widget.Button[@content-desc="verificationButton"]');
  }

  static materiModulBelajar() {
    return find.byText('Materi');
  }

  static bahanPromosiContentVideo() {
    return find.byText('Video');
  }

  static loyaltyProgramContentTittle() {
    return find.byText('Program');
  }

  static bahanPromosiContentMateri() {
    return find.byText('Materi');
  }

  static modulBelajarContent() {
    return driver.$('//android.widget.ImageView');
  }

  static bahanPromosiContent1() {
    return driver.$('//android.widget.ImageView[@resource-id="promosiMateri1"]');
  }

  static loyaltyProgramContent1() {
    return $(`//*[@resource-id="loyaltyProgramMateri0"]`);
  }

  static loyaltyProgramContent2() {
    return $(`//*[@resource-id="loyaltyProgramMateri1"]`);
  }

  static imageView() {
    return driver.$('//android.widget.ImageView[@content-desc="imageView"]');
  }

  static closeImage() {
    return driver.$('//android.view.View[@content-desc="Tutup"]');
  }

  static downloadButton() {
    return driver.$('//android.widget.Button[@content-desc="Unduh 1"]');
  }

  static loyaltyProgramDownloadButton(count) {
    return $(`//*[@resource-id="downloadButton${count}"]`);
  }

  static loyaltyProgramShareButton(count) {
    return $(`//*[@resource-id="shareButton${count}"]`);
  }

  static downloadNotification() {
    return driver.$('//android.view.View[@content-desc="File berhasil didownload OK"]');
  }

  static async swipeRightToClickChip(maxScrolls = 2, amount = 0) {
    this.switchToNativeContext();

    const searchElement = await this.modulBelajarChips();
    const elementLocator = await this.elementLocator();

    if (!(await searchElement.isDisplayed()) && amount < maxScrolls) {
      const { x, y } = await elementLocator.getLocation();
      const { height, width } = await elementLocator.getSize();

      const from = { x: x + width * 0.8, y: y + height * 0.5 };
      const to = { x: x + width * 0.2, y: y + height * 0.5 };

      await Gestures.swipe(from, to);
      console.log(`Swiped right: Attempt ${amount + 1} of ${maxScrolls}`);

      await this.swipeRightToClickChip(maxScrolls, amount + 1);
    } else if (amount >= maxScrolls) {
      const modulBelajarButtonXPath = find.byText('Modul Belajar');
      this.switchToFlutterContext();
      await isElementExist(modulBelajarButtonXPath, { timeout: 5000 });
      await driver.elementClick(modulBelajarButtonXPath);
    } else {
      console.log('The search element is now displayed.');
    }
  }
}
