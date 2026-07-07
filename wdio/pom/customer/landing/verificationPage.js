export default class VerificationPage {
  static noHpField() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeTextField');
    }
    return $('//android.widget.EditText');
  }

  static sendVerificationButton() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeStaticText[@name="Kirim Verifikasi"]');
    }
    return $('//android.view.View[@content-desc="Kirim Verifikasi"]');
  }

  static smsButton() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeStaticText[contains(@name,"Kirim OTP via SMS")]');
    }
    return $('//android.view.View[contains(@content-desc,"Kirim OTP via SMS")]');
  }

  static waButton() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeImage[contains(@name,"Whatsapp")]');
    }
    return $('//android.widget.ImageView[contains(@content-desc,"Whatsapp")]');
  }

  static otpField() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeTextField[contains(@name,"")]');
    }
    return $('//android.widget.EditText[contains(@hint,"")]');
  }

  static clearPhoneNumberButton() {
    if (driver.isIOS) {
      return $('//*[contains(@name,"+62")]/following-sibling::*[2]');
    }
    return $('//*[contains(@content-desc,"+62")]/*[2]');
  }
}
