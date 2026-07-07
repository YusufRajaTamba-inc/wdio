import PersonalInformationFormPage from '@pom/customer/loan-form/personalInformationFormPage';
import VehicleInformationFormPage from '@pom/customer/loan-form/vehicleInformationFormPage';
import LoanInformationFormPage from '@pom/customer/loan-form/loanInformationFormPage';
import UpdateForm from '@pom/customer/loan-form/updateForm';
import Gestures from '@support/Gestures';
import { When, Then, Given } from '@wdio/cucumber-framework';
import { tapByElementField, optionElement, formatPhoneNumber, formatCurrency, setDatePicker, formatTitleCase } from '../commonAction';
import WorkAndFinancialFormPage from '@pom/customer/loan-form/workAndFinancialFormPage';
import FamilyInfoFormPage from '@pom/customer/loan-form/familyInfoFormPage';
import IdentityVerificationFormPage from '@pom/customer/loan-form/identityVerificationFormPage';
import KTPInformationPage from '@pom/customer/loan-form/ktpInformationPage';
import ReviewApplicationForm from '@pom/customer/loan-form/reviewApplicationForm';
import { setCustomerByProductType, getCustomer, setCustomerByKey, updateCustomer } from '@fixtures/digital-customer/customer';
import ComponentPage from '@pom/customer/componentPage';
import Keyboard from '@support/Keyboard';
import LoanStepInfo from '@pom/customer/loan-step-info/loanStepInfo';
import LoanApi from '../../../api/bff/loanApi';
import RandomGenerator from '@support/RandomGenerator';
import LambdaFileUrl from '@fixtures/lambda/file.json';
import { LambdaHelper } from '@support/LambdaHelper';
import moment from 'moment';
import AppiumHelper from '@support/AppiumHelper';
let productType, state;

Given(/Get created "(2W|4W)" vehicle license number/, async function (type) {
  let customerData = getCustomer();
  if (!customerData) {
    setCustomerByProductType(type);
    customerData = getCustomer();
  }

  const loanApi = new LoanApi();
  const res = await loanApi.createLoan(`62${customerData.phoneNumber}`, {
    product: type,
    customerFullname: customerData.fullname,
    customerNik: customerData.nik,
    customerGender: customerData.gender,
    customerBirthDate: customerData.birthDate,
    customerBirthPlace: customerData.birthPlace,
    vehicleBrand: customerData.vehicleCode.brand,
    vehicleModel: customerData.vehicleCode.model,
    vehicleType: customerData.vehicleCode.type,
    vehicleYear: customerData.vehicleYear,
    vehiclePlateNumber: customerData.plateNumber,
    loanAmount: customerData.loanAmount,
    loanTenor: customerData.loanTenor
  });
  await expect(res.status).toContain('ONGOING_PROCESS');
  console.log('LOAN_CREATED', res);
});

When('I tap ajukan pinjaman button', async function () {
  await ComponentPage.elementByDesc('Ajukan Pinjaman').click();
});

When('I tap ajukan pinjaman button draft', async function () {
  await ComponentPage.elementByDesc('Ajukan Pinjaman').click();
  await draftCheck('Draft');
});

When('I tap ajukan ulang button', async function () {
  await ComponentPage.elementByDesc('Ajukan Ulang').click();
  await draftCheck();
});

async function draftCheck(value = '') {
  const DRAFT_AVAILABLE = 'Draf Pengajuan Tersedia';
  const YES_CONTINUE = 'Ya';
  const CREATE_NEW = 'Tidak';

  await AppiumHelper.sleep(3000);

  if (!(await ComponentPage.elementByDesc(DRAFT_AVAILABLE).isDisplayed())) {
    return;
  } else {
    if (value === 'Draft') {
      await ComponentPage.elementByDesc(YES_CONTINUE).click();
    } else {
      const createNewButton = await ComponentPage.elementByDesc(CREATE_NEW);
      await createNewButton.click();
    }
  }
}

When('I accept term and condition for apply loan', async function () {
  await draftCheck();
  await LoanStepInfo.tncChecklist().click();
  await Gestures.checkIfDisplayedWithSwipeUp(await ComponentPage.elementByDesc('Setuju'));
  await ComponentPage.elementByDesc('Setuju').click();
});

When('I click Terms and Conditions button', async function () {
  await ComponentPage.elementByDesc('Syarat & Ketentuan').click();
});

When('I dismiss tnc bottom sheet', async function () {
  await LoanStepInfo.closeTncBottomSheet().click();
});

Then('Tnc bottom sheet should be dismissed', async function () {
  await expect(await ComponentPage.elementByDesc('Saya menyatakan dan memberikan persetujuan kepada PT BFI')).not.toBeDisplayed();
  if (!driver.isIOS) {
    await expect(await ComponentPage.elementByDesc('Mulai Pengajuan')).toHaveAttribute('clickable', 'false');
  }
});

