import * as find from 'appium-flutter-finder';

export default class logoutPage {
  static switchToNativeContext() {
    return driver.switchContext('NATIVE_APP');
  }
  static switchToFlutterContext() {
    return driver.switchContext('FLUTTER');
  }
  static logoutMenu() {
    return driver.$('//android.widget.ImageView[@content-desc="Keluar"]');
  }
  static logoutKonfirmasiBtn() {
    return find.byText('Ya, Keluar dari aplikasi');
  }
}
