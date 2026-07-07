export default class ReviewApplicationForm {
  static getFieldValueByFieldName(sectionName, fieldName) {
    if (driver.isIOS) {
      if (sectionName === '') {
        return $(`//*[@name="${fieldName}"]/following-sibling::*[1]`);
      }
      return $(`//*[@name="${sectionName}"]/parent::*/following-sibling::*[@name="${fieldName}"]/following-sibling::*[1]`);
    }
    if (sectionName === '') {
      return $(`//*[@content-desc="${fieldName}"][1]/following-sibling::android.view.View[1]`);
    }
    return $(
      `//*[@content-desc="${sectionName}"]/following-sibling::*[@content-desc="${fieldName}"][1]/following-sibling::android.view.View[1]`
    );
  }

  static editButton(sectionName) {
    if (driver.isIOS) {
      return $(`//*[@name="Ubah" and ./preceding-sibling::*[@name="${sectionName}"]]`);
    }
    return $(`//*[@content-desc="${sectionName}"]/*[@content-desc="Ubah"]`);
  }
}
