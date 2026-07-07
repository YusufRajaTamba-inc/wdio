import * as find from 'appium-flutter-finder';

export default class loginPage {
  static switchToNativeContext() {
    return driver.switchContext('NATIVE_APP');
  }
  static switchToFlutterContext() {
    return driver.switchContext('FLUTTER');
  }
  static fieldPhoneNumber() {
    return driver.$('//android.widget.EditText');
  }
  static buttonSendVerifikasi() {
    return driver.$('//android.widget.Button[@content-desc="verificationButton"]');
  }
  static pageTitle() {
    return find.byText('Verfikasi');
  }
  static fieldOTP() {
    return find.byValueKey('otpInputField');
  }
}
