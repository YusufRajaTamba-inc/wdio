import BranchPage from '@pom/customer/help/branchPage';
import HelpPage from '@pom/customer/help/helpPage';
import AppiumHelper from '@support/AppiumHelper';
import { Then, When } from '@wdio/cucumber-framework';
import Keyboard from '@support/Keyboard';
import Gestures from '@support/Gestures';
import ComponentPage from '@pom/customer/componentPage';
import PaymentMethod from '../../../api/bff/paymentMethodApi';

const paymentMethod = new PaymentMethod();

Then('Should open Whatsapp or Application Store', async function () {
  let getOpenAppPackage,
    whatsappBundleIds,
    checkOpenAppPackage = false;

  await AppiumHelper.sleep(1000);
  if (driver.isIOS) {
    getOpenAppPackage = await driver.execute('mobile: activeAppInfo');
    whatsappBundleIds = ['com.apple.AppStore', 'net.whatsapp.WhatsApp', 'com.apple.springboard'];
    checkOpenAppPackage = whatsappBundleIds.includes(getOpenAppPackage.bundleId);
  } else {
    getOpenAppPackage = await driver.getCurrentPackage();
    whatsappBundleIds = ['com.android.vending', 'com.whatsapp'];
    checkOpenAppPackage = whatsappBundleIds.includes(getOpenAppPackage);
  }
  await expect(checkOpenAppPackage).toBe(true);
});

Then('Should open Phone Call', async function () {
  let getOpenAppPackage,
    contactBundleIds,
    checkOpenAppPackage = false;

  if (!driver.isIOS) {
    getOpenAppPackage = await driver.getCurrentPackage();
    contactBundleIds = ['com.android.contacts', 'com.google.android.contacts', 'com.samsung.android.dialer'];
    checkOpenAppPackage = contactBundleIds.includes(getOpenAppPackage);
    await expect(checkOpenAppPackage).toBe(true);
  }
});

Then('Should open Email', async function () {
  let getOpenAppPackage,
    emailBundleIds,
    checkOpenAppPackage = false;

  if (!driver.isIOS) {
    getOpenAppPackage = await driver.getCurrentPackage();
    emailBundleIds = ['com.google.android.gm', 'com.microsoft.office.outlook'];
    checkOpenAppPackage = emailBundleIds.includes(getOpenAppPackage);
    await expect(checkOpenAppPackage).toBe(true);
  }
});

When('I search branch location at {string}', async function (keyword) {
  await BranchPage.searchBranchField().click();
  await BranchPage.searchBranchField().setValue(keyword);
});

When('Branch location {string} should show in search list', async function (keyword) {
  await expect(await BranchPage.getBranchListByKeyword(keyword)).toBeDisplayed();
});

When('I see more FAQ', async function () {
  await HelpPage.seeMoreFaq().click();
});

When('I search FAQ with keyword {string}', async function (keyword) {
  await HelpPage.searchFaqField().click();
  await HelpPage.searchFaqField().setValue(keyword);
});

Then('FAQ related {string} should show in search list', async function (keyword) {
  await expect(await HelpPage.faqList(keyword)[0].getAttribute(driver.isIOS ? 'name' : 'content-desc')).toContain(keyword);
  await HelpPage.faqList(keyword)[0].click();
  await Keyboard.hideKeyboard();
});

Then('Page should display Payment Method list {string}', async function (keyword) {
  const { data: paymentMethods } = await paymentMethod.getPaymentMethod();

  if (keyword === 'Bank') {
    for (const data of paymentMethods) {
      // // Section for handling Bank methods
      if (data.group_name === 'Bank') {
        const groupName = await ComponentPage.elementByDesc(data.group_name);
        await expect(groupName).toBeDisplayed();

        for (const groupData of data.group_data) {
          const groupDataName = await ComponentPage.elementByDesc(groupData.name);
          // Skip checking for "BANK LAINNYA"
          if (groupData.name === 'BANK LAINNYA') {
            console.log('Skipping expect for groupData with name:', groupData.name);
            continue;
          }
          await expect(groupDataName).toBeDisplayed();
        }
      }
    }
  } else {
    await Gestures.swipeUp();
    for (const data of paymentMethods) {
      // // Section for handling Merchant methods
      if (data.group_name === 'Merchant') {
        const groupName = await ComponentPage.elementByDesc(data.group_name);
        await expect(groupName).toBeDisplayed();

        for (const groupData of data.group_data) {
          const groupDataName = await ComponentPage.elementByDesc(groupData.name);
          await expect(groupDataName).toBeDisplayed();
        }
      }
    }
  }
});

Then('I tap Spesific Payment Method {string}', async function (keyword) {
  await ComponentPage.elementByDesc(keyword).click();
});

Then('Page should display details Payment Method spesific {string}', async function (keyword) {
  const { data: paymentMethods } = await paymentMethod.getPaymentMethod();
  const groupData = paymentMethods.flatMap((data) => data.group_data).find((group) => group.name === keyword);

  for (const category of groupData.categories) {
    const categoryName = await ComponentPage.elementByDesc(category.name);
    if (await categoryName.isDisplayed()) {
      await categoryName.click();
    }
    const categoryContent = await ComponentPage.elementByDesc(category.content[0]);
    await expect(categoryContent).toBeDisplayed();
    await Gestures.swipeUp();
  }
});

Then('Contact us pop up should be displayed', async function () {
  await expect(await ComponentPage.elementByDesc('Bagaimana Anda ingin menghubungi kami?')).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc('Whatsapp')).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc('Jam Operasional Pelayanan')).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc('Senin - Jumat')).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc('Sabtu')).toBeDisplayed();
});
