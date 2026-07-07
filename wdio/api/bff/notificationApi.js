import axios from 'axios';
import AuthApi from './auth';
import { getEnv } from '@e2e/digital-customer/commonAction';

export default class Notification {
  constructor() {
    this.baseUrl = getEnv().bff.baseUrl;
  }

  async getListNotificationApi(token) {
    try {
      const response = await axios({
        method: 'GET',
        url: `${this.baseUrl}/v1/customer/notifications?pagination.page_number=1&pagination.page_size=3`,
        headers: {
          Accept: '*/*',
          Authorization: `Bearer ${token}`,
          'x-app-version': 'v2.1.0',
          'x-app-platform': 'android'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to load payment methods');
    }
  }

  async getListNotification() {
    const auth = new AuthApi();
    const token = await auth.getToken(getEnv().phoneNumber);
    const response = await this.getListNotificationApi(token);

    return response;
  }
}
