import * as find from 'appium-flutter-finder';

export default class AreaPotensial {
  static cityPotensial(idCity) {
    return find.byValueKey(`city_${idCity}`);
  }
  static baRekrut() {
    return find.byValueKey('first_meet');
  }
  static baRegister() {
    return find.byValueKey('registered');
  }
  static baAktif() {
    return find.byValueKey('ba_prospect');
  }
  static baProduktif() {
    return find.byValueKey('ba_productive');
  }
}
