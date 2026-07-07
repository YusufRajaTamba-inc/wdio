import VehicleInformationFormPage from '@pom/customer/loan-form/vehicleInformationFormPage';
import { When, Then } from '@wdio/cucumber-framework';
import Keyboard from '@support/Keyboard';

When('I fill brand {string}', async function (brand) {
  const brandSearchField = await VehicleInformationFormPage.brandSearchField();
  await brandSearchField.click();
  await brandSearchField.setValue(brand);
  await Keyboard.hideKeyboard();
  const isDisplayed = await VehicleInformationFormPage.brandOption(brand).isDisplayed();
  if (isDisplayed) {
    await VehicleInformationFormPage.brandOption(brand).click();
  }
});

When('I fill model {string}', async function (model) {
  const modelSearchField = await VehicleInformationFormPage.modelSearchField();
  await modelSearchField.click();
  await modelSearchField.setValue(model);
  await Keyboard.hideKeyboard();
  const isDisplayed = await VehicleInformationFormPage.modelOption(model).isDisplayed();
  if (isDisplayed) {
    await VehicleInformationFormPage.modelOption(model).click();
  }
});

When('I fill variant {string}', async function (variant) {
  const typeSearchField = await VehicleInformationFormPage.typeSearchField();
  await typeSearchField.click();
  await typeSearchField.setValue(variant);
  await Keyboard.hideKeyboard();
  const isDisplayed = await VehicleInformationFormPage.typeOption(variant).isDisplayed();
  if (isDisplayed) {
    await VehicleInformationFormPage.typeOption(variant).click();
  }
});

When('I select year {string}', async function (year) {
  const yearOption = await VehicleInformationFormPage.yearOption(year);
  const isDisplayed = await yearOption.isDisplayed();
  if (isDisplayed) {
    await yearOption.click();
  }
});

When('I tap vehicle {string} button', async function (type) {
  await VehicleInformationFormPage.vehicleTab(type).click();
});

Then('I should see {string} type : {string}', async function (type, name) {
  const data = type.toLowerCase();
  const str = name.toUpperCase();
  switch (data) {
    case 'brand':
      await expect(await VehicleInformationFormPage.brandOption(str)).toBeDisplayed();
      break;
    case 'model':
      await expect(await VehicleInformationFormPage.modelOption(str)).toBeDisplayed();
      break;
    case 'variant':
      await expect(await VehicleInformationFormPage.typeOption(str)).toBeDisplayed();
      break;
    case 'year':
      await expect(await VehicleInformationFormPage.yearOption(str)).toBeDisplayed();
      break;
    default:
      console.log('Invalid data!');
  }
});

Then('I should see continue button enabled', async function () {
  await VehicleInformationFormPage.lanjutButton().click();
});
