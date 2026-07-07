import * as find from 'appium-flutter-finder';

export class collaborativeFormStepOne {
  static checkDataStepOne(data) {
    return find.byText(data);
  }
  static editButton() {
    return find.byValueKey('edit_button');
  }
  static lanjutButton() {
    return find.byValueKey('continue_button');
  }
  static checkInformasiKendaraan(dataPlatKendaraan) {
    return find.byText(dataPlatKendaraan);
  }
  static brandField() {
    return find.byValueKey('brandField0');
  }
  static modelField() {
    return find.byValueKey('modelField0');
  }
  static variantField() {
    return find.byValueKey('variantField0');
  }
  static yearField() {
    return find.byValueKey('yearField0');
  }
  static taxStatus() {
    return find.byValueKey('taxStatus0');
  }
  static kendaraanAtasNama() {
    return find.byText('Atas Nama Sendiri/Pasangan');
  }
  static keberadaanBPKB() {
    return find.byText('Tersedia (On Hand)');
  }
  static usiaKonsumen() {
    return find.byText('< 50 Tahun');
  }
  static selectBrand(selectBrand) {
    return find.byText(selectBrand);
  }
  static selectMerk(selectMerk) {
    return find.byText(selectMerk);
  }
  static selectModel(selectModel) {
    return find.byText(selectModel);
  }
  static selectType(selectType) {
    return find.byText(selectType);
  }
  static selectYear(selectYear) {
    return find.byText(selectYear);
  }
  static buttonLanjut() {
    return find.byText('Lanjutkan');
  }
}

export class collaborativeFormStepThree {
  static maksimalPembiayaan(maksimalPembiayaan) {
    return find.byText(maksimalPembiayaan);
  }
  static checkOTR(checkOTR) {
    return find.byText(checkOTR);
  }
  static loanField() {
    return find.byValueKey('loan_amount_field_0');
  }
  static packageField() {
    return find.byValueKey('package_field_0');
  }
  static tenorField() {
    return find.byValueKey('tenure_field_0');
  }
  static insuranceField() {
    return find.byValueKey('insurance_field_0');
  }
  static buttonLanjut() {
    return find.byText('Lanjut');
  }
  static buttonSimpan() {
    return find.byText('Simpan');
  }
}
