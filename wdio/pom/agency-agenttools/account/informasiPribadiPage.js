import * as find from 'appium-flutter-finder';

export default class informasiPribadiPage {
  static switchToNativeContext() {
    return driver.switchContext('NATIVE_APP');
  }

  static switchToFlutterContext() {
    return driver.switchContext('FLUTTER');
  }

  static ubahInfoPribadiErrorMsg(message) {
    return find.byText(`${message}`);
  }

  static ubahBtn() {
    return driver.$(
      '//android.widget.Button[contains(@content-desc, "Ubah") and contains(@content-desc, "Informasi") and contains(@content-desc, "Pribadi")]'
    );
  }

  static bidangUsahaTittle() {
    return driver.$('//android.view.View[contains(@content-desc, "Bidang") and contains(@content-desc, "Usaha")]');
  }

  static simpanBtn() {
    return driver.$('//android.widget.Button[@content-desc="Simpan"]');
  }
}
