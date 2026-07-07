export default class NotificationPage {
  static iconNotification() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[contains(@label, 'Selamat Datang')]/following-sibling::XCUIElementTypeOther[1]`);
    }

    return $(`//android.view.View[contains(@content-desc, "Selamat Datang")]/following-sibling::android.view.View[1]`);
  }
}
