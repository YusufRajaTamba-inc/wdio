import { tapByElementField } from '@e2e/digital-customer/commonAction';
import Gestures from '@support/Gestures';

export default class LoanInformationFormPage {
  static loanAmountField() {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"Pengajuan Pinjaman")]/following-sibling::XCUIElementTypeOther/XCUIElementTypeTextField`);
    }
    return $(
      '//android.view.View[contains(@content-desc,"Pengajuan Pinjaman")]/following-sibling::android.view.View/android.widget.EditText'
    );
  }

  static async setTenorField(month) {
    let selector;
    let waitSelector;
    if (driver.isIOS) {
      selector = await $(`//*[contains(@name,"${month} Bulan | ")]`);
      waitSelector = `//*[contains(@name," Bulan | ")]`;
    } else {
      selector = await $(`//*[contains(@content-desc,"${month} Bulan | ")]`);
      waitSelector = `//*[contains(@content-desc," Bulan | ")]`;
    }

    await $(waitSelector).waitForDisplayed();
    const checkSelector = await selector.isDisplayed();
    if (!checkSelector) {
      await this.tapTenorField();
      await (await this.tenorOption(month)).click();
    }
  }

  static async tapTenorField() {
    let selector;
    if (driver.isIOS) {
      selector = await $(
        '//*[contains(@name,"Pengajuan Pinjaman")]/following-sibling::XCUIElementTypeOther/XCUIElementTypeOther[contains(@name,"Tenor")]'
      );
    } else {
      selector = await $(
        '//android.view.View[contains(@content-desc,"Pengajuan Pinjaman")]/following-sibling::android.view.View[contains(@content-desc,"Tenor")]'
      );
    }
    await tapByElementField(selector, 0.8);
  }

  static viewTenorOption(month) {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"${month} Bulan")]`);
    }
    return $(`//android.view.View[contains(@content-desc,"${month} Bulan")]`);
  }

  static tenorOption(month) {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"${month} Bulan")]`);
    }
    return $(`//android.widget.ImageView[contains(@content-desc,"${month} Bulan")]`);
  }

  static async setBpkbOwnership(value) {
    let selectorField;
    let selectorOption;
    if (driver.isIOS) {
      selectorField = $('//*[@name="Status Kepemilikan BPKB\nPilih Status Kepemilikan BPKB"]');
      selectorOption = $(`//*[@name="${value}"]`);
    } else {
      selectorField = $('//android.view.View[contains(@hint,"Status Kepemilikan BPKB")]');
      selectorOption = $(`//android.view.View[@content-desc="${value}"]`);
    }
    await Gestures.checkIfDisplayedWithSwipeUp(await selectorField);
    await selectorField.click();
    await selectorOption.click();
  }

  static async setBpkbPosition(value) {
    let selectorField;
    let selectorOption;
    if (driver.isIOS) {
      selectorField = $('//*[contains(@name,"Keberadaan BPKB")]');
      selectorOption = $(`//*[@name="${value}"]`);
    } else {
      selectorField = $('//android.view.View[contains(@hint,"Keberadaan BPKB")]');
      selectorOption = $(`//android.view.View[@content-desc="${value}"]`);
    }
    await Gestures.checkIfDisplayedWithSwipeUp(await selectorField);
    await selectorField.click();
    await selectorOption.click();
  }

  static async setStnkStatus(value) {
    let selectorField;
    let selectorOption;
    if (driver.isIOS) {
      selectorField = $('//*[contains(@name,"Status STNK")]');
      selectorOption = $(`//*[@name="${value}"]`);
    } else {
      selectorField = $('//android.view.View[contains(@hint,"Status STNK")]');
      selectorOption = $(`//android.view.View[@content-desc="${value}"]`);
    }
    await Gestures.checkIfDisplayedWithSwipeUp(await selectorField);
    await selectorField.click();
    await selectorOption.click();
  }

  static async setVehicleTax(value) {
    let selectorField;
    let selectorOption;
    if (driver.isIOS) {
      selectorField = $('//*[contains(@name,"Pajak Kendaraan")]');
      selectorOption = $(`//*[@name="${value}"]`);
    } else {
      selectorField = $('//android.view.View[contains(@hint,"Pajak Kendaraan")]');
      selectorOption = $(`//android.view.View[@content-desc="${value}"]`);
    }
    await Gestures.checkIfDisplayedWithSwipeUp(await selectorField);
    await selectorField.click();
    await selectorOption.click();
  }

  static licensePlateNumber() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeTextField[contains(@name,"No. Plat Kendaraan")]`);
    }
    return $('//android.widget.EditText[contains(@hint,"No. Plat Kendaraan")]');
  }

  static clearLicensePlateNumber() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeOther[contains(@name,"No. Plat Kendaraan")]/XCUIElementTypeOther');
    }
    return $('//android.view.View[contains(@content-desc,"No. Plat Kendaraan")]/android.view.View');
  }

  static lanjutButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Lanjut"]`);
    }
    return $('//android.view.View[@content-desc="Lanjut"][@clickable="true"]');
  }

  static helpButton() {
    if (driver.isIOS) {
      return $('//*[@name="Form Pengajuan"]/following-sibling::*[1]');
    }
    return $('//*[@content-desc="Form Pengajuan"]/following-sibling::*[1]');
  }

  static callUsNowButton() {
    return $('~Hubungi Kami Sekarang]');
  }

  static updateVehicleButton() {
    if (driver.isIOS) {
      return $('//*[contains(@name,"Informasi Kendaraan")]');
    }
    return $('//*[contains(@content-desc,"Informasi Kendaraan")]');
  }
}
