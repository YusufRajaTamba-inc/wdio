import * as find from 'appium-flutter-finder';

export default class BranchAcitivty {
  static buttonBranchAcitivty() {
    return find.byText('Branch Activity');
  }
  static pagePenilaian() {
    return find.byText('Penilaian');
  }
  static pageJoinVisit() {
    return find.byText('Join Visit');
  }
  static buttonLihatSemua() {
    return find.byText('Lihat Semua');
  }
  static checkdata(data) {
    return find.byText(data);
  }
  static checkdataSkillRekrutmen(average) {
    return find.descendant({
      of: find.byText('Rekrutmen'),
      matching: find.byText(average)
    });
  }
  static checkdataKnowledgeMaintain(average) {
    return find.descendant({
      of: find.byText('Maintain'),
      matching: find.byText(average)
    });
  }
  static checkDataJoinVisitNilai(id, nilai) {
    return find.descendant({
      of: find.byValueKey(`report_${id}`),
      matching: find.byText(nilai)
    });
  }
  static checkDataJoinVisitUlasan(id, ulasan) {
    return find.descendant({
      of: find.byValueKey(`report_${id}`),
      matching: find.byText(ulasan)
    });
  }
  static checkDataJoinVisitTanggal(id, tanggal) {
    return find.descendant({
      of: find.byValueKey(`report_${id}`),
      matching: find.byText(tanggal)
    });
  }
}
