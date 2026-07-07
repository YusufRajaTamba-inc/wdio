import * as find from 'appium-flutter-finder';

export default class maintainPage {
  static tabSchedule() {
    return find.byText('Schedule');
  }
  static tabAssignment() {
    return find.byText('Assignment');
  }
  static buttonTambahJadwal() {
    return find.byText('Tambah Jadwal');
  }
  static tabCall() {
    return find.byText('Call');
  }
  static tabMeeting() {
    return find.byText('Meeting');
  }
  static buttonAgentList() {
    return find.byValueKey('agent_field');
  }
  static agentList(marketingId) {
    return find.byValueKey(`agent_${marketingId}`);
  }
  static buttonLanjut() {
    return find.byText('Lanjut');
  }
  static buttonTanggal() {
    return find.byValueKey('date_field');
  }
  static buttonOke() {
    return find.byText('OKE');
  }
  static buttonJam() {
    return find.byValueKey('time_field');
  }
  static buttonLokasi() {
    return find.byValueKey('location_field');
  }
  static grantLocationAccess() {
    return driver.$('id=com.android.permissioncontroller:id/permission_allow_one_time_button');
  }
  static fieldSearchLocation() {
    return find.byValueKey('search_bar');
  }
  static listLocation(location) {
    return find.byValueKey(location);
  }
  static buttonSimpan() {
    return find.byText('Simpan');
  }
  static snackbarSuccess() {
    return find.byText('Berhasil menambah jadwal');
  }
  static buttonSetSchedule(assignmentId) {
    return find.descendant({
      of: find.byValueKey(`assignment_${assignmentId}`),
      matching: find.byText('Set Schedule')
    });
  }
}