When(
  /I fill personal information form as "(LOGGED IN|GUEST|SIMULATION|VERIFIED|REGISTERED)" user to apply "(4W|2W)"/,
  async function (userState, type) {
    productType = type;
    let customerData = getCustomer();
    if (!customerData) {
      setCustomerByProductType(type);
      customerData = getCustomer();
    }
    const fullnameField = await PersonalInformationFormPage.fullnameField();

    if (userState !== 'VERIFIED') {
      // Name and birth date are prefilled for Verified and Registered User
      if (!(await PersonalInformationFormPage.clearFullNameButton().isDisplayed())) {
        await fullnameField.click();
        await fullnameField.setValue(customerData.fullname);
        await Keyboard.hideKeyboard();
      }

      if (await PersonalInformationFormPage.birtDateField().isDisplayed()) {
        await PersonalInformationFormPage.birtDateField().click();
        await tapByElementField(await ComponentPage.elementByAccessibilityId('Pilih'));
        await Keyboard.hideKeyboard();
      }
    }

    await PersonalInformationFormPage.educationField().click();
    await PersonalInformationFormPage.selectEducationalBottomSheet(customerData.education).click();
    await Keyboard.hideKeyboard();

    const formattedPhoneNumber = formatPhoneNumber(customerData.phoneNumber);
    const phoneNumberView = await PersonalInformationFormPage.phoneNumberView(formattedPhoneNumber);
    await expect(await phoneNumberView).toBeDisplayed();

    await Gestures.swipeUp(0.4);
    const emailField = await PersonalInformationFormPage.emailField();
    await Gestures.checkIfDisplayedWithSwipeUp(await emailField);
    await emailField.click();
    await emailField.setValue(customerData.email);
    await Keyboard.hideKeyboard();

    const fullAddressField = await PersonalInformationFormPage.fullAddressField();
    await Gestures.checkIfDisplayedWithSwipeUp(await fullAddressField);
    await fullAddressField.click();
    await fullAddressField.setValue(customerData.address);
    await Keyboard.hideKeyboard();

    await AppiumHelper.sleep(1000);

    const rtField = await PersonalInformationFormPage.rtField();
    await tapByElementField(rtField);
    await rtField.setValue(customerData.rt);

    const rwField = await PersonalInformationFormPage.rwField();
    await tapByElementField(rwField);
    await rwField.setValue(customerData.rw);
    await Keyboard.hideKeyboard();
    await Gestures.checkIfDisplayedWithSwipeUp(await PersonalInformationFormPage.regionalAddressField());

    if (userState !== 'SIMULATION') {
      await PersonalInformationFormPage.regionalAddressField().click();
      const searchAddressField = await PersonalInformationFormPage.searchAddressField();
      await searchAddressField.click();
      await searchAddressField.setValue(customerData.fullAddress);
      await Keyboard.hideKeyboard();
      await PersonalInformationFormPage.firstSearchValueAddressField().click();
      await Keyboard.hideKeyboard();
    }
    await PersonalInformationFormPage.lanjutButton().click();
  }
);

When('I tap header back button', async function () {
  await PersonalInformationFormPage.headerBackButton().click();
});

When('I tap keluar dari pengajuan', async function () {
  await AppiumHelper.sleep(3000);
  await PersonalInformationFormPage.keluarDariPengajuanButton().click();
});

When(/I fill vehicle information form(?: "(.*)")?/, async function (type) {
  if (type) {
    setCustomerByProductType(type);
  }
  const customerData = getCustomer();
  const brandSearchField = await VehicleInformationFormPage.brandSearchField();
  await brandSearchField.click();
  await brandSearchField.setValue(customerData.vehicleBrand);
  await Keyboard.hideKeyboard();
  await VehicleInformationFormPage.brandOption(customerData.vehicleBrand).click();

  const modelSearchField = await VehicleInformationFormPage.modelSearchField();
  await modelSearchField.click();
  await modelSearchField.setValue(customerData.vehicleModel);
  await Keyboard.hideKeyboard();
  await VehicleInformationFormPage.modelOption(customerData.vehicleModel).click();

  const typeSearchField = await VehicleInformationFormPage.typeSearchField();
  await typeSearchField.click();
  await typeSearchField.setValue(customerData.vehicleType);
  await Keyboard.hideKeyboard();
  await VehicleInformationFormPage.typeOption(customerData.vehicleType).click();

  const yearOption = await VehicleInformationFormPage.yearOption(customerData.vehicleYear);
  await Gestures.checkIfDisplayedWithSwipeUp(await yearOption);
  await yearOption.click();
  await VehicleInformationFormPage.lanjutButton().click();
});

Then('Vehicle information form displayed with tenor {string} month and loan amount {string}', async function (loanTenor, loanAmount) {
  const loanAmountNumber = Number(loanAmount).toLocaleString().replace(',', '.');
  await expect(await LoanInformationFormPage.loanAmountField(loanAmountNumber)).toBeDisplayed();
  await expect(await LoanInformationFormPage.viewTenorOption(loanTenor)).toBeDisplayed();
});

When('I fill loan information form', async function () {
  const customerData = getCustomer();
  const loanAmountField = await LoanInformationFormPage.loanAmountField();
  await loanAmountField.waitForDisplayed();

  const licensePlateNumber = await LoanInformationFormPage.licensePlateNumber();
  await Gestures.checkIfDisplayedWithSwipeUp(await licensePlateNumber);

  await LoanInformationFormPage.setBpkbOwnership(customerData.bpkbOwnership);
  await LoanInformationFormPage.setBpkbPosition(customerData.bpkbPosition);
  await LoanInformationFormPage.setStnkStatus(customerData.stnkStatus);
  await LoanInformationFormPage.setVehicleTax(customerData.vehicleTax);

  await tapByElementField(licensePlateNumber);
  await licensePlateNumber.setValue(customerData.plateNumber.replace(/ /g, ''));
  await Keyboard.hideKeyboard();

  await Gestures.swipeDown();
  await loanAmountField.click();
  await loanAmountField.setValue('0');
  await loanAmountField.setValue(customerData.loanAmount);
  await Keyboard.hideKeyboard();
  await LoanInformationFormPage.setTenorField(customerData.loanTenor);
  await Keyboard.hideKeyboard();

  await tapByElementField(await LoanInformationFormPage.lanjutButton(), 0.2);
});

When('I fill work and financial information form', async function () {
  const customerData = getCustomer();
  const workField = await WorkAndFinancialFormPage.workField();
  await workField.click();
  await optionElement(customerData.workField).click();

  const lengthOfWorkField = await WorkAndFinancialFormPage.lengthOfWorkField();
  await lengthOfWorkField.click();
  await optionElement(customerData.lengthOfWork).click();

  const monthlyIncomeField = await WorkAndFinancialFormPage.monthlyIncomeField();
  await monthlyIncomeField.click();
  await monthlyIncomeField.setValue(customerData.monthlyIncome);
  await Keyboard.hideKeyboard();

  const homeOwnershipField = await WorkAndFinancialFormPage.homeOwnershipField();
  await Gestures.checkIfDisplayedWithSwipeUp(await homeOwnershipField);
  await homeOwnershipField.click();
  await optionElement(customerData.homeOwnership).click();
  await Keyboard.hideKeyboard();
  await WorkAndFinancialFormPage.lanjutButton().click();
});

