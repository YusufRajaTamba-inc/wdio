import * as find from 'appium-flutter-finder';

export default class agencyNews {
  static updatesPage() {
    return find.byText('Updates');
  }
  static bahanPromosiPage() {
    return find.byText('Bahan Promosi');
  }
  static programLoyalti() {
    return find.byText('Program Loyalti');
  }
  static materiTraining() {
    return find.byText('Materi Training');
  }
  static checkText(Text) {
    return find.byText(Text);
  }
  static videoPage() {
    return find.byText('Video');
  }
  static materiPage() {
    return find.byText('Materi');
  }
}

// module.exports = new homePage();
