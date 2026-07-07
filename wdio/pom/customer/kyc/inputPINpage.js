export default class InputPINpage {
  static inputPIN(pin) {
    if (driver.isIOS) {
      return $(`//*[@name="PIN"]/following-sibling::XCUIElementTypeStaticText[@name="${pin}"]`);
    }
    return $(`//android.view.View[@content-desc="PIN"]/following-sibling::android.view.View[@content-desc="${pin}"]`);
  }

  static skipProfilePreferenceButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Lewati"]`);
    }
    return $(`//android.view.View[@content-desc="Lewati"]`);
  }

  static kycLaterButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Nanti Saja"]`);
    }
    return $(`//android.view.View[@content-desc="Nanti Saja"]`);
  }

  static kycNowButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Mulai"]`);
    }
    return $(`//android.view.View[@content-desc="Mulai"]`);
  }
}
