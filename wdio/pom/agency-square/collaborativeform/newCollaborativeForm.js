import * as find from 'appium-flutter-finder';

export default class newCollaborativeForm {
  static selectVehicle() {
    return find.byValueKey('conventVehicleSelectionField');
  }
  static fieldSearchVehicle() {
    return find.byValueKey('field_search_kendaraan');
  }
  static fieldSearch() {
    return driver.$('//android.widget.EditText');
  }
  static selectMerkKendaraan() {
    return find.byValueKey('item_merk_2');
  }
  static selectYear() {
    return find.byText('2016');
  }
  static clickUbah() {
    return find.byValueKey('model_changes_button');
  }
  static buttonLanjut() {
    return find.byText('Lanjutkan');
  }
  static buttonTitleField() {
    return find.byText('Detail Informasi Kendaraan');
  }
  static fieldBPKBOwnership() {
    return find.byValueKey('bpkbOwnership');
  }
  static fieldbpkbAvailability() {
    return find.byValueKey('bpkbAvailability');
  }
  static fieldtaxStatusField() {
    return find.byValueKey('taxStatusField');
  }
  static selectOwnerShip() {
    return find.byText('Bukan Atas Nama Sendiri/Pasangan');
  }
  static selectbpkbAvailability() {
    return find.byText('Tersedia (On Hand)');
  }
  static selectTaxStatus() {
    return find.byText('Pajak Mati 1 Tahun');
  }
  static fieldcustomerAge() {
    return find.byValueKey('customerAge');
  }
  static selectcustomerAge() {
    return find.byText('< 50 Tahun');
  }
  static buttonKirim() {
    return find.byText('Kirim');
  }
  static buttonBagikan() {
    return find.byText('Bagikan');
  }
  static buttonLihatDaftarProspek() {
    return find.byText('Lihat Daftar Prospek');
  }
}
