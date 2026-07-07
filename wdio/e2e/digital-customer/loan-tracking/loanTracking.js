import { When, Then } from '@wdio/cucumber-framework';
import ComponentPage from '@pom/customer/componentPage';
import LoanTracking from '@pom/customer/loan-tracking/loanTracking';
import Gestures from '@support/Gestures';
import AppiumHelper from '@support/AppiumHelper';

Then('guest user access loan tracking', async function () {
  const guestLoanElement = {
    title: 'Masuk Untuk Melihat Pengajuan',
    subtitle: 'Untuk dapat melihat Status Pengajuan, masuk dengan No. Handphone',
    content: 'Informasi Pengajuan hanya tersedia untuk Produk Jaminan BPKB Mobil & Motor'
  };

  await expect(await ComponentPage.elementByDesc(guestLoanElement.title)).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc(guestLoanElement.subtitle)).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc(guestLoanElement.content)).toBeDisplayed();
});

Then(/^loan tracking (tab|page) displayed loan tracking list$/, async function (type) {
  const emptyLoanElement = {
    noApplication: 'Belum Ada Pengajuan',
    startLoan: 'Mulai ajukan pinjaman untuk penuhi keperluan Anda',
    productAvailability: 'Saat ini hanya tersedia untuk Produk Jaminan BPKB Mobil & Motor',
    applyNow: 'Ajukan Sekarang'
  };

  const loanTrackingElement = {
    tenor: 'Bulan',
    amount: 'Rp',
    installment: '/bulan'
  };

  if (type === 'page') {
    await expect(await ComponentPage.elementByDesc('Sedang Berlangsung')).toBeDisplayed();
  }

  const hasActiveLoans = await ComponentPage.elementByDesc(loanTrackingElement.installment).isDisplayed({ timeout: 5000 });

  if (hasActiveLoans) {
    // Show active loan details
    await expect(await ComponentPage.elementByDesc(loanTrackingElement.tenor)).toBeDisplayed();
    await expect(await ComponentPage.elementByDesc(loanTrackingElement.amount)).toBeDisplayed();
    await expect(await ComponentPage.elementByDesc(loanTrackingElement.installment)).toBeDisplayed();
  } else {
    // Show empty state
    await expect(await ComponentPage.elementByDesc(emptyLoanElement.noApplication)).toBeDisplayed();
    await expect(await ComponentPage.elementByDesc(emptyLoanElement.startLoan)).toBeDisplayed();
    await expect(await ComponentPage.elementByDesc(emptyLoanElement.productAvailability)).toBeDisplayed();
    await expect(await ComponentPage.elementByDesc(emptyLoanElement.applyNow)).toBeDisplayed();
  }
});

When('I tap a loan on submission tab', async function () {
  await expect(await LoanTracking.loanItemTab()).toBeDisplayed({ timeout: 1000 });
  await LoanTracking.loanItemTab().click();
});

When('I tap loan item with status: {string} on submission page', async function (status) {
  await AppiumHelper.sleep(5000);
  await Gestures.checkIfDisplayedWithSwipeUp(await LoanTracking.loanItemPage(status), 0.85, 20, 0);
  await LoanTracking.loanItemPage(status).click();
});

