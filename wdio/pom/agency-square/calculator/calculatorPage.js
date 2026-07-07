import * as find from 'appium-flutter-finder';

export default class calculatorPage {
  static fieldMerek() {
    return find.byValueKey('brandField');
  }
  static listVehicle(merek) {
    return find.byText(`${merek}`);
    //DAIHATSU
  }
  static fieldModel() {
    return find.byValueKey('modelField');
    //AYLA (2013 - 2023)
  }
  static fieldTipe() {
    return find.byValueKey('variantField');
    //DAIHATSU AYLA D 1.0 AT
  }
  static fieldTahun() {
    return find.byValueKey('yearField');
    //CupertinoPicker
  }
  static buttonPilih() {
    return find.byText('Pilih');
  }
  static buttonNamaSendiri() {
    return find.byText('Atas Nama Sendiri/Pasangan');
  }
  static buttonNamaLain() {
    return find.byText('Bukan Atas Nama Sendiri/Pasangan');
  }
  static buttonUsiaUnder50() {
    return find.byText('< 50 Tahun');
  }
  static buttonUsiaOver50() {
    return find.byText('>= 50 Tahun');
  }
  static fieldDomisili() {
    return find.byValueKey('locationField');
  }
  static fieldSearchDomisili() {
    return find.byType('BfiSearchBar');
  }
  static listDomisili(subDistrictCode) {
    return find.byValueKey(`address_${subDistrictCode}`);
  }
  static buttonLanjut() {
    return find.byText('Lanjut');
  }
  static titleHasil() {
    return find.byText('Hasil Hitung');
  }
}