When('I fill family information form with marriage status {string}', async function (marriageStatus) {
  setCustomerByKey({ marriageStatus: marriageStatus });
  const customerData = getCustomer();
  const marriageStatusField = await FamilyInfoFormPage.marriageStatusField();
  await marriageStatusField.click();
  await optionElement(customerData.marriageStatus).click();

  const totalApplicantDependentField = await FamilyInfoFormPage.totalApplicantDependentField();
  await totalApplicantDependentField.click();
  await totalApplicantDependentField.setValue(customerData.dependent);
  await Keyboard.hideKeyboard();

  if (customerData.marriageStatus === 'Menikah') {
    const spousePhoneNumberField = await FamilyInfoFormPage.spousePhoneNumberField();
    await Gestures.checkIfDisplayedWithSwipeUp(await spousePhoneNumberField);
    await spousePhoneNumberField.click();
    await spousePhoneNumberField.setValue(customerData.spousePhoneNumber);
    await Keyboard.hideKeyboard();
  }
  await Keyboard.hideKeyboard();
  await FamilyInfoFormPage.lanjutButton().click();
});

When('I fill KTP identity verification form', async function () {
  const customerData = getCustomer();
  await LambdaHelper.injectImage(LambdaFileUrl.image.ktp);
  await IdentityVerificationFormPage.ktpCompleteButton().click();
  const takeKtpPhotoButton = await IdentityVerificationFormPage.takeKtpPhotoButton();
  await expect(await takeKtpPhotoButton).toBeDisplayed();
  await takeKtpPhotoButton.click();
  await expect(await IdentityVerificationFormPage.captureCameraKTPButton()).toBeDisplayed();
  await IdentityVerificationFormPage.captureCameraKTPButton().click();
  await tapByElementField(await IdentityVerificationFormPage.choosePhotoButton(), 0.2);
  await ComponentPage.elementByDesc('Sedang membaca KTP').waitForDisplayed({ reverse: true });

  const nikField = await KTPInformationPage.nikField();
  await nikField.click();
  await nikField.setValue(customerData.nik);
  await Keyboard.hideKeyboard();

  const fullnameField = await KTPInformationPage.fullnameField();
  await fullnameField.click();
  await fullnameField.setValue(customerData.fullname);
  await Keyboard.hideKeyboard();

  const birthPlaceField = await KTPInformationPage.birthPlaceField();
  await Gestures.checkIfDisplayedWithSwipeUp(await birthPlaceField);
  await birthPlaceField.click();
  await birthPlaceField.setValue(customerData.birthPlace);
  await Keyboard.hideKeyboard();

  await Gestures.swipeUp();
  const birthDateField = await KTPInformationPage.birthDateField();
  await Gestures.checkIfDisplayedWithSwipeUp(await birthDateField);
  await tapByElementField(await KTPInformationPage.birthDateField(), 1.5);
  await setDatePicker(customerData.birthDate);
  await tapByElementField(await ComponentPage.elementByAccessibilityId('Pilih'));
  await Keyboard.hideKeyboard();

  const addressKTPField = await KTPInformationPage.addressKTPField();
  const genderField = await KTPInformationPage.genderField();
  const checkDiffOcrBirthDateSection = await ComponentPage.elementByDesc('Terdapat perbedaan tanggal lahir').isDisplayed();
  if (checkDiffOcrBirthDateSection) {
    await Gestures.checkIfDisplayedWithSwipeUp(await addressKTPField);
  }

  await genderField.click();
  await optionElement(customerData.gender).click();
  await Keyboard.hideKeyboard();

  await tapByElementField(addressKTPField);
  await addressKTPField.setValue(customerData.address);
  await Keyboard.hideKeyboard();

  const rtField = await KTPInformationPage.rtField();
  await rtField.click();
  await rtField.setValue(customerData.rt);
  await Keyboard.hideKeyboard();

  const rwField = await KTPInformationPage.rwField();
  await rwField.click();
  await rwField.setValue(customerData.rw);
  await Keyboard.hideKeyboard();

  const regionalAddressField = await KTPInformationPage.regionalAddressField();
  await regionalAddressField.click();
  const searchAddressField = await KTPInformationPage.searchAddressField();
  await searchAddressField.click();
  await searchAddressField.setValue(customerData.fullAddress);
  await Keyboard.hideKeyboard();
  await KTPInformationPage.firstSearchValueAddressField().click();
  await Keyboard.hideKeyboard();
  await KTPInformationPage.simpanButton().click();
  await tapByElementField(await KTPInformationPage.nantiButton(), 0.2);
});

When('I fill ktp verification form extracted from OCR', async function () {
  await LambdaHelper.injectImage(LambdaFileUrl.image.ktp);
  await IdentityVerificationFormPage.ktpCompleteButton().click();
  const takeKtpPhotoButton = await IdentityVerificationFormPage.takeKtpPhotoButton();
  await expect(await takeKtpPhotoButton).toBeDisplayed();
  await takeKtpPhotoButton.click();
  await expect(await IdentityVerificationFormPage.captureCameraKTPButton()).toBeDisplayed();
  await IdentityVerificationFormPage.captureCameraKTPButton().click();
  await tapByElementField(await IdentityVerificationFormPage.choosePhotoButton(), 0.2);
  await ComponentPage.elementByDesc('Sedang membaca KTP').waitForDisplayed({ reverse: true });
  await Gestures.swipeUp();
  await KTPInformationPage.simpanButton().click();
  await tapByElementField(await KTPInformationPage.nantiButton(), 0.2);
});

