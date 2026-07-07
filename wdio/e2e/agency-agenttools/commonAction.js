export async function formatDate(date) {
  const options = { day: '2-digit', month: 'short', year: 'numeric' };
  return date.toLocaleDateString('id-ID', options);
}

export async function getFormattedDateDaysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);

  const weekday = date.toLocaleDateString('id-ID', { weekday: 'long' });
  let day = date.toLocaleDateString('id-ID', { day: '2-digit' });
  day = parseInt(day, 10);
  const month = date.toLocaleDateString('id-ID', { month: 'long' });
  const year = date.toLocaleDateString('id-ID', { year: 'numeric' });

  return `${day}, ${weekday}, ${day} ${month} ${year}`;
}

export async function generateRandomPastTime(maxHoursAgo) {
  const now = new Date();
  const randomHoursAgo = Math.floor(Math.random() * maxHoursAgo) + 1;
  const randomPastTime = new Date(now.getTime() - randomHoursAgo * 60 * 60 * 1000);

  const year = randomPastTime.getFullYear();
  const month = String(randomPastTime.getMonth() + 1).padStart(2, '0');
  const day = String(randomPastTime.getDate()).padStart(2, '0');
  const hours = String(randomPastTime.getHours()).padStart(2, '0');
  const minutes = String(randomPastTime.getMinutes()).padStart(2, '0');
  const seconds = String(randomPastTime.getSeconds()).padStart(2, '0');

  const timezoneOffset = randomPastTime.getTimezoneOffset();
  const offsetSign = timezoneOffset > 0 ? '-' : '+';
  const offsetHours = String(Math.abs(Math.floor(timezoneOffset / 60))).padStart(2, '0');
  const offsetMinutes = String(Math.abs(timezoneOffset % 60)).padStart(2, '0');

  const timezoneString = `${offsetSign}${offsetHours}:${offsetMinutes}`;

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${randomPastTime.getMilliseconds()}${timezoneString}`;
}

export async function generateLicenseNumber() {
  function getRandomLetters(length) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return Array.from({ length }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
  }

  function getRandomNumbers(length) {
    return Array.from({ length }, () => Math.floor(Math.random() * 10)).join('');
  }
  const prefix = getRandomLetters(2);
  const number = getRandomNumbers(4);
  const suffix = getRandomLetters(2);
  const licenseNumber = `${prefix} ${number} ${suffix}`;
  return licenseNumber;
}
