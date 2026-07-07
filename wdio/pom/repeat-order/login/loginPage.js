import * as find from 'appium-flutter-finder';

export default class loginPage {
  static switchToNativeContext() {
    return driver.switchContext('NATIVE_APP');
  }

  static switchToFlutterContext() {
    return driver.switchContext('FLUTTER');
  }

  static buttonLoginKeycloak() {
    return driver.$('//android.widget.Button[@content-desc="Login"]');
  }

  static fieldUsername() {
    return driver.$(
      '//android.widget.FrameLayout[@resource-id="android:id/content"]/android.widget.FrameLayout/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View/android.widget.EditText'
    );
  }

  static fieldPassword() {
    return driver.$(
      '//android.widget.FrameLayout[@resource-id="android:id/content"]/android.widget.FrameLayout/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View[8]/android.widget.EditText'
    );
  }

  static allowAccess() {
    return driver.$('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
  }

  static allowLocation() {
    return find.byText('Saya Mengerti');
  }

  static allowLocation2() {
    return driver.$('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_foreground_only_button"]');
  }

  static menuPanduan() {
    return find.byValueKey('guide_menu');
  }
}
