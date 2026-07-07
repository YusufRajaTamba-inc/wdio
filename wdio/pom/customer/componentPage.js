export default class ComponentPage {
  static elementByDesc(keyword) {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"${keyword}")]`);
    }

    return $(`//*[contains(@content-desc,"${keyword}")]`);
  }

  static elementByText(keyword) {
    if (driver.isIOS) {
      return $(`//*[contains(@value,"${keyword}")]`);
    }

    return $(`//*[contains(@text,"${keyword}")]`);
  }

  static elementByAccessibilityId(keyword) {
    if (driver.isIOS) {
      return $(`~${keyword}`);
    }

    return $(`~${keyword}`);
  }

  static elementByHint(keyword) {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"${keyword}")]`);
    }
    return $(`//*[contains(@hint,"${keyword}")]`);
  }

  static elementByResourceId(keyword) {
    if (driver.isIOS) {
      return $(`//*[contains(@label,"${keyword}")]`);
    }
    return $(`//*[contains(@resource-id,"${keyword}")]`);
  }

  static backButton(pageHeader) {
    if (driver.isIOS) {
      return $(`//*[@name="${pageHeader}"]/preceding-sibling::*[1]`);
    }
    return $(`//*[@content-desc="${pageHeader}"]/preceding-sibling::*`);
  }

  static locationPermissionPopup() {
    if (driver.isIOS) {
      return $(`//*[contains(@name,"to use your location")]`);
    }
    return $(`//*[@resource-id="permission_message"]`);
  }

  static notificationPermissionPopup() {
    if (driver.isIOS) {
      return $(`//*[contains(@label,"Would Like to Send You Notifications") or contains(@label,"Push Notifications")]`);
    }
    return $(`//*[@resource-id="permission_message"]`);
  }

  static notificationPopup() {
    if (driver.isIOS) {
      return $(`//*[(@name="Aktifkan Notifikasi")]`);
    }
    return $(`//*[@resource-id="permission_message"]`);
  }

  static permissionAllowButton() {
    if (driver.isIOS) {
      return $(`//*[contains(@label,"Allow")]`);
    }
    return $(`//*[@resource-id="permission_allow_foreground_only_button"]`);
  }
}
