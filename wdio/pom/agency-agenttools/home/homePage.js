import * as find from 'appium-flutter-finder';

export default class homePage {
  static switchToNativeContext() {
    return driver.switchContext('NATIVE_APP');
  }
  static switchToFlutterContext() {
    return driver.switchContext('FLUTTER');
  }
  static buttonLogin() {
    return find.byText('Masuk');
  }
  static buttonLoginForReset() {
    return driver.$('//android.widget.Button[@content-desc="btn_login"]');
  }
  static accountMenu() {
    return driver.$('//android.widget.ImageView[@content-desc="Akun"]');
  }
}
