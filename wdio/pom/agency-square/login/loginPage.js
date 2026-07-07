import * as find from 'appium-flutter-finder';

export default class loginPage {
  static switchToNativeContext() {
    return driver.switchContext('NATIVE_APP');
  }
  static switchToFlutterContext() {
    return driver.switchContext('FLUTTER');
  }
  static buttonLogin() {
    return find.byText('Login');
  }
  static fieldUsername() {
    return driver.$(
      '//android.webkit.WebView[@text="SPV Cockpit - BFI Finance"]/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View[2]/android.widget.EditText'
    );
  }
  static fieldPassword() {
    return driver.$(
      '//android.webkit.WebView[@text="SPV Cockpit - BFI Finance"]/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View[4]/android.widget.EditText'
    );
  }
  static buttonLoginKeycloak() {
    return driver.$('//android.widget.Button[@text="Login"]');
  }
  static buttonWarningUpdate() {
    return find.byText('Ingatkan Saya Nanti');
  }
}
