export default class LoanTracking {
  static loanItemTab() {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"Pengajuan pinjaman Anda sebesar")][1]`);
    }

    return $(`(//*[contains(@content-desc,"Pengajuan pinjaman Anda sebesar")])[1]`);
  }

  static loanItemPage(status) {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"Pengajuan pinjaman Anda sebesar") and contains(@name,"${status}")]`);
    }
    return $(`//*[contains(@content-desc,"Pengajuan pinjaman Anda sebesar") and contains(@content-desc,"${status}")]`);
  }

  static submissionSuccessProgressBar() {
    return $(`~Pengajuan Diterima`);
  }

  static dataValidationProgressBar() {
    return $(`~Validasi Data`);
  }

  static approvedProgressBar() {
    return $(`~Persetujuan Pinjaman`);
  }

  static goLiveProgressBar() {
    return $(`~Dana Berhasil Dicairkan`);
  }
}
