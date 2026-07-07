import * as find from 'appium-flutter-finder';

export default class kpiIncentif {
  static programnField() {
    return find.byValueKey('program_field');
  }
  static selectProgram() {
    return find.byText('Regular');
  }
  static typeField() {
    return find.byValueKey('type_field');
  }
  static selectType() {
    return find.byText('Non Project');
  }
  static periodField() {
    return find.byValueKey('period_field');
  }
  static selectPeriod() {
    const monthNames = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember'
    ];
    const now = new Date();
    const month = monthNames[now.getMonth()];
    const year = now.getFullYear();
    return find.byText(`${month} ${year}`);
  }
  static buttonDownload() {
    return find.byText('Download');
  }
  static checkWarningText() {
    return find.byText(
      'Pastikan Anda memiliki aplikasi untuk mengakses file Excel, seperti aplikasi spreadsheet. Jika belum, silakan unduh salah satunya dari store aplikasi.'
    );
  }
  static errorPopUp() {
    return find.byText('Data KPI & Insetif tidak tersedia');
  }
}
