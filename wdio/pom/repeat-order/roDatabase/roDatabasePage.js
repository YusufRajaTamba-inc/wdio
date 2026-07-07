import * as find from 'appium-flutter-finder';

export default class roDatabasePage {
  static menuRoDatabase() {
    return find.byValueKey('ro_database_menu');
  }

  static headerRoDatabase() {
    return find.byText('RO DATABASE');
  }
}
