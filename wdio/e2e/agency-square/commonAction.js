import loginPage from '../../pom/agency-square/login/loginPage.js';
import homePage from '../../pom/agency-square/home/homePage.js';

export async function checkPopup() {
  if (await isElementExist(loginPage.buttonWarningUpdate())) {
    await driver.elementClick(loginPage.buttonWarningUpdate());
  }
  if (await isElementExist(homePage.buttonClose())) {
    await driver.elementClick(homePage.buttonClose());
  }
}
export async function generateRandomPhoneNumber() {
  const prefix = '82254';
  const restOfNumber = Math.random().toString().slice(2, 10);
  const phoneNumber = `${prefix}${restOfNumber}`;
  return phoneNumber;
}

export async function generateAgentName() {
  const randomLetters = String.fromCharCode(65 + Math.floor(Math.random() * 25)) + String.fromCharCode(65 + Math.floor(Math.random() * 25));

  const licenceNumber = `Automation ${randomLetters}`;
  return licenceNumber;
}

export async function isElementExist(element) {
  try {
    await driver.execute('flutter:waitFor', element, 3000);
    return true;
  } catch (e) {
    return false;
  }
}

export async function toCapitalCase(str) {
  return str
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function getStartDateInISOFormat() {
  const dateTime = new Date();

  // Setelah ini, dateTime akan memiliki tanggal pada awal minggu berjalan.
  dateTime.setUTCDate(dateTime.getUTCDate() - dateTime.getUTCDay());

  // Set the time to 00:00:00.000
  dateTime.setUTCHours(0);
  dateTime.setUTCMinutes(0);
  dateTime.setUTCSeconds(0);
  dateTime.setUTCMilliseconds(0);

  // Returns time in fixed UTC ISO format of 00:00:00.000 at the start of the current week
  // example output: 2023-11-19T00:00:00.000Z -> 19 Nov 2023, 00:00:00
  return dateTime.toISOString();
}

export async function getStartDate30DayAgo() {
  const dateTime = new Date();

  // Setelah ini, dateTime akan memiliki tanggal pada awal minggu berjalan.
  dateTime.setUTCDate(dateTime.getUTCDate() - 30);

  // Set the time to 00:00:00.000
  dateTime.setUTCHours(0);
  dateTime.setUTCMinutes(0);
  dateTime.setUTCSeconds(0);
  dateTime.setUTCMilliseconds(0);

  // Returns time in fixed UTC ISO format of 00:00:00.000 at the start of the current week
  // example output: 2023-11-19T00:00:00.000Z -> 19 Nov 2023, 00:00:00
  return dateTime.toISOString();
}

export async function getEndDateInISOFormat() {
  const dateTime = new Date();
  switch (dateTime.getUTCDay()) {
    case 0:
      dateTime.setUTCDate(dateTime.getUTCDate() + 6);
      break;
    case 1:
      dateTime.setUTCDate(dateTime.getUTCDate() + 5);
      break;
    case 2:
      dateTime.setUTCDate(dateTime.getUTCDate() + 4);
      break;
    case 3:
      dateTime.setUTCDate(dateTime.getUTCDate() + 3);
      break;
    case 4:
      dateTime.setUTCDate(dateTime.getUTCDate() + 2);
      break;
    case 5:
      dateTime.setUTCDate(dateTime.getUTCDate() + 1);
      break;
    case 6:
      dateTime.setUTCDate(dateTime.getUTCDate() - 0);
      break;
  }

  // Set the time to 00:00:00.000
  dateTime.setUTCHours(0);
  dateTime.setUTCMinutes(0);
  dateTime.setUTCSeconds(0);
  dateTime.setUTCMilliseconds(0);

  // Returns time in fixed UTC ISO format of 00:00:00.000 on the next day
  // example output: 2023-11-05T00:00:00.000Z -> 5 Nov 2023, 00:00:00
  return dateTime.toISOString();
}

export async function calculatePercentageDifference(performanceValue, targetValue) {
  // Jika targetValue adalah 0, kembalikan 0 untuk menghindari pembagian dengan nol
  if (targetValue === 0) return 0;

  // Hitung persentase pengurangan
  const difference = ((targetValue - performanceValue) / targetValue) * 100;

  // Kembalikan hasil dengan dua desimal
  return difference.toFixed(2);
}

export function getCurrentMonthAndYear() {
  const currentDate = new Date();
  const month = `0${currentDate.getMonth() + 1}`.slice(-2); // Selalu 2 digit untuk bulan
  const year = currentDate.getFullYear();

  return { month, year };
}
