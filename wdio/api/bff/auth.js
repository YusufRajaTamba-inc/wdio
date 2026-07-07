import { loadEnvFromJson } from '@support/readJson';
import axios from 'axios';
const ENV = loadEnvFromJson();
export default class AuthApi {
  constructor() {
    this.baseUrl = ENV['digital-customer'].bff.baseUrl;
  }

  async generateOTP(phoneNumber, type, id) {
    const response = await axios({
      method: 'POST',
      url: `${this.baseUrl}/v2/customer/auth/login-otp/obtain`,
      headers: {
        Accept: '*/*',
        'x-app-version': 'v2.1.0',
        'x-app-platform': 'android'
      },
      data: {
        phone_number: phoneNumber,
        delivery: type,
        integrity_id: id
      }
      // validateStatus: function (status) {
      //   return status < 500;
      // }
    });

    return response.data;
  }

  async validateOTP(transactionId, otpToken, phoneNumber, otp = '1111') {
    const response = await axios({
      method: 'POST',
      url: `${this.baseUrl}/v1/customer/auth/login-otp`,
      headers: {
        Accept: '*/*',
        'x-app-version': 'v2.1.0',
        'x-app-platform': 'android'
      },
      data: {
        transaction_id: transactionId,
        otp_token: otpToken,
        phone_number: phoneNumber,
        otp: otp
      }
      // validateStatus: function (status) {
      //   return status < 500;
      // }
    });

    return response.data;
  }

  async getToken(phoneNumber) {
    const otpResponse = await this.generateOTP(phoneNumber);
    const transactionId = otpResponse.transaction_id;
    const otpToken = otpResponse.otp_token;
    const resValidateOTP = await this.validateOTP(transactionId, otpToken, phoneNumber);

    return resValidateOTP.access_token.token;
  }
}
