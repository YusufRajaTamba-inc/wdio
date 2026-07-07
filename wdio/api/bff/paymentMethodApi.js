import { loadEnvFromJson } from '@support/readJson';
import axios from 'axios';
const ENV = loadEnvFromJson();

export default class PaymentMethod {
  constructor() {
    this.baseUrl = ENV['digital-customer'].bff.baseUrl;
    this.apiSecret = ENV['digital-customer'].bff.apiSecret;
  }

  async getPaymentMethodAPI() {
    try {
      const response = await axios({
        method: 'GET',
        url: `${this.baseUrl}/v1/static/config/PAYMENT_METHOD/1.0.0`,
        headers: {
          Accept: '*/*',
          'api-secret': this.apiSecret,
          'x-app-version': 'v2.0.0',
          'x-app-platform': 'android'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to load payment methods');
    }
  }

  async getPaymentMethod() {
    const response = await this.getPaymentMethodAPI();
    return response;
  }
}
