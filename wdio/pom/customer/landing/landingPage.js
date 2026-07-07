export default class LandingPage {
  static noHpField() {
    if (driver.isIOS) {
      return $(
        '//XCUIElementTypeStaticText[@name="Masuk atau daftar dengan no. handphone"]/following-sibling::XCUIElementTypeOther[contains(@name,"+62")]'
      );
    }
    return $('//android.view.View[@content-desc="Masuk atau daftar dengan no. handphone"]/following-sibling::android.view.View[1]');
  }

  static loginButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Masuk atau Daftar"]`);
    }
    return $('//android.view.View[@content-desc="Masuk atau Daftar"]');
  }

  static clearPhoneNumberButton() {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"+62")]/following-sibling::*[2]`);
    }
    return $('//android.view.View[@content-desc="No. Handphone+62"]/android.view.View');
  }

  static tncBottomSheetButton() {
    if (driver.isIOS) {
      return $(`//*[@name="Setuju"]`);
    }

    return $('//android.view.View[@content-desc="Setuju"]');
  }

  static guestButton() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeStaticText[@name="Lanjutkan sebagai Tamu"]');
    }
    return $('//android.view.View[@content-desc="Lanjutkan sebagai Tamu"]');
  }

  static loginOrRegistButton() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeStaticText[@name="Daftar/Masuk"]');
    }
    return $('//android.view.View[@content-desc="Daftar/Masuk"]');
  }
}
