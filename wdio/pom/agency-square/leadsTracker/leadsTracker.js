import * as find from 'appium-flutter-finder';

export default class leadsTracker {
  //leadSPage
  static buttonFilter() {
    return find.byValueKey('filter_chip_button');
  }
  static fieldAgent() {
    return find.byValueKey('agent_field');
  }
  static buttonLanjut() {
    return find.byText('Lanjut');
  }
  static buttonApply() {
    return find.byValueKey('apply_button');
  }
  static buttonReset() {
    return find.byValueKey('reset_button');
  }
  static filterSortChip() {
    return find.byValueKey('filter_sort_chip');
  }
  static cardLead(leadId) {
    return find.byValueKey(`lead_${leadId}`);
  }
  static CheckText(leadId, CheckText) {
    return find.descendant({
      of: find.byValueKey(`lead_${leadId}`),
      matching: find.byText(CheckText)
    });
  }
  static selectAgent(name) {
    return find.byText(name);
  }
  //prospectSPage & hasilPage
  static statusFiltertChip(status) {
    return find.byText(status);
  }
}
