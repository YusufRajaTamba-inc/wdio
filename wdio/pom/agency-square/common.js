import * as find from 'appium-flutter-finder';

export default class globalKey {
  static fieldSearchBar() {
    return find.byValueKey('search_bar');
  }
  static agentList(marketingId) {
    return find.byValueKey(`agent_${marketingId}`);
  }
  static buttonLanjut() {
    return find.byText('Lanjut');
  }
  static buttonClose() {
    return find.byValueKey('close_button');
  }
  static buttonNotesField() {
    return find.byValueKey('notes_field');
  }
  static allowAccesLocation() {
    return driver.$('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_foreground_only_button"]');
  }
  static tabBar(tabBar) {
    return find.byText(`${tabBar}`);
  }
  static async back() {
    await driver.switchContext('NATIVE_APP');
    await driver.back();
    await driver.switchContext('FLUTTER');
  }
}
