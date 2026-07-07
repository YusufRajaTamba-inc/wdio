export default class VehicleInformationFormPage {
  static brandSearchField() {
    if (driver.isIOS) {
      return $(`//*[@name="Cari merek"]`);
    }
    return $('//android.view.View[@content-desc="Pilih Merek Kendaraan"]/following-sibling::android.widget.EditText[1]');
  }

  static brandOption(value) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeImage[@name="${value.toUpperCase()}"]`);
    }
    return $(`//android.widget.ImageView[@content-desc="${value.toUpperCase()}"]`);
  }

  static modelSearchField() {
    if (driver.isIOS) {
      return $(`//*[@name="Cari model"]`);
    }
    return $('//android.view.View[@content-desc="Pilih Model Kendaraan"]/following-sibling::android.widget.EditText[1]');
  }

  static modelOption(value) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="${value.toUpperCase()}"]`);
    }
    return $(`//android.view.View[@content-desc="${value.toUpperCase()}"]`);
  }

  static typeSearchField() {
    if (driver.isIOS) {
      return $(`//*[@name="Cari tipe"]`);
    }
    return $('//android.view.View[@content-desc="Pilih Tipe Kendaraan"]/following-sibling::android.widget.EditText[1]');
  }

  static typeOption(value) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="${value.toUpperCase()}"]`);
    }
    return $(`//android.view.View[@content-desc="${value.toUpperCase()}"]`);
  }

  static yearOption(value) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="${value.toUpperCase()}"]`);
    }
    return $(`//android.view.View[@content-desc="${value.toUpperCase()}"]`);
  }

  static lanjutButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Lanjut"]`);
    }
    return $('//android.view.View[@content-desc="Lanjut"]');
  }

  static async vehicleTab(value) {
    const tabSelectors = {
      model: {
        ios: '//*[contains(@name,"Model")]',
        android: '//android.widget.ScrollView/android.view.View[3]'
      },
      variant: {
        ios: '//*[contains(@name,"Variant")]',
        android: '//android.widget.ScrollView/android.view.View[4]'
      },
      year: {
        ios: '//*[contains(@name,"Tahun")]',
        android: '//android.widget.ScrollView/android.view.View[5]'
      }
    };

    const platform = driver.isIOS ? 'ios' : 'android';
    if (tabSelectors[value]) {
      return $(tabSelectors[value][platform]);
    }
    return null;
  }
}
