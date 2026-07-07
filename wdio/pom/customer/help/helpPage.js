export default class HelpPage {
  static seeMoreFaq() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="FAQ"]/following-sibling::XCUIElementTypeStaticText[@name="Lihat Semua"]`);
    }

    return $(`//android.view.View[@content-desc="FAQ"]/following-sibling::android.view.View[contains(@content-desc,"Lihat Semua")]`);
  }

  static searchFaqField() {
    if (driver.isIOS) {
      return $(`~Ketik disini untuk mencari`);
    }

    return $(`//android.widget.EditText[@hint="Ketik disini untuk mencari"]`);
  }

  static faqList(keyword) {
    if (driver.isIOS) {
      return $$(
        `//XCUIElementTypeStaticText[@name="Hasil Pencarian"]/following-sibling::XCUIElementTypeOther//*[contains(@name,"${keyword}")]`
      );
    }

    return $$(
      `//android.view.View[@content-desc="Hasil Pencarian"]/following-sibling::android.view.View//*[contains(@content-desc,"${keyword}")]`
    );
  }
}
