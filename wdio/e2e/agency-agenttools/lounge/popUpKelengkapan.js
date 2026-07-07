import { When, Then } from '@wdio/cucumber-framework';
import { isElementExist } from '../../../e2e/agency-square/commonAction.js';
import informasiPribadiPage from '@pom/agency-agenttools/account/informasiPribadiPage.js';
import assert from 'assert';
import Gestures from '@support/Gestures';
import loungePage from '@pom/agency-agenttools/lounge/loungePage.js';

When('Agent can see pop up kelengkapan akun', async function () {
  await loungePage.switchToNativeContext();

  const isKelengkapanIconVisible = await loungePage.kelengkapanImageIcon().isDisplayed();

  if (isKelengkapanIconVisible) {
    await loungePage.switchToFlutterContext();
    assert.strictEqual(await driver.getElementText(loungePage.kelengkapanPopUpTittle()), 'Kelengkapan Data Pribadi');
    await isElementExist(loungePage.kelengkapanPopUpMessage());
    await isElementExist(loungePage.kelengkapanAkunPopUpBtn());
    await driver.elementClick(loungePage.kelengkapanAkunPopUpBtn());
  } else {
    await loungePage.switchToFlutterContext();
    await driver.elementClick(informasiPribadiPage.ubahInfoPribadiErrorMsg('Akun'));
    await driver.elementClick(informasiPribadiPage.ubahInfoPribadiErrorMsg('Informasi Pribadi'));
    await loungePage.switchToNativeContext();
    await Gestures.checkIfDisplayedWithSwipeUp(await informasiPribadiPage.ubahBtn());
    await informasiPribadiPage.ubahBtn().click();
  }
});

Then('Agent should be able to validate mandatory field in ubah informasi pribadi page', async function () {
  await informasiPribadiPage.switchToFlutterContext();
  assert.strictEqual(
    await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Nama Lengkap harus diisi')),
    'Nama Lengkap harus diisi'
  );
  assert.strictEqual(
    await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Tanggal Lahir harus diisi')),
    'Tanggal Lahir harus diisi'
  );
  assert.strictEqual(
    await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Tempat Lahir harus diisi')),
    'Tempat Lahir harus diisi'
  );
  assert.strictEqual(
    await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Jenis Kelamin harus diisi')),
    'Jenis Kelamin harus diisi'
  );
  await informasiPribadiPage.switchToNativeContext();
  await Gestures.checkIfDisplayedWithSwipeUp(await informasiPribadiPage.bidangUsahaTittle());
  await informasiPribadiPage.switchToFlutterContext();
  assert.strictEqual(
    await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Status Perkawinan harus diisi')),
    'Status Perkawinan harus diisi'
  );
  assert.strictEqual(
    await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Pekerjaan harus diisi')),
    'Pekerjaan harus diisi'
  );
  assert.strictEqual(
    await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Bidang Usaha harus diisi')),
    'Bidang Usaha harus diisi'
  );
  assert.strictEqual(
    await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Jabatan harus diisi')),
    'Jabatan harus diisi'
  );
  await informasiPribadiPage.switchToNativeContext();
  await Gestures.checkIfDisplayedWithSwipeUp(await informasiPribadiPage.simpanBtn());
  await informasiPribadiPage.switchToFlutterContext();
  assert.strictEqual(await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Email harus diisi')), 'Email harus diisi');
  assert.strictEqual(await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Alamat harus diisi')), 'Alamat harus diisi');
  assert.strictEqual(
    await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Detail Alamat harus diisi')),
    'Detail Alamat harus diisi'
  );
  assert.strictEqual(await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('RT harus diisi')), 'RT harus diisi');
  assert.strictEqual(await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('RW harus diisi')), 'RW harus diisi');
  await driver.elementClick(informasiPribadiPage.ubahInfoPribadiErrorMsg('Simpan'));
});

Then('Agent should be able to see ubah informasi pribadi form', async function () {
  await informasiPribadiPage.switchToFlutterContext();
  assert.strictEqual(
    await driver.getElementText(informasiPribadiPage.ubahInfoPribadiErrorMsg('Jenis Kelamin harus diisi')),
    'Jenis Kelamin harus diisi'
  );
});
