import * as find from 'appium-flutter-finder';

export default class notification {
  static buttonAgency() {
    return find.byText('Agency');
  }
  static buttonAplikasi() {
    return find.byText('Aplikasi');
  }
  static cardNotification(id) {
    return find.byValueKey(`notification_${id}`);
  }
  static checkPage(title) {
    return find.byText(title);
  }
}
