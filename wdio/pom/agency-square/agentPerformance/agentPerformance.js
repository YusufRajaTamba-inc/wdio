import * as find from 'appium-flutter-finder';

export default class agentPerformance {
  static agentCard(marketingId) {
    return find.byValueKey(`agent_${marketingId}`);
  }
  static checkDataAgent(marketingId, text) {
    return find.descendant({
      of: find.byValueKey(`agent_${marketingId}`),
      matching: find.byText(text)
    });
  }
  static checkdata(data) {
    return find.byText(data);
  }
  static performaMenu() {
    return find.text('Performa');
  }
  static LeadsMenu() {
    return find.byText('Leads');
  }
  static targetNtf() {
    return find.descendant({
      of: find.byValueKey('target_ntf')
    });
  }
  static checkPerformaData(data) {
    return find.byText(`Kurang Rp ${data.toLocaleString()}`);
  }
}
