import * as find from 'appium-flutter-finder';

export default class agentPerformanceFilter {
  static filterButton() {
    return find.byText('Filter');
  }
  static shortButtonAZ() {
    return find.byText('A-Z');
  }
  static shortButtonNTF() {
    return find.byText('Rerata NTF Tertinggi');
  }
  static levelingZero() {
    return find.byText('Zero');
  }
  static levelingBronze() {
    return find.byText('Bronze');
  }
  static levelingSilver() {
    return find.byText('Silver');
  }
  static levelingGold() {
    return find.byText('Gold');
  }
  static levelingPlatinum() {
    return find.byText('Platinum');
  }
  static buttonReset() {
    return find.byText('Reset');
  }
  static buttonTerapkan() {
    return find.byText('Terapkan');
  }
}
