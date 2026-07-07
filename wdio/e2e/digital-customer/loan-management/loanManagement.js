import { Then } from '@wdio/cucumber-framework';
import ComponentPage from '@pom/customer/componentPage';

Then('guest user access tagihan', async function () {
  const guestTagihanElement = {
    title: 'Masuk Untuk Melihat Tagihan',
    subtitle: 'Untuk dapat melihat informasi tagihan Anda, silakan masuk dengan No. Handphone',
    content: 'Informasi Tagihan hanya tersedia untuk Produk Jaminan BPKB Mobil & Motor'
  };
  await expect(await ComponentPage.elementByDesc(guestTagihanElement.title)).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc(guestTagihanElement.subtitle)).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc(guestTagihanElement.content)).toBeDisplayed();
});

Then('guest user access kontrak', async function () {
  const guestTagihanElement = {
    title: 'Masuk Untuk Melihat Kontrak',
    subtitle: 'Untuk dapat melihat informasi kontrak Anda, silakan masuk dengan No. Handphone',
    content: 'Informasi Kontrak hanya tersedia untuk Produk Jaminan BPKB Mobil & Motor'
  };
  await expect(await ComponentPage.elementByDesc(guestTagihanElement.title)).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc(guestTagihanElement.subtitle)).toBeDisplayed();
  await expect(await ComponentPage.elementByDesc(guestTagihanElement.content)).toBeDisplayed();
});

Then(/^loan management displayed tagihan list$/, async function () {
  const emptyLoanElement = {
    title: 'Verifikasi Akun Anda',
    subtitle: 'Untuk kenyamanan akses informasi tagihan, silakan verifikasi data diri.',
    content: 'Informasi Tagihan hanya tersedia untuk Produk Jaminan BPKB Mobil & Motor',
    button: 'Verifikasi Sekarang'
  };

  if (await ComponentPage.elementByDesc(emptyLoanElement.title).isDisplayed()) {
    await expect(await ComponentPage.elementByDesc(emptyLoanElement.subtitle)).toBeDisplayed();
    await expect(await ComponentPage.elementByDesc(emptyLoanElement.content)).toBeDisplayed();
    await expect(await ComponentPage.elementByDesc(emptyLoanElement.button)).toBeDisplayed();
  } else {
    await expect(await ComponentPage.elementByDesc('No. Kontrak:')).toBeDisplayed();
  }
});

Then(/^loan management displayed contract list$/, async function () {
  const emptyLoanElement = {
    title: 'Verifikasi Akun Anda',
    subtitle: 'Untuk kenyamanan akses informasi kontrak, silakan verifikasi data diri.',
    content: 'Informasi Kontrak hanya tersedia untuk Produk Jaminan BPKB Mobil & Motor',
    button: 'Verifikasi Sekarang'
  };

  if (await ComponentPage.elementByDesc(emptyLoanElement.title).isDisplayed()) {
    await expect(await ComponentPage.elementByDesc(emptyLoanElement.subtitle)).toBeDisplayed();
    await expect(await ComponentPage.elementByDesc(emptyLoanElement.content)).toBeDisplayed();
    await expect(await ComponentPage.elementByDesc(emptyLoanElement.button)).toBeDisplayed();
  } else {
    await expect(await ComponentPage.elementByDesc('No. Kontrak:')).toBeDisplayed();
  }
});
