export default class BranchPage {
  static searchBranchField() {
    if (driver.isIOS) {
      return $(`~Cari Cabang di Kota Anda`);
    }

    return $(`//android.widget.EditText[@hint="Cari Cabang di Kota Anda"]`);
  }

  static getBranchListByKeyword(keyword) {
    if (driver.isIOS) {
      return $(
        `//XCUIElementTypeStaticText[@name="Hasil Pencarian"]/following-sibling::XCUIElementTypeOther//*[contains(@name,"${keyword}")]`
      );
    }

    return $(
      `//android.view.View[@content-desc="Hasil Pencarian"]/following-sibling::android.view.View//android.view.View[contains(@content-desc,"${keyword}")]`
    );
  }
}
