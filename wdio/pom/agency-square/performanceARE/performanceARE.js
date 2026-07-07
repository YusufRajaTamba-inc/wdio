import * as find from 'appium-flutter-finder';

export default class performanceARE {
  static CheckText(variable, value) {
    return find.descendant({
      of: find.byValueKey(variable),
      matching: find.byText(`${value}`)
    });
  }
  static CheckTextPercent(variable, value) {
    return find.descendant({
      of: find.byValueKey(variable),
      matching: find.byText(`${value}%`)
    });
  }
  static CheckTextSelisih(variable, value) {
    return find.descendant({
      of: find.byValueKey(variable),
      matching: find.byText(`Rp ${value}`)
    });
  }
  static tabBar(tabBar) {
    return find.byText(tabBar);
  }
}
