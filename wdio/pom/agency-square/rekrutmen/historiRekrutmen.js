import * as find from 'appium-flutter-finder';

export default class historiRekrutmen {
  static buttonFilter() {
    return find.byText('Filter');
  }
  static buttonStatus(status) {
    return find.byText(status);
  }
  static monthFIeld() {
    return find.byValueKey('month_field');
  }
  static buttonTipeRekrutmen(tipeRekrutmen) {
    return find.byText(tipeRekrutmen);
  }
  static buttonReset() {
    return find.byText('Reset');
  }
  static buttonTerapkan() {
    return find.byText('Terapkan');
  }
  static selectBulan(bulan) {
    return find.byText(bulan);
  }
  static buttonPilih() {
    return find.byText('Pilih');
  }
  static checkId(id) {
    return find.byValueKey(`recruit_${id}`);
  }
  static checkName(id, name) {
    return find.descendant({
      of: find.byValueKey(`recruit_${id}`),
      matching: find.byText(name)
    });
  }
  static checkData(data) {
    return find.byText(data);
  }
}
