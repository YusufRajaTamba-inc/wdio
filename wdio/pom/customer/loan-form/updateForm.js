export default class UpdateForm {
  static saveButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Simpan"]`);
    }
    return $('//android.view.View[@content-desc="Simpan"]');
  }

  static phoneNumber() {
    if (driver.isIOS) {
      return $(`//*[@name="No. Handphone"]/following-sibling::XCUIElementTypeOther[1]/XCUIElementTypeTextField`);
    }
    return $('//*[@content-desc="No. Handphone"]/following-sibling::*[1]');
  }

  static educationField() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Pendidikan Terakhir"]/following-sibling::*[1]`);
    }
    return $('//*[@content-desc="Pendidikan Terakhir"]/following-sibling::*[1]');
  }

  static selectEducationalBottomSheet(value) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="${value}"]`);
    }
    return $(
      `//android.view.View[@content-desc="Pilih Pendidikan Terakhir"]/following-sibling::android.view.View[2]/android.view.View/android.view.View[@content-desc="${value}"]`
    );
  }

  static clearField(section) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="${section}"]/following-sibling::*[1]/XCUIElementTypeOther[2]`);
    }
    return $(`//*[@content-desc="${section}"]/following-sibling::*[1]/android.view.View`);
  }

  static personalInformationField(section) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="${section}"]/following-sibling::XCUIElementTypeTextField`);
    }
    return $(`//*[@content-desc="${section}"]/following-sibling::android.widget.EditText`);
  }

  static incomeField(section) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="${section}"]/following-sibling::XCUIElementTypeTextField`);
    }
    return $(`//*[@content-desc="${section}"]/following-sibling::android.widget.EditText`);
  }

  static workField() {
    if (driver.isIOS) {
      return $(`//*[@name="Pekerjaan"]/following-sibling::XCUIElementTypeOther[1]`);
    }
    return $('//android.view.View[@content-desc="Pekerjaan"]/following-sibling::android.view.View[1]');
  }

  static lengthOfWorkField() {
    if (driver.isIOS) {
      return $(`//*[@name="Lama Bekerja"]/following-sibling::XCUIElementTypeOther[1]`);
    }
    return $('//android.view.View[@content-desc="Lama Bekerja"]/following-sibling::android.view.View[1]');
  }

  static homeOwnershipField() {
    if (driver.isIOS) {
      return $(`//*[@name="Status Tempat Tinggal"]/following-sibling::XCUIElementTypeOther[1]`);
    }
    return $('//android.view.View[@content-desc="Status Tempat Tinggal"]/following-sibling::android.view.View[1]');
  }

  static RTRWField(type) {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"${type}")]`);
    }
    return $(`//*[contains(@content-desc,"${type}")]/android.widget.EditText`);
  }

  static clearRTRWField(type) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeOther[@name="${type}"]/following-sibling::XCUIElementTypeOther`);
    }
    return $(`//*[contains(@content-desc,"${type}")]/android.view.View`);
  }

  static domicileAddressField() {
    if (driver.isIOS) {
      return $(`//*[@name="Kelurahan/ Kecamatan"]/following-sibling::*`);
    }
    return $(`//*[@content-desc="Alamat Tempat Tinggal"]/following-sibling::android.view.View`);
  }

  static searchAddressField() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeTextField[@name="Cari kelurahan atau kecamatan"]`);
    }
    return $('//android.widget.EditText[@hint="Cari kelurahan atau kecamatan"]');
  }

  static firstSearchValueAddressField() {
    if (driver.isIOS) {
      return $(
        `//XCUIElementTypeStaticText[@name="Hasil Pencarian"]/following-sibling::XCUIElementTypeOther//XCUIElementTypeStaticText[1]`
      );
    }
    return $('//android.view.View[@content-desc="Hasil Pencarian"]/following-sibling::android.view.View/*/android.view.View[1]');
  }
}