When('I fill selfie verification form', async function () {
  const customerData = getCustomer();
  await LambdaHelper.injectImage(LambdaFileUrl.image.selfie);
  await IdentityVerificationFormPage.selfieCompleteButton().click();
  await IdentityVerificationFormPage.takeSelfiePhotoButton().click();
  await IdentityVerificationFormPage.captureCameraSelfieButton().click();
  await tapByElementField(await IdentityVerificationFormPage.choosePhotoButton(), 0.2);
  if (customerData.marriageStatus === 'Menikah') {
    await tapByElementField(await IdentityVerificationFormPage.nantiButton(), 0.2);
  }
});

When('I fill spouse KTP verification form', async function () {
  const customerData = getCustomer();
  await LambdaHelper.injectImage(LambdaFileUrl.image.ktp);
  await IdentityVerificationFormPage.ktpSpouseCompleteButton().click();
  await IdentityVerificationFormPage.openCameraButton().click();
  await IdentityVerificationFormPage.captureCameraKTPButton().click();
  await tapByElementField(await IdentityVerificationFormPage.choosePhotoButton(), 0.2);

  const nikField = await KTPInformationPage.nikField();
  await tapByElementField(nikField);
  await nikField.setValue(customerData.spouseNik);
  await Keyboard.hideKeyboard();

  const fullnameField = await KTPInformationPage.fullnameField();
  await tapByElementField(fullnameField);
  await fullnameField.setValue(customerData.spouseName);
  await Keyboard.hideKeyboard();

  await Gestures.swipeUp();
  const birthPlaceField = await KTPInformationPage.birthPlaceField();
  await tapByElementField(birthPlaceField);
  await birthPlaceField.setValue(customerData.spouseBirthPlace);
  await Keyboard.hideKeyboard();

  await Gestures.swipeUp();
  await tapByElementField(await KTPInformationPage.birthDateField(), 1.5);
  await setDatePicker(customerData.spouseBirthDate);
  await tapByElementField(await ComponentPage.elementByAccessibilityId('Pilih'));
  await Keyboard.hideKeyboard();
  await KTPInformationPage.simpanButton().click();
});

When('I submit the verification form', async function () {
  await IdentityVerificationFormPage.lanjutButton().click();
});

Then('Submitted data should show in Review Page', async function () {
  const customerData = getCustomer();

  const collapsedSection = ['Pekerjaan & Finansial', 'Informasi Keluarga', 'Identitas Pemohon', 'KTP Pasangan'];

  for (const element of collapsedSection) {
    if (element === 'KTP Pasangan') {
      await Gestures.swipeUp();
      if (await ComponentPage.elementByDesc(element).isDisplayed()) {
        await tapByElementField(await ComponentPage.elementByDesc(element, 0.2));
      }
    } else {
      await Gestures.checkIfDisplayedWithSwipeUp(await ComponentPage.elementByDesc(element), 0.2);
      await tapByElementField(await ComponentPage.elementByDesc(element, 0.2));
    }
  }

  await Gestures.swipeDown();
  await Gestures.swipeDown();

  const reviewFields = [
    { section: 'Informasi Pribadi', field: 'No. Handphone', value: formatPhoneNumber(customerData.phoneNumber) },
    { section: 'Informasi Pribadi', field: 'Pendidikan Terakhir', value: customerData.education },
    { section: 'Informasi Pribadi', field: 'Email', value: customerData.email },
    { section: 'Informasi Pribadi', field: 'Alamat Tempat Tinggal Saat Ini', value: customerData.fullAddress },
    { section: 'Pekerjaan & Finansial', field: 'Pekerjaan', value: customerData.workField },
    { section: 'Pekerjaan & Finansial', field: 'Lama Bekerja', value: customerData.lengthOfWork },
    { section: 'Pekerjaan & Finansial', field: 'Pendapatan Pribadi', value: formatCurrency(customerData.monthlyIncome, 'Rp') },
    { section: 'Pekerjaan & Finansial', field: 'Status Tempat Tinggal', value: customerData.homeOwnership },
    { section: 'Informasi Keluarga', field: 'Status Pernikahan', value: customerData.marriageStatus },
    { section: 'Informasi Keluarga', field: 'Jumlah Tanggungan Pemohon', value: customerData.dependent },
    { section: 'Identitas Pemohon', field: 'NIK', value: String(customerData.nik) },
    { section: 'Identitas Pemohon', field: 'Nama', value: customerData.fullname },
    { section: 'Identitas Pemohon', field: 'Tempat Lahir', value: customerData.birthPlace },
    { section: 'Identitas Pemohon', field: 'Alamat KTP', value: customerData.fullAddress },
    {
      section: 'Identitas Pemohon',
      field: 'Tanggal Lahir',
      value: moment(customerData.birthDate, 'DD-MM-YYYY', 'id').format('MMM').replace('Agt', 'Agu')
    },
    {
      section: 'KTP Pasangan',
      field: 'NIK',
      value: String(customerData.spouseNik),
      condition: customerData.marriageStatus === 'Menikah'
    },
    {
      section: 'KTP Pasangan',
      field: 'Nama',
      value: formatTitleCase(customerData.spouseName),
      condition: customerData.marriageStatus === 'Menikah'
    },
    {
      section: 'KTP Pasangan',
      field: 'Tempat Lahir',
      value: customerData.spouseBirthPlace,
      condition: customerData.marriageStatus === 'Menikah'
    },
    {
      section: 'KTP Pasangan',
      field: 'Tanggal Lahir',
      value: moment(customerData.spouseBirthDate, 'DD-MM-YYYY', 'id').format('MMM').replace('Agt', 'Agu'),
      condition: customerData.marriageStatus === 'Menikah'
    },
    { section: '', field: 'Tipe Jaminan', value: productType === '4W' ? 'BPKB Mobil' : 'BPKB Motor' },
    { section: '', field: 'No. Plat', value: customerData.plateNumber.toUpperCase() },
    { section: '', field: 'Merek', value: customerData.vehicleBrand.toUpperCase() },
    { section: '', field: 'Model', value: customerData.vehicleModel },
    { section: '', field: 'Tipe', value: customerData.vehicleType },
    { section: '', field: 'Tahun', value: customerData.vehicleYear },
    { section: '', field: 'Kepemilikan BPKB', value: customerData.bpkbOwnership },
    { section: '', field: 'Keberadaan BPKB', value: customerData.bpkbPosition },
    { section: '', field: 'Status STNK', value: customerData.stnkStatus },
    { section: '', field: 'Pajak Kendaraan', value: customerData.vehicleTax },
    { section: '', field: 'Dana yang Diajukan', value: formatCurrency(customerData.loanAmount, 'Rp') },
    { section: '', field: 'Tenor', value: String(customerData.loanTenor) }
  ];

  for (const { section, field, value, condition } of reviewFields) {
    if (condition === undefined || condition) {
      await Gestures.checkIfDisplayedWithSwipeUp(await ReviewApplicationForm.getFieldValueByFieldName(section, field), 0.2);
      expect(
        await ReviewApplicationForm.getFieldValueByFieldName(section, field).getAttribute(driver.isIOS ? 'name' : 'content-desc')
      ).toContain(value);
    }
  }

  await Gestures.swipeUp();
  await Gestures.swipeUp();
});

