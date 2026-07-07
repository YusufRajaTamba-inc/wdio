import Gestures from '@support/Gestures';
import moment from 'moment';
import 'moment/locale/id'; // Import Indonesian locale

// Ensure moment uses the Indonesian locale
moment.locale('id');

export default class PersonalInformationFormPage {
  static fullnameField() {
    if (driver.isIOS) {
      const parentElement = '//XCUIElementTypeStaticText[@name="Nama Lengkap"]';
      return $(
        `${parentElement}//following-sibling::XCUIElementTypeTextField[@name="Masukkan Nama Lengkap"] | ${parentElement}//following-sibling::XCUIElementTypeOther/XCUIElementTypeTextField`
      );
    }
    return $('//android.view.View[@content-desc="Nama Lengkap"]/following-sibling::android.widget.EditText[1]');
  }

  static clearFullNameButton() {
    if (driver.isIOS) {
      return $('//*[@name="Nama Lengkap"]/following-sibling:: XCUIElementTypeOther/XCUIElementTypeOther[2]');
    }
    return $('//android.widget.ScrollView/android.view.View[5]/android.view.View');
  }

  static phoneNumberView(phoneNumber) {
    if (driver.isIOS) {
      return $(`//*[@name="Verifikator akan menghubungi Anda di\n${phoneNumber} untuk Proses Survei.\nPastikan Nomor Anda aktif."]`);
    }
    return $(`//*[@content-desc="Verifikator akan menghubungi Anda di\n${phoneNumber} untuk Proses Survei.\nPastikan Nomor Anda aktif."]`);
  }

