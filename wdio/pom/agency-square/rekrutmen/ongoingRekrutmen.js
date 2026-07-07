import * as find from 'appium-flutter-finder';

export default class ongoingRekrutmen {
  static buttonFieldSearch() {
    return driver.$('//android.widget.ScrollView/android.widget.ImageView[1]');
  }
  static buttonAgentList(recruitId) {
    return find.byValueKey(`recruit_${recruitId}`);
  }
  static buttonBagikan() {
    return find.byText('BfiIcon');
  }
  static tapView() {
    return driver.$('//android.widget.ScrollView[@resource-id="android:id/contentPanel"]');
  }
}
