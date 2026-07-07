import * as find from 'appium-flutter-finder';

export default class directReport {
  static reportMenu() {
    return find.byText('Visit Report');
  }
  static noAgent() {
    return find.byText('Belum ada agent dipilih');
  }
  static addAgent() {
    return find.byText('Tambahkan Agent');
  }
  static selectAgent(marketingId) {
    return find.byText(`agent_${marketingId}`);
  }
  static buttonStatusVisit(status) {
    return find.byText(`${status}`);
  }
  static buttonVisitType(VisitType) {
    return find.byText(`${VisitType}`);
  }
  static buttonActivityField() {
    return find.byValueKey('activity_field');
  }
  static buttonActivityList(list) {
    return find.byText(`${list}`);
  }
  static buttonLihatPetunjuk() {
    return find.byText('Lihat Petunjuk');
  }
  static buttonTakePhoto() {
    return find.byText('Ambil Foto');
  }
  static buttonCamera() {
    return driver.$('//android.widget.ImageView[@content-desc="Shutter"]');
  }
  static buttonCameraDone() {
    return driver.$('//android.widget.ImageButton[@content-desc="Done"]');
  }
  static buttonLanjut() {
    return driver.$('//android.widget.Button[@content-desc="Lanjut"]');
  }
  static buttonBuatLaporan() {
    return find.byText('Buat Laporan');
  }
}
