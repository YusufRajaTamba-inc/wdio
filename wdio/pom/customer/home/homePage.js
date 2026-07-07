import Gestures from '@support/Gestures';
import ComponentPage from '../componentPage';

export default class HomePage {
  static menuByName(menuName) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeImage[@name="${menuName}"]`);
    }

    return $(`//android.widget.ImageView[@content-desc="${menuName}"]`);
  }

  static termAndConditionChecklist() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeStaticText[@name="Syarat & Ketentuan"]/following-sibling::XCUIElementTypeOther');
    }
    return $('//android.view.View[contains(@content-desc,"Dengan ini,")]/following-sibling::android.view.View[1]');
  }

  static lanjutButton() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeStaticText[@name="Lanjut"]');
    }
    return $('//android.view.View[@content-desc="Lanjut"]');
  }

  static vehicleType(type) {
    if (driver.isIOS) {
      return $(`//*[@name="Kendaraan yang ingin dijaminkan:"]/following-sibling::*[@name="${type}"]`);
    }
    return $(`//android.view.View[@content-desc="Kendaraan yang ingin dijaminkan:"]/*[@content-desc="${type}"]`);
  }

  static vehicleSection() {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"Kendaraan yang ingin dijaminkan")]/following-sibling::*[contains(@name,"Pilih merek")]`);
    }
    return $('//android.view.View[@content-desc="Kendaraan yang ingin dijaminkan"]/android.view.View');
  }

  static addressField() {
    if (driver.isIOS) {
      return $('//*[@name="Cari alamat dan kendaraan Anda"]');
    }
    return $('//*[@hint="Cari alamat dan kendaraan Anda"]');
  }

  static async tapInfoBannerByName(bannerName, buttonName) {
    let selector;
    if (driver.isIOS) {
      selector = $(
        `//XCUIElementTypeScrollView/following-sibling::XCUIElementTypeOther/XCUIElementTypeOther//*[contains(@name,"${bannerName}")]`
      );
    } else {
      selector = $(
        `//android.widget.ScrollView/android.view.View[1]/android.view.View/android.view.View[contains(@content-desc,"${bannerName}")]`
      );
    }
    await selector.waitForDisplayed();
    const { x, y } = await selector.getLocation();
    const { height, width } = await selector.getSize();

    let percentage = 0.25;
    if (bannerName.includes('Motor') || bannerName.includes('Mobil')) {
      if (buttonName === 'Ajukan Sekarang') {
        percentage = 0.65;
      }
    }

    await driver.performActions([
      {
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: x + width * percentage, y: y + height * 0.75 },
          { type: 'pointerDown', button: 0 },
          { type: 'pointerUp', button: 0 }
        ]
      }
    ]);
  }

  static promoBannerSection() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Lihat Semua"]/following-sibling::XCUIElementTypeOther[1]`);
    }
    return $('//android.view.View[@content-desc="Lihat Semua"]/following-sibling::android.view.View[1]');
  }

  static seeMorePromoButton() {
    if (driver.isIOS) {
      return $(`//*[@name="Promo Untukmu"]/following-sibling::*[@name="Lihat Semua"]`);
    }
    return $('//android.view.View[@content-desc="Promo Untukmu"]/following-sibling::android.view.View[@content-desc="Lihat Semua"]');
  }

  static promoByName(promoName) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeImage[contains(@name,"${promoName}")]`);
    }
    return $(`//android.widget.ImageView[contains(@content-desc,"${promoName}")]`);
  }

  static async swipeRightToSearchBanner(selectorPointer, bannerKeyword, maxScrolls = 2, amount = 0) {
    const searchElement = await ComponentPage.elementByDesc(bannerKeyword);
    if (!(await searchElement.isDisplayed()) && amount <= maxScrolls) {
      const { x, y } = await selectorPointer.getLocation();
      const { height, width } = await selectorPointer.getSize();

      const from = { x: x + width * 0.8, y: y + height * 0.5 };
      const to = { x: x + width * 0.2, y: y + height * 0.5 };
      await Gestures.swipe(from, to);
      await this.swipeRightToSearchBanner(selectorPointer, bannerKeyword, maxScrolls, amount + 1);
    } else if (amount > maxScrolls) {
      await expect(searchElement).toBeDisplayed({
        wait: 0,
        message: 'The element could not be found or is not visible.'
      });
    }
  }
  static tapMenuBySection(sectionName, menuName) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="${sectionName}"]/following-sibling::*[@name="${menuName}"]`);
    }

    return $(`//android.view.View[@content-desc="${sectionName}"]/following-sibling::*[@content-desc="${menuName}"]`);
  }
}
