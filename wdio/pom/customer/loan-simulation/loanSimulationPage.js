import { tapByElementField } from '@e2e/digital-customer/commonAction';

export default class LoanSimulationPage {
  static assetField() {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"Pinjaman Berjaminan BPKB")]/following-sibling::*[contains(@name,"Cari alamat dan kendaraan Anda")]`);
    }
    return $(
      `//android.widget.ImageView[contains(@content-desc,"Pinjaman Berjaminan BPKB")]/*[contains(@hint,"Cari alamat dan kendaraan Anda")]`
    );
  }
  static loanAmountField() {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"Pinjaman Berjaminan BPKB")]/following-sibling::XCUIElementTypeTextField`);
    }
    return $(
      `//android.widget.ImageView[contains(@content-desc,"Pinjaman Berjaminan BPKB")]/android.widget.EditText | //android.widget.ImageView[contains(@hint,"Pinjaman Berjamin")]/android.widget.EditText`
    );
  }

  static infoLabel() {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"Pinjaman Berjaminan BPKB")]/following-sibling::XCUIElementTypeOther[1]`);
    }
    return $(`//android.widget.ImageView[contains(@content-desc,"Pinjaman Berjaminan BPKB")]/android.view.View[3]`);
  }

  static getFieldValueByFieldName(sectionName, fieldName) {
    if (driver.isIOS) {
      return $(`//*[@name="${sectionName}"]/following-sibling::*[@name="${fieldName}"]/following-sibling::*[1]`);
    }
    return $(
      `//*[@content-desc="${sectionName}"]/following-sibling::*[@content-desc="${fieldName}"][1]/following-sibling::android.view.View[1]`
    );
  }

  static async setTenorField(month) {
    let selector;
    let waitSelector;
    if (driver.isIOS) {
      selector = `//*[contains(@name,"${month} Bulan | ")]`;
      waitSelector = `//*[contains(@name," Bulan | ")]`;
    } else {
      selector = `//*[contains(@content-desc,"${month} Bulan | ")]`;
      waitSelector = `//*[contains(@content-desc," Bulan | ")]`;
    }
    await $(waitSelector).waitForDisplayed();
    const checkSelector = await $(selector).isDisplayed();

    if (!checkSelector) {
      await this.tapTenorField();
      await (await this.tenorOption(month)).click();
    }
  }

  static async tapTenorField() {
    let selector;
    if (driver.isIOS) {
      selector = await $('//*[contains(@name," Bulan | ")]');
    } else {
      selector = await $('//*[contains(@content-desc," Bulan | ")]');
    }
    await tapByElementField(selector, 0.8);
  }

  static tenorOption(month) {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"${month} Bulan")]`);
    }
    return $(`//android.widget.ImageView[contains(@content-desc,"${month} Bulan")]`);
  }
}
