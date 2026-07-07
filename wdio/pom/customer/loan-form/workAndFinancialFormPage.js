export default class WorkAndFinancialFormPage {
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

  static monthlyIncomeField() {
    if (driver.isIOS) {
      return $(`//*[@name="Pendapatan Pribadi per Bulan"]/following-sibling::XCUIElementTypeTextField[1]`);
    }
    return $('//android.view.View[@content-desc="Pendapatan Pribadi per Bulan"]/following-sibling::android.widget.EditText[1]');
  }

  static homeOwnershipField() {
    if (driver.isIOS) {
      return $(`//*[@name="Status Tempat Tinggal"]/following-sibling::XCUIElementTypeOther[1]`);
    }
    return $('//android.view.View[@content-desc="Status Tempat Tinggal"]/following-sibling::android.view.View[1]');
  }

  static lanjutButton() {
    if (driver.isIOS) {
      return $(`//*[@name="Lanjut"]`);
    }
    return $('//android.view.View[@content-desc="Lanjut"]');
  }
}
