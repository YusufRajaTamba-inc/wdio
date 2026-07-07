import * as find from 'appium-flutter-finder';

export default class agentTarget {
  static switchToNativeContext() {
    return driver.switchContext('NATIVE_APP');
  }

  static switchToFlutterContext() {
    return driver.switchContext('FLUTTER');
  }

  static ubahTargerButton() {
    return driver.$('//android.widget.ImageView[contains(@content-desc, "Ubah") and contains(@content-desc, "Target")]');
  }

  static ubahTargetFormTitle() {
    return driver.$('//android.view.View[contains(@content-desc, "Ubah") and contains(@content-desc, "Target")]');
  }

  static targetAmoutFormTittle() {
    return $(`//*[@resource-id="targetAmountField"]`);
  }

  static targetAmountField(amount) {
    return driver.$(`//android.widget.EditText[@text="${amount}"]`);
  }

  static targetAmountFieldNoValue() {
    return driver.$(`//android.widget.EditText]`);
  }

  static maksimalkanButton() {
    return driver.$('//android.widget.Button[@content-desc="Maksimalkan"]');
  }

  static minPencairan(amount) {
    return driver.$(`//android.view.View[@content-desc="Minimal Rp ${amount}"]`);
  }

  static maxPencairan(amount) {
    return driver.$(`//android.view.View[@content-desc="Maximal Rp ${amount}"]`);
  }

  static simpanButton() {
    return driver.$('//android.widget.Button[@content-desc="Simpan"]');
  }

  static notesUbahTarget() {
    return find.byText('Target minimal yang tertera merupakan target batas bawah Level berikutnya.');
  }

  static notesTargetBanner() {
    return find.byText('Target tidak bersifat mengikat. Target hanya bisa diubah pada tanggal 1-5 di bulan berjalan');
  }

  static defaultVehicleTypeButton() {
    return driver.$('//android.widget.Button[@content-desc="Mobil"]');
  }

  static selectTypeMobil() {
    return $(`//*[@resource-id="mobilSelect"]`);
  }

  static selectTypeMotor() {
    return $(`//*[@resource-id="motorSelect"]`);
  }
}