  static phoneNumberField() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeTextField[contains(@name,"Masukkan No. Handphone")]');
    }
    return $('//android.view.View[@content-desc="No. Handphone"]/following-sibling::android.widget.EditText[1]');
  }

  static getLocationButton() {
    return $('~Gunakan lokasi saya saat ini');
  }

  static birtDateField() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeOther[@name="Pilih Tanggal Lahir"]');
    }
    return $('//android.view.View[@content-desc="Tanggal Lahir"]/following-sibling::android.view.View[1]');
  }

  static async setYear(date, maxScrolls = 30, amount = 0) {
    let searchElement;
    let yearWheel;
    let currentYear;

    if (driver.isIOS) {
      yearWheel = await $('//XCUIElementTypeOther[contains(@value, "19") or contains(@value, "20")][string-length(@value)=4]');
      currentYear = await yearWheel.getAttribute('value');
      searchElement = await $(`//XCUIElementTypeOther[@value="${date}"]`);
    } else {
      yearWheel = await $$('//android.widget.SeekBar')[2];
      if (!yearWheel) {
        throw new Error('Year picker not found');
      }
      currentYear = await yearWheel.getAttribute('content-desc');
      searchElement = await $(`//android.widget.SeekBar[@content-desc="${date}"]`);
    }

    if (!(await searchElement.isDisplayed()) && amount <= maxScrolls) {
      const location = await yearWheel.getLocation();
      const size = await yearWheel.getSize();

      const yearDiff = Math.abs(parseInt(currentYear) - parseInt(date));
      let swipeDistance, swipeDuration, pauseDuration;

      if (yearDiff > 20) {
        // Fast scroll for large gaps
        swipeDistance = 1;
        swipeDuration = 50;
        pauseDuration = 100;
      } else if (yearDiff > 10) {
        // Medium speed for medium gaps
        swipeDistance = 0.4;
        swipeDuration = 500;
        pauseDuration = 600;
      } else if (yearDiff > 5) {
        // Slower for smaller gaps
        swipeDistance = 0.3;
        swipeDuration = 600;
        pauseDuration = 700;
      } else {
        swipeDistance = 0.2;
        swipeDuration = 800;
        pauseDuration = 800;
      }

      const swipeStart = {
        x: location.x + size.width * 0.5,
        y: location.y + size.height * 0.5
      };

      const swipeEnd = {
        x: location.x + size.width * 0.5,
        y: location.y + size.height * (parseInt(currentYear) > parseInt(date) ? 0.5 + swipeDistance : 0.5 - swipeDistance)
      };

      await Gestures.swipe(swipeStart, swipeEnd, swipeDuration);
      await driver.pause(pauseDuration);
      await this.setYear(date, maxScrolls, amount + 1);
    } else if (amount > maxScrolls) {
      await expect(searchElement).toBeDisplayed({
        wait: 0,
        message: 'The element could not be found or is not visible.'
      });
    } else {
      await searchElement.click();
    }
  }

  static async setMonth(month, maxScrolls = 30, amount = 0) {
    let searchElement;
    let monthWheel;

    if (driver.isIOS) {
      const idMonths = [
        'Januari',
        'Februari',
        'Maret',
        'April',
        'Mei',
        'Juni',
        'Juli',
        'Agustus',
        'September',
        'Oktober',
        'November',
        'Desember'
      ];
      const monthSelector = idMonths.map((m) => `contains(@value, "${m}")`).join(' or ');

      monthWheel = await $(`//XCUIElementTypeOther[${monthSelector}]`);
      searchElement = await $(`//XCUIElementTypeOther[@value="${month}"]`);
    } else {
      monthWheel = await $$('//android.widget.SeekBar')[1];
      if (!monthWheel) {
        throw new Error('Month picker not found');
      }
      searchElement = await $(`//android.widget.SeekBar[@content-desc="${month}"]`);
    }

    if (!(await searchElement.isDisplayed()) && amount <= maxScrolls) {
      const location = await monthWheel.getLocation();
      const size = await monthWheel.getSize();

      const swipeDistance = 0.2;
      const swipeDuration = 800;
      const pauseDuration = 800;

      const swipeStart = {
        x: location.x + size.width * 0.5,
        y: location.y + size.height * 0.5
      };

      const swipeEnd = {
        x: location.x + size.width * 0.5,
        y: location.y + size.height * (0.5 + swipeDistance) // Always swipe up
      };

      await Gestures.swipe(swipeStart, swipeEnd, swipeDuration);
      await driver.pause(pauseDuration);
      await this.setMonth(month, maxScrolls, amount + 1);
    } else if (amount > maxScrolls) {
      await expect(searchElement).toBeDisplayed({
        wait: 0,
        message: 'The month element could not be found or is not visible.'
      });
    } else {
      await searchElement.click();
    }
  }

  static async setBirtDate(birthDateParams) {
    // Parse birth date in format DD-MM-YYYY
    const parsedDate = moment(birthDateParams, 'DD-MM-YYYY', 'id', true);
    const month = parsedDate.format('MMMM'); // Full month name
    const year = parsedDate.format('YYYY');
    const day = parsedDate.format('D'); // Using 'D' instead of 'DD' to avoid leading zeros
    await this.setYear(year);
    await this.setMonth(month);
    await this.setDay(day);
  }

  static educationField() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeStaticText[@name="Pendidikan Terakhir"]/following-sibling::XCUIElementTypeOther[1]');
    }
    return $('//android.view.View[@content-desc="Pendidikan Terakhir"]/following-sibling::android.view.View[1]');
  }

  static selectEducationalBottomSheet(value) {
    if (driver.isIOS) {
      return $(`//XCUIElementTypeStaticText[@name="${value}"]`);
    }
    return $(
      `//android.view.View[@content-desc="Pilih Pendidikan Terakhir"]/following-sibling::android.view.View[2]/android.view.View/android.view.View[@content-desc="${value}"]`
    );
  }

  static emailField() {
    if (driver.isIOS) {
      return $(`(//XCUIElementTypeStaticText[@name="Email"]/following-sibling::XCUIElementTypeTextField[1]
      |
      //XCUIElementTypeStaticText[@name="Email"]/following-sibling::XCUIElementTypeOther[1]//XCUIElementTypeTextField)`);
    }

    return $(`(
      //android.view.View[@content-desc="Email"]/following-sibling::android.widget.EditText[1]
      |
      //android.view.View[@content-desc="Email"]/following-sibling::android.view.View[1]//android.widget.EditText
    )`);
  }

  static fullAddressField() {
    if (driver.isIOS) {
      return $(`(//XCUIElementTypeStaticText[@name="Alamat Lengkap"]/following-sibling::XCUIElementTypeTextField[1]
      |
      //XCUIElementTypeStaticText[@name="Alamat Lengkap"]/following-sibling::XCUIElementTypeOther[1]//XCUIElementTypeTextField)`);
    }
    return $(`(
      //android.view.View[@content-desc="Alamat Lengkap"]/following-sibling::android.widget.EditText[1]
      |
      //android.view.View[@content-desc="Alamat Lengkap"]/following-sibling::android.view.View[1]//android.widget.EditText
    )`);
  }

  static rtField() {
    if (driver.isIOS) {
      return $(`(//XCUIElementTypeTextField[contains(@name,"RT")]
      |
      //XCUIElementTypeOther[@name="RT"]/following-sibling::XCUIElementTypeTextField[1])`);
    }
    return $('//android.view.View[contains(@content-desc,"RT")]/android.widget.EditText');
  }

  static rwField() {
    if (driver.isIOS) {
      return $(`(//XCUIElementTypeTextField[contains(@name,"RW")]
      |
      //XCUIElementTypeOther[@name="RW"]/following-sibling::XCUIElementTypeTextField[1])`);
    }
    return $('//android.view.View[contains(@content-desc,"RW")]/android.widget.EditText');
  }

  static regionalAddressField() {
    if (driver.isIOS) {
      return $('//*[@name="Kelurahan/ Kecamatan"]/following-sibling::*');
    }
    return $('//android.view.View[@content-desc="Kelurahan/ Kecamatan"]/following-sibling::android.view.View');
  }

  static searchAddressField() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeTextField[@name="Cari kelurahan atau kecamatan"]');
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

  static lanjutButton() {
    if (driver.isIOS) {
      return $('//XCUIElementTypeStaticText[@name="Lanjut"]');
    }
    return $('//android.view.View[@content-desc="Lanjut"]');
  }

  static async setDay(date, maxScrolls = 30, amount = 0) {
    let searchElement;
    let dayWheel;
    let currentDay;

    if (driver.isIOS) {
      dayWheel = await $(
        '//XCUIElementTypeOther[contains(@value, "19") or contains(@value, "20")][string-length(@value)=4]/preceding-sibling::*[2]'
      );
      currentDay = await dayWheel.getAttribute('value');
      searchElement = await $(`//XCUIElementTypeOther[@value="${date}"]`);
    } else {
      dayWheel = await $$('//android.widget.SeekBar')[0];
      if (!dayWheel) {
        throw new Error('Day picker not found');
      }
      currentDay = await dayWheel.getAttribute('content-desc');
      searchElement = await $(`//android.widget.SeekBar[@content-desc="${date}"]`);
    }

    if (!(await searchElement.isDisplayed()) && amount <= maxScrolls) {
      const location = await dayWheel.getLocation();
      const size = await dayWheel.getSize();

      const dayDiff = Math.abs(parseInt(currentDay) - parseInt(date));
      let swipeDistance, swipeDuration, pauseDuration;

      if (dayDiff > 15) {
        // Fast scroll for large gaps
        swipeDistance = 0.8;
        swipeDuration = 200;
        pauseDuration = 300;
      } else if (dayDiff > 7) {
        // Medium speed for medium gaps
        swipeDistance = 0.4;
        swipeDuration = 500;
        pauseDuration = 600;
      } else if (dayDiff > 3) {
        swipeDistance = 0.3;
        swipeDuration = 600;
        pauseDuration = 700;
      } else {
        swipeDistance = 0.2;
        swipeDuration = 800;
        pauseDuration = 800;
      }

      const swipeStart = {
        x: location.x + size.width * 0.5,
        y: location.y + size.height * 0.5
      };

      const swipeEnd = {
        x: location.x + size.width * 0.5,
        y: location.y + size.height * (parseInt(currentDay) > parseInt(date) ? 0.5 + swipeDistance : 0.5 - swipeDistance)
      };

      await Gestures.swipe(swipeStart, swipeEnd, swipeDuration);
      await driver.pause(pauseDuration);
      await this.setDay(date, maxScrolls, amount + 1);
    } else if (amount > maxScrolls) {
      await expect(searchElement).toBeDisplayed({
        wait: 0,
        message: 'The day element could not be found or is not visible.'
      });
    } else {
      await searchElement.click();
    }
  }

  static addressConfirmationResult() {
    if (driver.isIOS) {
      return $(
        '//XCUIElementTypeStaticText[following-sibling::XCUIElementTypeStaticText[@name="Apakah alamat tempat tinggal di bawah ini sudah sesuai?"]]'
      );
    }
    return $(
      '//android.view.View[@content-desc="Apakah alamat tempat tinggal di bawah ini sudah sesuai?"]/following-sibling::android.view.View/android.view.View'
    );
  }

  static addressConfirmationResultMultiple() {
    return $('~Kami menemukan beberapa hasil berdasarkan lokasi Anda, silakan pilih yang sesuai');
  }

  static addressSelected() {
    if (driver.isIOS) {
      return $('//*[contains(@name,"silakan pilih")]/following-sibling::XCUIElementTypeOther/*/*[1]');
    }
    return $('//*[contains(@content-desc,"silakan pilih")]/following-sibling::android.view.View/*/*[1]');
  }

  static multipleAddressConfirmationButton() {
    return $('~Lanjut');
  }

  static addressConfirmationButton() {
    return $('~Sesuai, Lanjut');
  }

  static searchAddressManualButton() {
    if (driver.isIOS) {
      return $('//*[contains(@name,"cari manual")]');
    }
    return $('//*[contains(@content-desc,"cari manual")]');
  }

  static headerBackButton() {
    if (driver.isIOS) {
      return $(`//*[contains(@label, 'Form Pengajuan')]/preceding-sibling::XCUIElementTypeOther[1]`);
    }
    return $(`//*[contains(@content-desc, "Form Pengajuan")]/preceding-sibling::android.view.View[1]`);
  }

  static keluarDariPengajuanButton() {
    if (driver.isIOS) {
      return $('//*[contains(@name,"Keluar dari Pengajuan")][2]');
    }
    return $('//*[contains(@content-desc,"Keluar dari Pengajuan")][2]');
  }
}
