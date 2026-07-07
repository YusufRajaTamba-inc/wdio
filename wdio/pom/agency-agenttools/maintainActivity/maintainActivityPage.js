import * as find from 'appium-flutter-finder';

export default class maintainActivityPage {
  static switchToNativeContext() {
    return driver.switchContext('NATIVE_APP');
  }
  static switchToFlutterContext() {
    return driver.switchContext('FLUTTER');
  }
  static ratingAlertIcon() {
    return $(`//*[@resource-id="alertIcon"]`);
  }
  static ratingAlertTitle() {
    return $(`//*[@resource-id="alertTitle"]`);
  }
  static ratingAlertMessage() {
    return $(`//*[@resource-id="alertValue"]`);
  }
  static maintainList() {
    return $$(`//*[@resource-id="maintainActivityItem"]`);
  }
  static beriRatingButton() {
    return driver.$('//android.widget.Button[contains(@content-desc, "Beri") and contains(@content-desc, "Rating")]');
  }
  static ratingMax() {
    return driver.$('//android.widget.ScrollView/android.view.View[6]');
  }
  static ratingTextButton(value) {
    return find.byText(`${value}`);
  }
  static fieldRatingNotes() {
    return driver.$('//android.widget.EditText');
  }
  static submitPenilaianButton() {
    return driver.$('//android.widget.Button[contains(@content-desc, "Kirim") and contains(@content-desc, "Penilaian")]');
  }
  static openDetailRatingButton() {
    return driver.$(
      '//android.widget.Button[contains(@content-desc, "Buka") and contains(@content-desc, "Rincian") and contains(@content-desc, "Penilaian")]'
    );
  }
  static okButton() {
    return driver.$('//android.widget.Button[@content-desc="OK"]');
  }
}