When('I submit my application', async function () {
  await Gestures.checkIfDisplayedWithSwipeUp(await ComponentPage.elementByDesc('Ajukan Pinjaman'), 1, 5);
  await tapByElementField(await ComponentPage.elementByDesc('Ajukan Pinjaman'), 0.2);
});

Then('Bottom sheet on process sending application should show', async function () {
  await expect(await ComponentPage.elementByDesc('Pengajuan Sedang Dikirim!')).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc('Terima kasih sudah melakukan pengajuan di BFI Finance')).toBeDisplayed();
});

Then('Bottom sheet duplicate vehicle license number should show', async function () {
  const customerData = getCustomer();
  await expect(await ComponentPage.elementByDesc('Kendaraan dalam proses pengajuan')).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc('No. Plat kendaraan Anda')).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc(customerData.plateNumber)).toBeDisplayed();
  await expect(
    await ComponentPage.elementByDesc(
      'Saat ini informasi kendaraan Anda sedang terdaftar proses pengajuan, silahkan cek ulang plat no Anda atau ganti kendaraan Anda'
    )
  ).toBeDisplayed();
});

When(/Set created "(2W|4W)" vehicle license number/, async function (type) {
  const customerData = getCustomer(type);
  setCustomerByKey({ plateNumber: customerData.plateNumber });
});

When('I revise my vehicle plate number and submit until review page', async function () {
  setCustomerByKey({ plateNumber: RandomGenerator.generateVehiclePlate().toUpperCase() });
  const customerData = getCustomer();
  await Gestures.checkIfDisplayedWithSwipeUp(await LoanInformationFormPage.clearLicensePlateNumber());
  await LoanInformationFormPage.clearLicensePlateNumber().click();
  await Gestures.swipeUp();
  await tapByElementField(await LoanInformationFormPage.licensePlateNumber());
  await LoanInformationFormPage.licensePlateNumber().setValue(customerData.plateNumber.replace(/ /g, ''));
  await Keyboard.hideKeyboard();

  await tapByElementField(await LoanInformationFormPage.lanjutButton(), 0.2);
  await ComponentPage.elementByDesc('Lanjut').click();
  await ComponentPage.elementByDesc('Lanjut').click();
  await ComponentPage.elementByDesc('Lanjut').click();
});

When('I input full name with: {string}', async function (fullname) {
  const fullnameField = await PersonalInformationFormPage.fullnameField();
  await fullnameField.click();
  await fullnameField.setValue(fullname);
  await Keyboard.hideKeyboard();
});

When('I select birth date on birth date field with: {string}', async function (date) {
  await PersonalInformationFormPage.birtDateField().click();
  if (date) {
    await setDatePicker(date);
  }
  await tapByElementField(await ComponentPage.elementByAccessibilityId('Pilih'));
  await Keyboard.hideKeyboard();
});

When('I select educational on educational field with: {string}', async function (educational) {
  await PersonalInformationFormPage.educationField().click();
  await PersonalInformationFormPage.selectEducationalBottomSheet(educational).click();
  await Keyboard.hideKeyboard();
});

When('I input phone number with: {string}', async function (phoneNumber) {
  const phoneNumberField = await PersonalInformationFormPage.phoneNumberField();
  await phoneNumberField.click();
  await phoneNumberField.setValue(phoneNumber);
  await Keyboard.hideKeyboard();
});

When('I input email with: {string}', async function (email) {
  const emailField = await PersonalInformationFormPage.emailField();
  await emailField.click();
  await emailField.setValue(email);
  await Keyboard.hideKeyboard();
});

When('I input detail address with: {string}', async function (detailAddress) {
  const fullAddressField = await PersonalInformationFormPage.fullAddressField();
  await Gestures.checkIfDisplayedWithSwipeUp(await fullAddressField);
  await fullAddressField.click();
  await fullAddressField.setValue(detailAddress);
  await Keyboard.hideKeyboard();
});

When('I input RT with: {string} and RW with: {string}', async function (rt, rw) {
  await AppiumHelper.sleep(1000);
  const rtField = await PersonalInformationFormPage.rtField();
  await tapByElementField(rtField);
  await rtField.setValue(rt);
  await Keyboard.hideKeyboard();

  const rwField = await PersonalInformationFormPage.rwField();
  await tapByElementField(rwField);
  await rwField.setValue(rw);
  await Keyboard.hideKeyboard();
  await Gestures.checkIfDisplayedWithSwipeUp(await PersonalInformationFormPage.regionalAddressField());
});

