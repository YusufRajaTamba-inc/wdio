let SCREEN_SIZE;
export default class Keyboard {
  static async hideKeyboard() {
    try {
      if (driver.isIOS) {
        const doneButton = await $('~Done');
        if (await doneButton.isDisplayed()) {
          await doneButton.click();
        } else {
          SCREEN_SIZE = SCREEN_SIZE || (await driver.getWindowRect());
          await driver.performActions([
            {
              type: 'pointer',
              id: 'finger1',
              parameters: { pointerType: 'touch' },
              actions: [
                { type: 'pointerMove', duration: 0, x: SCREEN_SIZE.width * 0.2, y: SCREEN_SIZE.height * 0.1 },
                { type: 'pointerDown', button: 0 },
                { type: 'pointerUp', button: 0 }
              ]
            }
          ]);
        }
      } else {
        if (await driver.isKeyboardShown()) {
          await driver.hideKeyboard();
        }
      }
    } catch (error) {
      // skipp error keyboard, randomly device in lambdatest prevent to hide the keyboard meanwhile the keyboard is not showing.
      console.log('keyboard syntax error');
    }
  }
}
