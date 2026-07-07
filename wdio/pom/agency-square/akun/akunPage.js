import * as find from 'appium-flutter-finder';

export default class akunPage {
  static akunName(akun) {
    return find.byText(akun);
  }
  static profileSaya() {
    return find.byText('Profil Saya');
  }
  static checkDataProfile(data) {
    return find.byText(data);
  }
  static pusatBantuan() {
    return find.byText('Pusat Bantuan');
  }
  static myAgent() {
    return find.byValueKey('My Agents');
  }
}

// module.exports = new homePage();
