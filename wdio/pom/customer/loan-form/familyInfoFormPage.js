export default class FamilyInfoFormPage {
  static marriageStatusField() {
    if (driver.isIOS) {
      return $(`//*[@name="Status Pernikahan Pemohon"]/following-sibling::XCUIElementTypeOther[1]`);
    }
    return $('//android.view.View[@content-desc="Status Pernikahan Pemohon"]/following-sibling::android.view.View[1]');
  }

  static totalApplicantDependentField() {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"Jumlah Tanggungan Pemohon")]/following-sibling::XCUIElementTypeTextField[1]`);
    }
    return $('//android.view.View[contains(@content-desc,"Jumlah Tanggungan Pemohon")]/following-sibling::android.widget.EditText[1]');
  }

  static spousePhoneNumberField() {
    if (driver.isIOS) {
      return $(`//*[@name="No. Handphone Pasangan"]/following-sibling::XCUIElementTypeTextField[1]`);
    }
    return $('//android.view.View[@content-desc="No. Handphone Pasangan"]/following-sibling::android.widget.EditText[1]');
  }

  static lanjutButton() {
    if (driver.isIOS) {
      return $(`//*[@name="Lanjut"]`);
    }
    return $('//android.view.View[@content-desc="Lanjut"]');
  }
}