When('I search and select address on maps with: {string}', async function (regionalAddress) {
  if (await PersonalInformationFormPage.regionalAddressField().isDisplayed()) {
    await PersonalInformationFormPage.regionalAddressField().click();
  }
  const searchAddressField = await PersonalInformationFormPage.searchAddressField();
  await searchAddressField.click();
  await searchAddressField.setValue(regionalAddress);
  await Keyboard.hideKeyboard();

  if (await PersonalInformationFormPage.firstSearchValueAddressField().isDisplayed()) {
    await PersonalInformationFormPage.firstSearchValueAddressField().click();
  }

  await Keyboard.hideKeyboard();
});

When('I select get current location and match address', async function () {
  if (await PersonalInformationFormPage.regionalAddressField().isDisplayed()) {
    await PersonalInformationFormPage.regionalAddressField().click();
  }

  await PersonalInformationFormPage.getLocationButton().click();

  const permissionMessage = await ComponentPage.locationPermissionPopup();
  if (await permissionMessage.isDisplayed()) {
    await ComponentPage.permissionAllowButton().click();
  }

  // found only one address
  if (await PersonalInformationFormPage.addressConfirmationResult().isDisplayed()) {
    await PersonalInformationFormPage.addressConfirmationButton().click();
  }

  // found multiple address
  if (await PersonalInformationFormPage.addressConfirmationResultMultiple().isDisplayed({ timeout: 5000 })) {
    await PersonalInformationFormPage.addressSelected().click();
    await PersonalInformationFormPage.multipleAddressConfirmationButton().click();
  }
});

When('I select get current location and not match address', async function () {
  if (await PersonalInformationFormPage.regionalAddressField().isDisplayed()) {
    await PersonalInformationFormPage.regionalAddressField().click();
  }

  await PersonalInformationFormPage.getLocationButton().click();

  const permissionMessage = await ComponentPage.locationPermissionPopup();
  if (await permissionMessage.isDisplayed()) {
    await ComponentPage.permissionAllowButton().click();
  }

  await expect(PersonalInformationFormPage.addressConfirmationResult()).toBeDisplayed();
  await PersonalInformationFormPage.searchAddressManualButton().click();
});

When('I tap help button', async function () {
  await LoanInformationFormPage.helpButton().click();
});

When('I tap update vehicle button', async function () {
  await LoanInformationFormPage.updateVehicleButton().click();
});

When('I input loan amount with: {string}', async function (loanAmount) {
  const loanAmountField = await LoanInformationFormPage.loanAmountField();
  await loanAmountField.waitForDisplayed({ timeout: 50000 });
  await loanAmountField.click();
  await loanAmountField.setValue('0');
  await loanAmountField.setValue(loanAmount);
  await Keyboard.hideKeyboard();
});

When('I select loan tenor with: {string}', async function (loanTenor) {
  await LoanInformationFormPage.setTenorField(loanTenor);
  await Keyboard.hideKeyboard();
});

When('I input license plate number with: {string}', async function (licensePlateNumber) {
  const licensePlateField = await LoanInformationFormPage.licensePlateNumber();
  await Gestures.checkIfDisplayedWithSwipeUp(licensePlateField);
  await tapByElementField(licensePlateField);
  await licensePlateField.setValue(licensePlateNumber);
  await Keyboard.hideKeyboard();
});

When('I select vehicle information with valid data', async function () {
  const customerData = getCustomer();
  Gestures.swipeUp();
  const licensePlateNumber = await LoanInformationFormPage.licensePlateNumber();
  await LoanInformationFormPage.setBpkbOwnership(customerData.bpkbOwnership);
  await LoanInformationFormPage.setBpkbPosition(customerData.bpkbPosition);
  await Gestures.checkIfDisplayedWithSwipeUp(await licensePlateNumber);
  await LoanInformationFormPage.setStnkStatus(customerData.stnkStatus);
  await LoanInformationFormPage.setVehicleTax(customerData.vehicleTax);
});

When('I select occupation with: {string} on work information form', async function (work) {
  const workField = await WorkAndFinancialFormPage.workField();
  await workField.click();
  await optionElement(work).click();
});

When('I select length of work with: {string} on work information form', async function (lengthOfWork) {
  const lengthOfWorkField = await WorkAndFinancialFormPage.lengthOfWorkField();
  await lengthOfWorkField.click();
  await optionElement(lengthOfWork).click();
});

When('I input monthly income with: {string} on work information form', async function (income) {
  const monthlyIncomeField = await WorkAndFinancialFormPage.monthlyIncomeField();
  await monthlyIncomeField.click();
  await monthlyIncomeField.setValue(income);
  await Keyboard.hideKeyboard();
});

When('I select home ownership with: {string} on work information form', async function (home) {
  const homeOwnershipField = await WorkAndFinancialFormPage.homeOwnershipField();
  await Gestures.checkIfDisplayedWithSwipeUp(await homeOwnershipField);
  await homeOwnershipField.click();
  await optionElement(home).click();
  await Keyboard.hideKeyboard();
});

When('I select marital status with: {string}', async function (marital) {
  const marriageStatusField = await FamilyInfoFormPage.marriageStatusField();
  await marriageStatusField.click();
  await optionElement(marital).click();
});

When('I input total dependent number with: {string}', async function (total) {
  const totalApplicantDependentField = await FamilyInfoFormPage.totalApplicantDependentField();
  await totalApplicantDependentField.click();
  await totalApplicantDependentField.setValue(total);
  await Keyboard.hideKeyboard();
});

When('I input spouse phone number with: {string}', async function (spousePhoneNumber) {
  const spousePhoneNumberField = await FamilyInfoFormPage.spousePhoneNumberField();
  await Gestures.checkIfDisplayedWithSwipeUp(await spousePhoneNumberField);
  await spousePhoneNumberField.click();
  await spousePhoneNumberField.setValue(spousePhoneNumber);
  await Keyboard.hideKeyboard();
});

