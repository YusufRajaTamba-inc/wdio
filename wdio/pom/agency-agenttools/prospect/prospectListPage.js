import * as find from 'appium-flutter-finder';

export default class prospectPage {
  static switchToNativeContext() {
    return driver.switchContext('NATIVE_APP');
  }
  static switchToFlutterContext() {
    return driver.switchContext('FLUTTER');
  }
  static filterChipsButton() {
    return find.byText('Filter');
  }
  static filterButton(type) {
    return find.byText(`${type}`);
  }
  static filterByDate(date) {
    return driver.$(`//android.view.View[@text="${date}"]`);
  }
  static tampilkanHasilButton() {
    return driver.$('//android.widget.Button[contains(@content-desc, "Tampilkan") and contains(@content-desc, "Hasil")]');
  }
  static selectDate(date) {
    return driver.$(`//android.widget.Button[@content-desc="${date}"]`);
  }
  static confirmDate() {
    return driver.$(`//android.widget.Button[@content-desc="OKE"]`);
  }
  static backButtonProspectPage() {
    return driver.$(
      `//android.widget.FrameLayout[@resource-id="android:id/content"]/android.widget.FrameLayout/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View[1]/android.widget.ImageView`
    );
  }
  static datePickerNextMonthButton() {
    return driver.$(
      `//android.widget.FrameLayout[@resource-id="android:id/content"]/android.widget.FrameLayout/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.widget.Button[3]`
    );
  }
  static firstResendLinkBtn(count) {
    return driver.$(
      `//android.widget.ImageView[contains(@content-desc, "Kirim") and contains(@content-desc, "Ulang") and contains(@content-desc, "Link")][${count}]`
    );
  }
  static resendLinkPageTitle() {
    return $(`//*[@resource-id="resendLinkPageTittle"]`);
  }
  static customerNameField() {
    return $(`//*[@resource-id="customerNameField"]`);
  }
  static phoneNumberField() {
    return $(`//*[@resource-id="phoneNumberField"]`);
  }
  static confirmPhoneText() {
    return $(`//*[@resource-id="confirmPhoneText"]`);
  }
  static changeNumberBtn() {
    return driver.$(`//android.widget.Button[contains(@content-desc, "Ubah") and contains(@content-desc, "Nomor")]`);
  }
  static newNumberField() {
    // return $(`//*[@resource-id="newPhoneField"]`);
    return find.byValueKey('newPhoneField').indexOf(0);
  }
  static resendLinkNotes() {
    return find.byText('Pastikan nomor handphone aktif dan bisa menerima pesan melalui SMS atau Whatsapp.');
  }
  static copyBtn() {
    return find.byText('Copy');
  }
  static updateAndSentBtn() {
    return find.byText('Update & Kirim Link');
  }
  static linkUrlField() {
    return $(`//*[@resource-id="linkUrlField"]`);
  }
}
