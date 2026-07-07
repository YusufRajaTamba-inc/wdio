import * as find from 'appium-flutter-finder';

export default class reportList {
  static buttonReportList() {
    return find.byText('Maintain');
  }
  static checkPage() {
    return find.byText('Laporan Maintain');
  }
  static fieldSearch() {
    return find.byValueKey('search_bar');
  }
  static filter() {
    return find.byText('filter');
  }
  static typeMeeting() {
    return find.byText('Meeting');
  }
  static typeCall() {
    return find.byText('Call');
  }
  static leveling(level) {
    return find.byText(level);
  }
  static statusVisit() {
    return find.byText('Visited');
  }
  static statusNotvisit() {
    return find.byText('Not Visited');
  }
  static rating(rating) {
    return find.byValueKey(`rating_${rating}_button`);
  }
  static buttonReset() {
    return find.byText('Reset');
  }
  static buttonTerapkan() {
    return find.byText('Terapkan');
  }
  static reportCard(id) {
    return find.byValueKey(`report_${id}`);
  }
  static backTop() {
    return find.byText('Back to Top');
  }
  static checkText(text) {
    return find.byText(text);
  }
}