When('I input spouse phone number same with customer phone number', async function () {
  const customerData = getCustomer();
  const spousePhoneNumberField = await FamilyInfoFormPage.spousePhoneNumberField();
  await Gestures.checkIfDisplayedWithSwipeUp(await spousePhoneNumberField);
  await spousePhoneNumberField.click();
  await spousePhoneNumberField.setValue(customerData.phoneNumber);
  await Keyboard.hideKeyboard();
});

When('I click retake KTP photo', async function () {
  await LambdaHelper.injectImage(LambdaFileUrl.image.ktp);
  await IdentityVerificationFormPage.ktpCompleteButton().click();
  const takeKtpPhotoButton = await IdentityVerificationFormPage.takeKtpPhotoButton();
  await expect(await takeKtpPhotoButton).toBeDisplayed();
  await takeKtpPhotoButton.click();
  await expect(await IdentityVerificationFormPage.captureCameraKTPButton()).toBeDisplayed();
  await IdentityVerificationFormPage.captureCameraKTPButton().click();

  await tapByElementField(await IdentityVerificationFormPage.retakePhotoButton(), 0.2);
  await expect(await IdentityVerificationFormPage.captureCameraKTPButton()).toBeDisplayed();
  await IdentityVerificationFormPage.captureCameraKTPButton().click();
});

When('I click retake selfie photo', async function () {
  await LambdaHelper.injectImage(LambdaFileUrl.image.selfie);
  await IdentityVerificationFormPage.selfieCompleteButton().click();
  await IdentityVerificationFormPage.takeSelfiePhotoButton().click();
  await IdentityVerificationFormPage.captureCameraSelfieButton().click();

  await tapByElementField(await IdentityVerificationFormPage.retakePhotoButton(), 0.2);
  await IdentityVerificationFormPage.captureCameraSelfieButton().click();
});

When('I click retake spouse ID number photo', async function () {
  await LambdaHelper.injectImage(LambdaFileUrl.image.ktp);
  await IdentityVerificationFormPage.ktpSpouseCompleteButton().click();
  await IdentityVerificationFormPage.openCameraButton().click();
  await IdentityVerificationFormPage.captureCameraKTPButton().click();
  await tapByElementField(await IdentityVerificationFormPage.retakePhotoButton(), 0.2);
  await IdentityVerificationFormPage.openCameraButton().click();
  await IdentityVerificationFormPage.captureCameraKTPButton().click();
});

When('I click capture KTP photo', async function () {
  await LambdaHelper.injectImage(LambdaFileUrl.image.ktp);
  await IdentityVerificationFormPage.ktpCompleteButton().click();
  const takeKtpPhotoButton = await IdentityVerificationFormPage.takeKtpPhotoButton();
  await expect(await takeKtpPhotoButton).toBeDisplayed();
  await takeKtpPhotoButton.click();
  await expect(await IdentityVerificationFormPage.captureCameraKTPButton()).toBeDisplayed();
  await IdentityVerificationFormPage.captureCameraKTPButton().click();
  await tapByElementField(await IdentityVerificationFormPage.choosePhotoButton(), 0.2);
  await ComponentPage.elementByDesc('Sedang membaca KTP').waitForDisplayed({ reverse: true });
});

When('I click capture spouse ID number photo', async function () {
  await LambdaHelper.injectImage(LambdaFileUrl.image.ktp);
  await IdentityVerificationFormPage.ktpSpouseCompleteButton().click();
  await IdentityVerificationFormPage.openCameraButton().click();
  await IdentityVerificationFormPage.captureCameraKTPButton().click();
  await tapByElementField(await IdentityVerificationFormPage.choosePhotoButton(), 0.2);
});

When('I input ID number on identity information form with: {string}', async function (idNumber) {
  const nikField = await KTPInformationPage.nikField();
  await nikField.click();
  await nikField.setValue(idNumber);
  await Keyboard.hideKeyboard();
});

When('I input full name on identity information form with: {string}', async function (fullname) {
  const fullnameField = await KTPInformationPage.fullnameField();
  await fullnameField.click();
  await fullnameField.setValue(fullname);
  await Keyboard.hideKeyboard();
});

When('I input birth place on identity information form with: {string}', async function (birthPlace) {
  const birthPlaceField = await KTPInformationPage.birthPlaceField();
  await Gestures.checkIfDisplayedWithSwipeUp(await birthPlaceField);
  await birthPlaceField.click();
  await birthPlaceField.setValue(birthPlace);
  await Keyboard.hideKeyboard();
});

When('I select birth date on identity information form with: {string}', async function (birthDate) {
  await Gestures.swipeUp();
  const birthDateField = await KTPInformationPage.birthDateField();
  await Gestures.checkIfDisplayedWithSwipeUp(await birthDateField);
  await tapByElementField(await KTPInformationPage.birthDateField(), 1.5);
  await setDatePicker(birthDate);
  await tapByElementField(await ComponentPage.elementByAccessibilityId('Pilih'));
  await Keyboard.hideKeyboard();
});

When('I select gender on identity information form with: {string}', async function (gender) {
  const genderField = await KTPInformationPage.genderField();
  await genderField.click();
  await optionElement(gender).click();
  await Keyboard.hideKeyboard();
});

When('I input address on identity information form with: {string}', async function (address) {
  const addressKTPField = await KTPInformationPage.addressKTPField();
  await Gestures.checkIfDisplayedWithSwipeUp(await addressKTPField);
  await addressKTPField.click();
  await addressKTPField.setValue(address);
  await Keyboard.hideKeyboard();
});

When('I input RT: {string} and RW: {string} on identity information form', async function (rt, rw) {
  const rtField = await KTPInformationPage.rtField();
  await rtField.click();
  await rtField.setValue(rt);
  await Keyboard.hideKeyboard();

  const rwField = await KTPInformationPage.rwField();
  await rwField.click();
  await rwField.setValue(rw);
  await Keyboard.hideKeyboard();
});

