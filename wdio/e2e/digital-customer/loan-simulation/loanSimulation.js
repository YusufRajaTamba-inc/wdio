import ComponentPage from '@pom/customer/componentPage';
import { Then, When } from '@wdio/cucumber-framework';
import { getCustomer, setCustomerByKey, setCustomerByProductType } from '@fixtures/digital-customer/customer';
import PersonalInformationFormPage from '@pom/customer/loan-form/personalInformationFormPage';
import Keyboard from '@support/Keyboard';
import LoanSimulationPage from '@pom/customer/loan-simulation/loanSimulationPage';
import { formatCurrency } from '../commonAction';

When('I tap hitung pinjaman button for {string}', async function (type) {
  setCustomerByProductType(type);
  await ComponentPage.elementByDesc('Hitung Pinjaman').click();
});

When('I tap choose asset', async function () {
  await LoanSimulationPage.assetField().click();
});

When(/I fill domicile address(?: "(.*)")?/, async function (address) {
  const customerData = getCustomer();
  const searchAddressField = await PersonalInformationFormPage.searchAddressField();
  await searchAddressField.click();
  await searchAddressField.setValue(address || customerData.fullAddress);
  await Keyboard.hideKeyboard();
  await PersonalInformationFormPage.firstSearchValueAddressField().click();
});

When('I select current address', async function () {
  await LoanSimulationPage.currentAddressField().click();
});

When('I fill loan simulation with tenor {string} month and loan amount {string}', async function (loanTenor, loanAmount) {
  setCustomerByKey({ loanTenor: loanTenor, loanAmount: loanAmount });
  const loanAmountField = await LoanSimulationPage.loanAmountField();
  await loanAmountField.click();
  await loanAmountField.setValue('0');
  await loanAmountField.setValue(loanAmount);
  await Keyboard.hideKeyboard();
  if (!(await ComponentPage.elementByText('Tidak Tersedia').isDisplayed())) {
    await LoanSimulationPage.setTenorField(loanTenor);
  }
});

Then('Inputed field should correct', async function () {
  const customerData = getCustomer();

  await expect(
    await ComponentPage.elementByDesc(
      `${customerData.vehicleBrand} ${customerData.vehicleModel} ${customerData.vehicleType} ${customerData.vehicleYear}`
    )
  ).toBeDisplayed();

  await expect(await ComponentPage.elementByDesc(customerData.fullAddress)).toBeDisplayed();

  await expect(await LoanSimulationPage.loanAmountField().getAttribute(driver.isIOS ? 'value' : 'text')).toContain(
    formatCurrency(customerData.loanAmount)
  );
  await expect(await ComponentPage.elementByDesc(`${customerData.loanTenor} Bulan`)).toBeDisplayed();

  await LoanSimulationPage.infoLabel().click();
  const reviewFields = [
    { section: 'Informasi Kendaraan', field: 'Merek', value: customerData.vehicleBrand.toUpperCase() },
    { section: 'Informasi Kendaraan', field: 'Model', value: customerData.vehicleModel.toUpperCase() },
    { section: 'Informasi Kendaraan', field: 'Tipe', value: customerData.vehicleType.toUpperCase() },
    { section: 'Informasi Kendaraan', field: 'Tahun', value: customerData.vehicleYear },
    { section: 'Informasi Konsumen', field: 'Usia', value: 'Dibawah 50 Tahun' }
  ];

  for (const { section, field, value } of reviewFields) {
    expect(
      await LoanSimulationPage.getFieldValueByFieldName(section, field).getAttribute(driver.isIOS ? 'name' : 'content-desc')
    ).toContain(value);
  }
  await ComponentPage.elementByDesc('Tutup').click();
});

Then('I show Hitung pinjaman page', async function () {
  await ComponentPage.elementByDesc(' Bulan |').waitForDisplayed();
  await expect(await ComponentPage.elementByDesc('Hitung Pinjaman')).toBeDisplayed();
});
