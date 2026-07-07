import * as find from 'appium-flutter-finder';

export default class loungePage {
  static switchToNativeContext() {
    return driver.switchContext('NATIVE_APP');
  }
  static switchToFlutterContext() {
    return driver.switchContext('FLUTTER');
  }
  static profilePhoto() {
    return find.byValueKey('profilePhoto');
  }
  static agencyNewsSectionTitle() {
    return find.byText('Agency News');
  }
  static buttonCalculator() {
    return find.byValueKey('calculator');
  }
  static pengajuanAgentCount(value) {
    return $(`//*[@resource-id="countPengajuankonsumenLabel" and @content-desc="${value}"]`);
  }
  static pengajuanKonsumenCount(value) {
    return $(`//*[@resource-id="countPengajuankonsumenLabel" and @content-desc="${value}"]`);
  }
  static surveyCount(value) {
    return $(`//*[@resource-id="countSurveiLabel" and @content-desc="${value}"]`);
  }
  static statusPersetujuanCount(value) {
    return $(`//*[@resource-id="countPersetujuanLabel" and @content-desc="${value}"]`);
  }
  static pencairanCount(value) {
    return $(`//*[@resource-id="countPencairanLabel" and @content-desc="${value}"]`);
  }
  static rejectCount(value) {
    return $(`//*[@resource-id="countDitolakLabel" and @content-desc="${value}"]`);
  }
  static goliveCount(value) {
    return $(`//*[@resource-id="countPencairanberhasilLabel" and @content-desc="${value}"]`);
  }
  static approvalProcessCount(value) {
    return $(`//*[@resource-id="countProsespersetujuanLabel" and @content-desc="${value}"]`);
  }
  static currentMonth(month) {
    return driver.$(`//android.view.View[@content-desc="${month}"]`);
  }
  static goDaftarProspekButton() {
    return driver.$('//android.widget.ImageView[contains(@content-desc, "Daftar") and contains(@content-desc, "Prospek")]');
  }
  static goTargetPerformaMenu() {
    return $(`//*[@resource-id="gotoTargetPerformaButton"]`);
  }
  static lihatSemuaButton() {
    return find.byText('Lihat Semua');
  }
  static agencyNewsImage() {
    return driver.$('//android.view.View[@resource-id="agencyNewsImage"]/android.view.View/android.view.View/android.widget.ImageView[1]');
  }
  static agencyNewsPagination(count) {
    return driver.$(`//android.view.View[@resource-id="newsDotPagination"]/android.view.View[${count}]`);
  }
  static kelengkapanAkunPopUpBtn() {
    return find.byText('Lanjutkan');
  }
  static kelengkapanImageIcon() {
    return driver.$('//android.widget.ImageView');
  }
  static kelengkapanPopUpTittle() {
    return find.byText('Kelengkapan Data Pribadi');
  }
  static kelengkapanPopUpMessage() {
    return find.byText('Mengacu pada ketentuan Agency BFI Finance, mohon lengkapi data informasi pribadi Anda.');
  }
}
