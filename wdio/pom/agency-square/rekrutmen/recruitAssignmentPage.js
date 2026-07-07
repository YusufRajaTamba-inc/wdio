import * as find from 'appium-flutter-finder';

export default class recruitAssignmentPage {
  static progressTarget() {
    return find.byValueKey('progress_bar_target');
  }
  static buttonRekrut() {
    return find.byText('Rekrut Agent Baru');
  }
  static titleInfoAgent() {
    return find.byText('Informasi Agent');
  }
  static fieldNamaAgent() {
    return find.byValueKey('name_field');
  }
  static closeButton() {
    return find.byValueKey('close_button');
  }
  static phoneNumber() {
    //  return find.byValueKey('phone_number_field');
    return driver.$('//android.widget.ScrollView/android.widget.EditText[1]');
    //  return find.byText('Nomor telepon agent');
  }
  static occupationField() {
    return find.byValueKey('occupation_field');
  }
  static selectPosition() {
    return find.byText('Karyawan');
  }
  static industryField() {
    return find.byValueKey('industry_field');
  }
  static pilihBidangUsaha() {
    return find.byText('Asuransi');
  }
  static workPositionField() {
    return find.byValueKey('work_position_field');
  }
  static pilihJabatan() {
    return find.byText('Kepala Bagian');
  }
  static notesField() {
    return find.byValueKey('notes_field');
  }
  static selectRecruitmenType(type) {
    return find.byText(type);
  }
  static guidelineButton() {
    return find.byValueKey('upload_guideline_button');
  }
  static layoutPetunjukAmbilFoto() {
    return find.byText('Petunjuk Ambil Foto');
  }
  static areaField() {
    return find.byValueKey('area_field');
  }
  static mediaField() {
    return find.byValueKey('media_field');
  }
  static selectMedia() {
    return find.byText('TikTok');
  }
  static searchBar() {
    return find.byValueKey('search_bar');
  }
  static gagalMengambilData() {
    return find.byText('Gagal mengambil data');
  }
  static ambilFoto() {
    return find.byValueKey('upload_image_field');
  }
  static shutterButton() {
    return driver.$('//android.widget.ImageView[@content-desc="Shutter"]');
  }
  static buttonDone() {
    return driver.$('//android.widget.ImageButton[@content-desc="Done"]');
  }
  static lanjutPreview() {
    return driver.$('//android.widget.Button[@content-desc="Lanjut"]');
  }
  static buttonLanjut() {
    return find.byText('Lanjut');
  }
  //native
  static container() {
    return driver.$('//android.widget.LinearLayout[@resource-id="com.android.permissioncontroller:id/content_container"]');
  }
  static buttonAllowContact() {
    return driver.$('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
  }
  static buttonDenyContact() {
    return driver.$('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
  }
  static selectLocation() {
    // return driver.$('//android.view.View[@content-desc="Babakan, Setu, Tangerang Selatan"]');
    return find.byValueKey('area_item_0');
  }
  static buttonSimpan() {
    return find.byText('Simpan & Bagikan');
  }
  static buttonBagikan() {
    return find.byText('Selesai & Bagikan');
  }
  static contenPage() {
    return driver.$('//android.widget.Button[@resource-id="android:id/chooser_copy_button"]');
  }
  static selectFotoLocal() {
    return driver.$('(//android.widget.ImageView[@resource-id="com.google.android.documentsui:id/icon_thumb"])[1]');
  }
  static buttonOK() {
    return find.byText('OK');
  }
}
