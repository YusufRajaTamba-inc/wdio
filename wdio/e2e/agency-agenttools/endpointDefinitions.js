import axios from 'axios';
const instance = axios.create();
import { loadEnvFromJson } from '@support/readJson.js';
const env = loadEnvFromJson();

instance.interceptors.response.use(
  (response) => response, // Jika respons sukses, kembalikan seperti biasa
  (error) => {
    if (error.response && error.response.status === 404) {
      // Jika status kode 404, anggap sebagai respons normal
      return error.response;
    }
    return Promise.reject(error); // Jika error lain, lempar kembali error-nya
  }
);

export async function generateOTP(mobile) {
  const options = {
    method: 'POST',
    url: `${env[process.env.SQUAD].baseUrlAgentMarketing}/v1/agent/generate_otp?type=NEW`,
    headers: {
      accept: 'application/json',
      'content-type': 'application/json'
    },
    data: {
      mobile: `62${mobile}`
    }
  };

  try {
    const response = await axios(options).catch((error) => {
      console.error('Request failed with status code:', error.response ? error.response.status : 'No response');
      console.error('Request headers:', options.headers);
      console.error('Response body:', error.response ? error.response.data : 'No response data');
      throw error; // Rethrow the error after logging
    });
    // Check if transaction_id is present to avoid undefined errors
    if (response.data && response.data.transaction_id) {
      return response.data.transaction_id;
    } else {
      throw new Error('Transaction ID not received in response.');
    }
  } catch (error) {
    console.error('Error generating OTP:', error);
    throw error;
  }
}

export async function getTokenAgentMarketing(transactionId, mobile, otp) {
  const options = {
    method: 'POST',
    url: `${env[process.env.SQUAD].baseUrlAgentMarketing}/v1/agent/login`,
    headers: {
      accept: 'application/json',
      'content-type': 'application/json'
    },
    data: {
      transaction_id: transactionId,
      mobile: `62${mobile}`,
      otp: otp
    }
  };

  try {
    const response = await axios(options);
    return response.data.access_token;
  } catch (error) {
    console.error('Error getting token:', error);
    throw error;
  }
}

export async function getApplicationsSummary(token, startDate, endDate) {
  const options = {
    method: 'GET',
    url: `${env[process.env.SQUAD].baseUrlAgentMarketing}/v1/agent/applications/summary/group?start_date=${startDate}&end_date=${endDate}`,
    headers: {
      'user-agent': 'Dart/3.5 (dart:io)',
      accept: 'application/json',
      Authorization: `AuthBearer ${token}`
    }
  };

  try {
    const response = await axios(options);
    return response.data; // Assuming the response contains the desired data
  } catch (error) {
    console.error('Error fetching applications summary:', error);
    throw error;
  }
}

export async function postMaintainSchedule(areMarketingId, agentMarketingIds, visitTime) {
  const options = {
    method: 'POST',
    url: `${env[process.env.SQUAD].baseUrlAgent}/v1/maintain/schedule`,
    headers: {
      'api-secret': `${env[process.env.SQUAD].api_secret}`
    },
    data: {
      are_marketing_id: areMarketingId,
      agent_marketing_ids: agentMarketingIds,
      visit_type: 'MEETING',
      visit_time: visitTime,
      visit_location: {
        id: 'ChIJ73GGtZn-aS4RBqdiPhE5KPk',
        name: 'BFI Finance',
        address: 'Ruko Taman Borobudur 2, Jl. Borobudur Raya, Bencongan Indah, Kec. Klp. Dua, Kabupaten Tangerang, Banten 15138',
        lat: -6.21554,
        lng: 106.6022138
      },
      is_non_schedule: false
    }
  };

  try {
    const response = await axios(options);
    return response.data; // Return the entire response body for flexibility
  } catch (error) {
    console.error('Error posting maintain schedule:', error);
    throw error;
  }
}

