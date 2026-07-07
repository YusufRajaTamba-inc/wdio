export default class IdentityVerificationFormPage {
  static ktpCompleteButton() {
    if (driver.isIOS) {
      return $(`(//XCUIElementTypeStaticText[@name="Lengkapi"])[1]`);
    }
    return $('(//android.view.View[@content-desc="Lengkapi"])[1]');
  }

  static takeKtpPhotoButton() {
    if (driver.isIOS) {
      return $(`//*[@name="Ambil Foto KTP"]`);
    }
    return $('//android.view.View[@content-desc="Ambil Foto KTP"]');
  }

  static retakePhotoButton() {
    return $('~Foto Ulang');
  }

  static captureCameraKTPButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[contains(@name,"Pastikan seluruh bagian KTP")]/following-sibling::XCUIElementTypeImage[1]`);
    }
    return $('//android.view.View[contains(@content-desc,"Pastikan seluruh bagian KTP")]/following-sibling::android.widget.ImageView[1]');
  }

  static choosePhotoButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Gunakan Foto"]`);
    }
    return $('//android.view.View[@content-desc="Gunakan Foto"]');
  }

  static selfieCompleteButton() {
    if (driver.isIOS) {
      return $(`(//XCUIElementTypeStaticText[@name="Lengkapi"])[1]`);
    }
    return $('(//android.view.View[@content-desc="Lengkapi"])[1]');
  }

  static ktpSpouseCompleteButton() {
    if (driver.isIOS) {
      return $(`(//XCUIElementTypeStaticText[@name="Lengkapi"])[1]`);
    }
    return $('(//android.view.View[@content-desc="Lengkapi"])[1]');
  }

  static openCameraButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Buka Kamera"]`);
    }
    return $('//android.view.View[@content-desc="Buka Kamera"]');
  }

  static takeSelfiePhotoButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Ambil Foto Wajah"]`);
    }
    return $('//android.view.View[@content-desc="Ambil Foto Wajah"]');
  }

  static captureCameraSelfieButton() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeStaticText[contains(@name,"Pastikan keseluruhan wajah")]/following-sibling::XCUIElementTypeImage[1]');
    }
    return $('//android.view.View[contains(@content-desc,"Pastikan keseluruhan wajah")]/following-sibling::android.widget.ImageView[1]');
  }

  static nantiButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Nanti Saja"]`);
    }
    return $('//android.view.View[@content-desc="Nanti Saja"]');
  }

  static lanjutButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Lanjut"]`);
    }
    return $('//android.view.View[@content-desc="Lanjut"]');
  }
}
