import * as find from 'appium-flutter-finder';

export default class homePage {
  static buttonAlert() {
    return find.byText('Lihat Perubahan');
  }
  static buttonBack() {
    return find.byValueKey('back_button');
  }
  static buttonRecruitmen() {
    return find.byValueKey('recruitment_menu');
  }
  static buttonMaintain() {
    return find.byValueKey('maintain_menu');
  }
  static buttonLeadsTracker() {
    return find.byValueKey('leads_tracker_menu');
  }
  static buttonCalculator() {
    return find.byValueKey('loan_calculator_menu');
  }
  static buttonClose() {
    return find.byValueKey('close_button');
  }
  static tabHome() {
    return find.byValueKey('menu_button');
  }
  static menuKPI() {
    return find.byText('KPI & Insentif');
  }
  static performa() {
    return find.byText('Performa');
  }
  static laporan() {
    return find.byText('Laporan');
  }
  static notificationIcon() {
    return find.byValueKey('notification');
  }
  static agncyNews() {
    return find.byText('Agency News');
  }
  static buttonCoachmark() {
    return find.byText('Skip');
  }
  static bottomsheetReminder() {
    return find.byText('Perhatian');
  }
  static akunMenu() {
    return find.byText('Akun');
  }
  static myAgent() {
    return find.byValueKey('agent_performance_menu');
  }
}

// module.exports = new homePage();