export async function postMaintainReport(scheduleId, agentMarketingIds) {
  const reportTime = new Date();
  reportTime.setHours(reportTime.getHours() + 1);
  const formattedReportTime = reportTime.toISOString();

  const options = {
    method: 'POST',
    url: `${env[process.env.SQUAD].baseUrlAgent}/v1/maintain/report`,
    headers: {
      'api-secret': `${env[process.env.SQUAD].api_secret}`
    },
    data: {
      schedule_id: scheduleId,
      agent_marketing_ids: agentMarketingIds,
      visit_status: 'VISITED',
      visit_type: 'MEETING',
      visit_activity_type: 'Training',
      report_time: formattedReportTime,
      report_photo_document_id: 'a7b0ce62-a8d1-4eb9-9c36-0f71483b5301',
      report_notes: 'BISA Banget',
      report_location:
        '{"name":"BFI TOWER", "address":"MPV9+GH6, Jl. Aria Putra, Serua Indah, Kec. Ciputat, Kota Tangerang Selatan, Banten 15414", "lat":-6.2298714, "lng":106.6638781}'
    }
  };

  try {
    const response = await axios(options);
    return response.data; // Return the entire response body for flexibility
  } catch (error) {
    console.error('Error posting maintain report:', error);
    throw error;
  }
}

export async function postSubmitBravoLeadStepOneApplication(token, licensePlates, agentId) {
  const payload = {
    full_name: 'rusmin',
    ktp_number: '5367554463656667',
    phone_number: '6285156761055',
    product_id: 2,
    branch_survey_id: '418',
    license_plates: [licensePlates],
    address_info: {
      address_detail: 'Silalas',
      city_code: '12.71',
      city_name: 'Medan',
      district_code: '12.71.05',
      district_name: 'Medan Barat',
      province_code: '12',
      province_name: 'Sumatera Utara',
      sub_district_code: '12.71.05.1002',
      sub_district_name: 'Silalas',
      zip_code: '20114'
    },
    bravo_agent_id: agentId
  };

  const options = {
    method: 'POST',
    url: `${env[process.env.SQUAD].baseUrlOnboarding}/v2/agent/submit/bravo_lead_step_one_application`,
    headers: {
      'user-agent': 'Dart/3.5 (dart:io)',
      accept: 'application/json',
      Authorization: `Bearer ${token}`
    },
    data: payload
  };

  try {
    const response = await axios(options);
    return response.data;
  } catch (error) {
    console.error('Error submitting Bravo lead step one application:', error);
    throw error;
  }
}

export async function postSubmitVehicleAndAddressInfo(token, groupCode, groupId, appId) {
  const payload = {
    application_group_code: groupCode,
    application_group_id: groupId,
    applications: [
      {
        application_id: appId,
        vehicle_info: {
          bpkb_ownership: '1',
          bpkb_status: 'on_hand',
          brand_code: 'MTRHONDA',
          brand_name: 'HONDA',
          model_code: 'MTRHONDA.VARIO',
          model_name: 'VARIO',
          tax_status: 'tax_paid_off',
          variant_code: 'MTRHONDA.VARIO.160',
          variant_name: '160',
          vehicle_type: 'SCUTER',
          year: 2023,
          is_stnk_active: true,
          vehicle_licence_number: 'ZI 6935 EO'
        }
      }
    ],
    customer_information: {
      marriage_type: null
    }
  };

  const options = {
    method: 'POST',
    url: `${env[process.env.SQUAD].baseUrlOnboarding}/v2/agent/submit/lead/vehicle_and_address_info`,
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${token}`
    },
    data: payload
  };

  try {
    const response = await axios(options);
    return response.data;
  } catch (error) {
    console.error('Error submitting vehicle and address info:', error);
    throw error;
  }
}

export async function postSubmitLoanInfo(token, groupCode, groupId, appId) {
  const payload = {
    application_group_id: groupId,
    applications: [
      {
        application_id: appId,
        loan_info: {
          tenure_id: '2a52c7eb-a863-491e-b2f1-3da8e3487ef6',
          tenure: 18,
          proposed_loan_amount: 15500000,
          product_id: 2,
          package_id: 13,
          life_insurance_id: '11a3671e-6d64-4217-a14c-e349b99aa212',
          asset_insurance_id: '',
          over_50_years: false,
          customer_type: 'NEW',
          phone_number: '6285156761055'
        }
      }
    ],
    application_group_code: groupCode,
    platform: 'GENFI',
    device: 'WEB'
  };

  const options = {
    method: 'POST',
    url: `${env[process.env.SQUAD].baseUrlOnboarding}/v2/agent/lead/${groupId}/loan_info`,
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${token}`
    },
    data: payload
  };

  try {
    const response = await axios(options);
    return response.data;
  } catch (error) {
    console.error('Error submitting loan info:', error);
    throw error;
  }
}
