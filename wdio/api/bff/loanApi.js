import base64Image from '@fixtures/images/base64';
import { loadEnvFromJson } from '@support/readJson';
import axios from 'axios';
import AuthApi from './auth';
import moment from 'moment';
const ENV = loadEnvFromJson();
export default class LoanApi {
  constructor() {
    this.baseUrl = ENV['digital-customer'].bff.baseUrl;
  }

  async patchLoan(
    token,
    {
      product,
      customerFullname,
      customerNik,
      customerGender,
      customerBirthDate,
      customerBirthPlace,
      vehicleBrand,
      vehicleModel,
      vehicleType,
      vehicleYear,
      vehiclePlateNumber,
      loanAmount,
      loanTenor
    }
  ) {
    const response = await axios({
      method: 'patch',
      url: `${this.baseUrl}/v1/customer/loan/application`,
      data: this.generateBody({
        product,
        customerFullname,
        customerNik,
        customerGender,
        customerBirthDate,
        customerBirthPlace,
        vehicleBrand,
        vehicleModel,
        vehicleType,
        vehicleYear,
        vehiclePlateNumber,
        loanAmount,
        loanTenor
      }),
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${token}`,
        'x-app-version': 'v2.1.0',
        'x-app-platform': 'android'
      }
      // validateStatus: function (status) {
      //   return status < 500;
      // }
    });

    return response.data;
  }

  async postingLoan(token, submissionId) {
    const response = await axios({
      method: 'POST',
      url: `${this.baseUrl}/v1/customer/loan/application/${submissionId}`,
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${token}`,
        'x-app-version': 'v2.1.0',
        'x-app-platform': 'android'
      }
      // validateStatus: function (status) {
      //   return status < 500;
      // }
    });

    return response.data;
  }

  async createLoan(phoneNumber, data) {
    const auth = new AuthApi();
    const token = await auth.getToken(phoneNumber);
    const resPatchLoan = await this.patchLoan(token, data);
    return await this.postingLoan(token, resPatchLoan.loan_onboarding_submission_id);
  }

  generateBody({
    product,
    customerFullname,
    customerNik,
    customerGender,
    customerBirthDate,
    customerBirthPlace,
    vehicleBrand,
    vehicleModel,
    vehicleType,
    vehicleYear,
    vehiclePlateNumber,
    loanAmount,
    loanTenor
  }) {
    product = product == '4W' ? 1 : 2;
    customerGender = product == 'Laki-laki' ? 'M' : 'F';
    customerBirthDate = moment(customerBirthDate, 'DD-MM-YYYY').format('YYYY-MM-DD');
    vehicleYear = parseInt(vehicleYear);
    loanAmount = parseInt(loanAmount);
    loanTenor = parseInt(loanTenor);
    const body = {
      product_id: product,
      loan_schema_version: '1.0.0',
      vehicle_assets: [
        {
          fields: [
            { field_name: 'license_plate', value: vehiclePlateNumber },
            { field_name: 'vehicle_brand', value: vehicleBrand },
            { field_name: 'vehicle_model', value: vehicleModel },
            {
              field_name: 'vehicle_variant',
              value: vehicleType
            },
            { field_name: 'bpkb_status', value: 'on_hand' },
            { field_name: 'stnk_status', value: true },
            { field_name: 'loan_amount', value: loanAmount },
            { field_name: 'tenure', value: loanTenor },
            { field_name: 'manufacturing_year', value: vehicleYear },
            { field_name: 'tax_status', value: 'tax_paid_off' },
            { field_name: 'vehicle_ownership', value: 'Y' },
            { field_name: 'bpkb_ownership', value: '1' }
          ]
        }
      ],
      customer: {
        fields: [
          { field_name: 'email', value: 'gmail@gmail.com' },
          { field_name: 'monthly_income', value: 200000000 },
          { field_name: 'phone_number', value: '6281291274885' },
          { field_name: 'npwp_number', value: '953103819430000' },
          { field_name: 'ktp_marital_status', value: 'S' },
          { field_name: 'domicile_province_code', value: '12' },
          { field_name: 'domicile_city_code', value: '12.71' },
          { field_name: 'domicile_district_code', value: '12.71.05' },
          {
            field_name: 'domicile_sub_district_code',
            value: '12.71.05.1002'
          },
          { field_name: 'marital_status', value: 'S' },
          { field_name: 'home_ownership', value: 'SD' },
          { field_name: 'ktp_occupation', value: 'Karyawan' },
          { field_name: 'duration_of_work', value: 'LESS_THAN_5' },
          { field_name: 'dependent_number', value: 0 },
          {
            field_name: 'domicile_address_detail',
            value: 'Silalas Medan Sumatera Utara'
          },
          { field_name: 'education', value: 'SLTA' },
          { field_name: 'occupation', value: 'M' },
          { field_name: 'birth_place_code', value: '32.78' },
          {
            field_name: 'ktp_address_detail',
            value: 'Perum kota serang baru blok d6 no 17'
          },
          { field_name: 'ktp_province_code', value: '12' },
          { field_name: 'ktp_city_code', value: '12.71' },
          { field_name: 'ktp_district_code', value: '12.71.05' },
          { field_name: 'ktp_sub_district_code', value: '12.71.05.1002' },
          { field_name: 'map_location', value: ' ' },
          { field_name: 'full_name', value: customerFullname },
          { field_name: 'ktp_number', value: customerNik },
          { field_name: 'birth_date', value: customerBirthDate },
          { field_name: 'birth_place', value: customerBirthPlace },
          { field_name: 'gender', value: customerGender },
          {
            field_name: 'ktp_photo',
            value: base64Image
          },
          {
            field_name: 'selfie_photo',
            value: base64Image
          }
        ]
      },
      customer_spouse: { fields: [] }
    };
    return body;
  }
}
