export default class LoanStepInfo {
  static tncChecklist() {
    if (driver.isIOS) {
      return $(`//*[@name="Saya mengakui telah membaca dan menyetujui Syarat & Ketentuan untuk proses pengajuan pinjaman."]`);
    }
    return $(
      `//android.view.View[@content-desc="Saya mengakui telah membaca dan menyetujui Syarat & Ketentuan untuk proses pengajuan pinjaman."]`
    );
  }

  static closeTncBottomSheet() {
    if (driver.isIOS) {
      return $(`//*[@name="Syarat & Ketentuan"]/following-sibling::*[1]`);
    }
    return $(`//*[@content-desc="Syarat & Ketentuan"]/following-sibling::*[1]`);
  }
}