When('I search and select address on identity information form with: {string}', async function (fullAddress) {
  const regionalAddressField = await KTPInformationPage.regionalAddressField();
  await regionalAddressField.click();
  const searchAddressField = await KTPInformationPage.searchAddressField();
  await searchAddressField.click();
  await searchAddressField.setValue(fullAddress);
  await Keyboard.hideKeyboard();
  await KTPInformationPage.firstSearchValueAddressField().click();
  await Keyboard.hideKeyboard();
});

When('I save identity information form', async function () {
  await KTPInformationPage.simpanButton().click();
  await tapByElementField(await KTPInformationPage.nantiButton(), 0.2);
});

When('I click edit button on section {string}', async function (section) {
  await Gestures.checkIfDisplayedWithSwipeUp(await ReviewApplicationForm.editButton(section));
  await ReviewApplicationForm.editButton(section).click();
});

When('I update personal information form', async function () {
  const updateCustomerData = updateCustomer();

  if (state === 'GUEST') {
    await UpdateForm.clearField('No. Handphone').click();
    await UpdateForm.personalInformationField('No. Handphone').click();
    await UpdateForm.personalInformationField('No. Handphone').setValue(updateCustomerData.phoneNumber);
    await Keyboard.hideKeyboard();
  }

  await UpdateForm.educationField().click();
  await UpdateForm.selectEducationalBottomSheet(updateCustomerData.education).click();

  await UpdateForm.clearField('Email').click();
  await UpdateForm.personalInformationField('Email').click();
  await UpdateForm.personalInformationField('Email').setValue(updateCustomerData.email);
  await Keyboard.hideKeyboard();

  await UpdateForm.clearField('Alamat Lengkap').click();
  await UpdateForm.personalInformationField('Alamat Lengkap').click();
  await UpdateForm.personalInformationField('Alamat Lengkap').setValue(updateCustomerData.fullAddress);
  await Keyboard.hideKeyboard();

  await UpdateForm.clearRTRWField('RT').click();
  await UpdateForm.RTRWField('RT').click();
  await UpdateForm.RTRWField('RT').setValue(updateCustomerData.rt);
  await Keyboard.hideKeyboard();

  await UpdateForm.clearRTRWField('RW').click();
  await UpdateForm.RTRWField('RW').click();
  await UpdateForm.RTRWField('RW').setValue(updateCustomerData.rw);
  await Keyboard.hideKeyboard();

  await UpdateForm.domicileAddressField().click();
  const searchAddressField = await UpdateForm.searchAddressField();
  await searchAddressField.click();
  await searchAddressField.setValue(updateCustomerData.domicileAddress);
  await Keyboard.hideKeyboard();
  await UpdateForm.firstSearchValueAddressField().click();
  await Keyboard.hideKeyboard();
});

When('I update occupation and financial information form', async function () {
  const updateCustomerData = updateCustomer();

  await UpdateForm.workField().click();
  await optionElement(updateCustomerData.workField).click();

  await UpdateForm.lengthOfWorkField().click();
  await optionElement(updateCustomerData.lengthOfWork).click();

  await UpdateForm.clearField('Pendapatan Pribadi per Bulan').click();
  await UpdateForm.incomeField('Pendapatan Pribadi per Bulan').click();
  await UpdateForm.incomeField('Pendapatan Pribadi per Bulan').setValue(updateCustomerData.monthlyIncome);
  await Keyboard.hideKeyboard();

  await UpdateForm.homeOwnershipField().click();
  await optionElement(updateCustomerData.homeOwnership).click();
});

When('I click save button', async function () {
  await UpdateForm.saveButton().click();
});

Then('Data {string} should be updated in Review Page', async function (section) {
  const updateCustomerData = updateCustomer();

  const collapsedSection = ['Pekerjaan & Finansial', 'Informasi Keluarga', 'Identitas Pemohon', 'KTP Pasangan'];

  for (const element of collapsedSection) {
    if (element === 'KTP Pasangan') {
      await Gestures.swipeUp();
      if (await ComponentPage.elementByDesc(element).isDisplayed()) {
        await tapByElementField(await ComponentPage.elementByDesc(element, 0.2));
      }
    } else {
      await Gestures.checkIfDisplayedWithSwipeUp(await ComponentPage.elementByDesc(element), 0.2);
      await tapByElementField(await ComponentPage.elementByDesc(element, 0.2));
    }
  }

  await Gestures.swipeDown();
  await Gestures.swipeDown();

  const sectionConfigs = {
    'Informasi Pribadi': [
      { field: 'No. Handphone', value: formatPhoneNumber(updateCustomerData.phoneNumber) },
      { field: 'Pendidikan Terakhir', value: updateCustomerData.education },
      { field: 'Email', value: updateCustomerData.email },
      { field: 'Alamat Tempat Tinggal Saat Ini', value: updateCustomerData.domicileAddress }
    ],
    'Pekerjaan & Finansial': [
      { field: 'Lama Bekerja', value: updateCustomerData.lengthOfWork },
      { field: 'Pendapatan Pribadi', value: formatCurrency(updateCustomerData.monthlyIncome, 'Rp') },
      { field: 'Status Tempat Tinggal', value: updateCustomerData.homeOwnership }
    ]
  };

  const fieldsToCheck = sectionConfigs[section];
  if (!fieldsToCheck) {
    throw new Error(`Unsupported section: ${section}`);
  }

  for (const { field, value } of fieldsToCheck) {
    const fieldElement = await ReviewApplicationForm.getFieldValueByFieldName(section, field);
    await Gestures.checkIfDisplayedWithSwipeUp(fieldElement, 0.2);

    const actualValue = await fieldElement.getAttribute(driver.isIOS ? 'name' : 'content-desc');
    expect(actualValue).toContain(value);
  }
});