Then('page should display loan tracking detail: {string}', async function (status) {
  const progressBars = ['submissionSuccess', 'dataValidation', 'approved', 'goLive'];

  if (status !== 'Expired' && status !== 'Cancel') {
    for (const bar of progressBars) {
      await expect(await LoanTracking[`${bar}ProgressBar`]()).toBeDisplayed();
    }
  }

  let loanAmount;
  if (status === 'Disbursed') {
    loanAmount = 'Dana Dicairkan';
  } else if (status === 'Approved' || status === 'Go Live') {
    loanAmount = 'Dana Disetujui';
  } else {
    loanAmount = 'Estimasi Dana Diterima';
  }

  Gestures.swipeUp();

  const detaiTrackingElement = {
    loanInformation: 'Informasi Pinjaman',
    licensePlate: 'No. Plat',
    loanAmount: loanAmount,
    tenor: 'Tenor',
    installment: 'Angsuran',
    totalAdminFee: 'Total Biaya Admin',
    totalInsurance: 'Total Asuransi',
    ntfAmount: 'Jumlah Pinjaman*',
    loanDisclaimer: '*Jumlah Pinjaman adalah Dana yang dicairkan dan biaya lainya (asuransi, provisi, admin).'
  };

  const loanDetailElements = [
    'loanInformation',
    'licensePlate',
    'loanAmount',
    'tenor',
    'installment',
    'totalAdminFee',
    'totalInsurance',
    'ntfAmount',
    'loanDisclaimer'
  ];

  for (const element of loanDetailElements) {
    await expect(await ComponentPage.elementByDesc(detaiTrackingElement[element])).toBeDisplayed();
  }

  const submissionSuccessElement = {
    status: 'Pengajuan Anda Sudah Diterima',
    description: 'Mohon tunggu, kami sedang memeriksa pengajuan pinjaman Anda.',
    loanEstimateDisclaimer: 'Informasi pinjaman bersifat pengajuan, perubahan dapat terjadi setelah proses analisa dan verifikasi pinjaman'
  };

  const underManualReviewElement = {
    status: 'Pengajuan Dalam Proses Verifikasi',
    description: 'Pastikan No. Handphone Anda aktif dan bisa dihubungi oleh Verifikator BFI Finance untuk proses validasi data.'
  };

  const preApprovedElement = {
    status: 'Selamat! Pengajuan Anda Lolos Persetujuan Awal',
    description: 'Persiapkan aset dan dokumen pendukung untuk proses verifikasi selanjutnya.'
  };

  const dataValidationElement = {
    requiredDocument: 'Dokumen yang perlu disiapkan',
    vehicleOwnership: 'BPKB Asli',
    identity: 'KTP Asli Pemohon & Pasangan',
    familyCard: 'Fotokopi Kartu Keluarga',
    homeOwnership: 'Bukti Kepemilikan Rumah/ Tempat Tinggal',
    STNK: 'Fotokopi STNK & Pajak Kendaraan',
    bankAccount: 'No. Rekening Bank',
    spouseSignature: 'Dibutuhkan tanda tangan pasangan'
  };

  const approvedElement = {
    status: 'Selamat Pinjaman Anda Disetujui!',
    description: 'Pastikan Informasi Pinjaman Anda sesuai dan telah menyelesaikan kelengkapan untuk proses pencairan dana.'
  };

  const goLiveElement = {
    status: 'Pencairan dalam Proses',
    description: 'Dana sedang dalam pencairan dan akan diproses pada hari dan jam kerja'
  };

  const rejectedElement = {
    status: 'Maaf, Pengajuan Anda Ditolak',
    description: 'Saat ini pengajuan pinjaman anda belum memenuhi persyaratan.'
  };

  const expiredElement = {
    status: 'Pengajuan Pinjaman Kedaluwarsa',
    description:
      'Saat ini pengajuan anda melewati batas waktu permohonan yang telah ditentukan, ajukan kembali pengajuan pinjaman untuk penuhi kebutuhan anda.'
  };

  const cancelElement = {
    status: 'Pengajuan Pinjaman Dibatalkan',
    description: 'Saat ini kami harus membatalkan pengajuan pinjaman anda, ajukan kembali pinjaman untuk penuhi segala kebutuhan anda.'
  };

  const disburedElement = {
    status: 'Selamat Dana Berhasil Dicairkan!',
    description: 'Dana berhasil dicairkan ke rekening yang Anda daftarkan. Silakan cek mutasi rekening Anda',
    contractNumber: 'No. Kontrak:',
    firstDueDate: 'Tanggal jatuh tempo pertama:',
    disbursementDisclaimer: 'Khusus pencairan diatas tanggal 25 sampai dengan tanggal 1, akan diberlakukan perubahan jatuh tempo'
  };

  const expectElementToBeDisplayed = async (descriptor) => {
    await expect(await ComponentPage.elementByDesc(descriptor)).toBeDisplayed();
  };

  async function validateRequiredDocuments() {
    const documents = [
      dataValidationElement.requiredDocument,
      dataValidationElement.vehicleOwnership,
      dataValidationElement.identity,
      dataValidationElement.familyCard,
      dataValidationElement.homeOwnership,
      dataValidationElement.STNK,
      dataValidationElement.bankAccount,
      dataValidationElement.spouseSignature
    ];

    for (const doc of documents) {
      await expectElementToBeDisplayed(doc);
    }
  }

  switch (status) {
    case 'Submission Success':
      await expectElementToBeDisplayed(submissionSuccessElement.status);
      await expectElementToBeDisplayed(submissionSuccessElement.description);
      break;
    case 'Data Validation':
      Gestures.swipeDown();
      if (await ComponentPage.elementByDesc(underManualReviewElement.status).isDisplayed()) {
        await expectElementToBeDisplayed(underManualReviewElement.description);
      } else {
        await expectElementToBeDisplayed(preApprovedElement.status);
        await expectElementToBeDisplayed(preApprovedElement.description);
      }
      await validateRequiredDocuments();
      break;
    case 'Approved':
      await expectElementToBeDisplayed(approvedElement.status);
      await expectElementToBeDisplayed(approvedElement.description);
      break;
    case 'Go Live':
      await expectElementToBeDisplayed(goLiveElement.status);
      await expectElementToBeDisplayed(goLiveElement.description);
      break;
    case 'Disbursed':
      await expectElementToBeDisplayed(disburedElement.status);
      await expectElementToBeDisplayed(disburedElement.description);
      await expectElementToBeDisplayed(disburedElement.contractNumber);
      await expectElementToBeDisplayed(disburedElement.firstDueDate);
      await expectElementToBeDisplayed(disburedElement.disbursementDisclaimer);
      break;
    case 'Expired':
      await expectElementToBeDisplayed(expiredElement.status);
      await expectElementToBeDisplayed(expiredElement.description);
      break;
    case 'Cancel':
      await expectElementToBeDisplayed(cancelElement.status);
      await expectElementToBeDisplayed(cancelElement.description);
      break;
    case 'Rejected':
      await expectElementToBeDisplayed(rejectedElement.status);
      await expectElementToBeDisplayed(rejectedElement.description);
      break;
    default:
      throw new Error(`Invalid status: ${status}`);
  }
});
