export default class KTPInformationPage {
  static nikField() {
    if (driver.isIOS) {
      return $(
        `//XCUIElementTypeStaticText[@name="NIK"]/following-sibling::XCUIElementTypeTextField[@name="Masukkan NIK"] | //XCUIElementTypeStaticText[@name="NIK"]/following-sibling::XCUIElementTypeOther[1]/XCUIElementTypeTextField`
      );
    }
    return $(
      '//android.view.View[@content-desc="NIK"]/following-sibling::android.widget.EditText | //android.view.View[@content-desc="NIK"]/following-sibling::android.view.View[1]/android.widget.EditText'
    );
  }

  static fullnameField() {
    if (driver.isIOS) {
      return $(
        `//XCUIElementTypeStaticText[@name="Nama Lengkap"]/following-sibling::XCUIElementTypeTextField[@name="Masukkan Nama Lengkap"] | //XCUIElementTypeStaticText[@name="Nama Lengkap"]/following-sibling::XCUIElementTypeOther[1]/XCUIElementTypeTextField`
      );
    }
    return $(
      '//android.view.View[@content-desc="Nama Lengkap"]/following-sibling::android.widget.EditText | //android.view.View[@content-desc="Nama Lengkap"]/following-sibling::android.view.View[1]/android.widget.EditText'
    );
  }
  static birthPlaceField() {
    if (driver.isIOS) {
      return $(
        `//XCUIElementTypeStaticText[@name="Tempat Lahir"]/following-sibling::XCUIElementTypeTextField[@name="Masukkan Tempat Lahir"] | //XCUIElementTypeStaticText[@name="Tempat Lahir"]/following-sibling::XCUIElementTypeOther[1]/XCUIElementTypeTextField`
      );
    }
    return $(
      '//android.view.View[@content-desc="Tempat Lahir"]/following-sibling::android.widget.EditText | //android.view.View[@content-desc="Tempat Lahir"]/following-sibling::android.view.View[1]/android.widget.EditText'
    );
  }

  static birthDateField() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Tanggal Lahir"]`);
    }
    return $('//android.view.View[@content-desc="Tanggal Lahir"]');
  }

  static genderField() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Jenis Kelamin"]/following-sibling::XCUIElementTypeOther[1]`);
    }
    return $('//android.view.View[@content-desc="Jenis Kelamin"]/following-sibling::android.view.View[1]');
  }

  static addressKTPField() {
    if (driver.isIOS) {
      return $(
        `//*[@name="Alamat Lengkap"]/following-sibling::XCUIElementTypeOther[1]/XCUIElementTypeTextField | //*[@name="Masukkan Alamat Lengkap"]`
      );
    }
    return $(
      '//android.view.View[@content-desc="Alamat Lengkap"]/following-sibling::android.widget.EditText | //android.view.View[@content-desc="(Sesuai KTP)"]/following-sibling::android.view.View[1]/android.widget.EditText'
    );
  }

  static rtField() {
    if (driver.isIOS) {
      return $(
        `//XCUIElementTypeOther[@name="RT"]/following-sibling::XCUIElementTypeTextField | //XCUIElementTypeTextField[contains(@name,"RT")]`
      );
    }
    return $('//android.view.View[@content-desc="RT"]/android.widget.EditText | //android.widget.EditText[contains(@hint, "RT")]');
  }

  static rwField() {
    if (driver.isIOS) {
      return $(
        `//XCUIElementTypeOther[@name="RW"]/following-sibling::XCUIElementTypeTextField | //XCUIElementTypeTextField[contains(@name,"RW")]`
      );
    }
    return $('//android.view.View[@content-desc="RW"]/android.widget.EditText | //android.widget.EditText[contains(@hint, "RW")]');
  }

  static regionalAddressField() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeStaticText[@name="Kelurahan/ Kecamatan"]/following-sibling::XCUIElementTypeOther');
    }
    return $('//android.view.View[contains(@content-desc,"Kelurahan/ Kecamatan")]/following-sibling::android.view.View[2]');
  }

  static searchAddressField() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeTextField[@name="Cari kelurahan atau kecamatan"]`);
    }
    return $('//android.widget.EditText[@hint="Cari kelurahan atau kecamatan"]');
  }

  static firstSearchValueAddressField() {
    if (driver.isIOS) {
      return $(
        '//XCUIElementTypeStaticText[@name="Hasil Pencarian"]/following-sibling::XCUIElementTypeOther//XCUIElementTypeStaticText[1]'
      );
    }
    return $('//android.view.View[@content-desc="Hasil Pencarian"]/following-sibling::android.view.View/*/android.view.View[1]');
  }

  static simpanButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Simpan"]`);
    }
    return $('//android.view.View[@content-desc="Simpan"]');
  }

  static lanjutButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Lanjut"]`);
    }
    return $('//android.view.View[@content-desc="Lanjut"]');
  }

  static nantiButton() {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="Nanti Saja"]`);
    }
    return $('//android.view.View[@content-desc="Nanti Saja"]');
  }
}
