export async function isElementExist(element) {
  try {
    await driver.execute('flutter:waitFor', element, 2000);
    return true;
  } catch (e) {
    return false;
  }
}
