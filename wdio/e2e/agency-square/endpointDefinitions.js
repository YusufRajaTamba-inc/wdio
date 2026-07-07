import axios from 'axios';
const instance = axios.create();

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

import { loadEnvFromJson } from '@support/readJson.js';
const env = loadEnvFromJson();
import { getCurrentMonthAndYear, getEndDateInISOFormat, getStartDate30DayAgo, getStartDateInISOFormat } from './commonAction.js';
const statusProspek = [
  'LEAD_PENDING',
  'LEAD_EXPIRED',
  'VERIFIED',
  'ADDRESS_PROVIDED',
  'BASIC_INFO_PROVIDED',
  'COMPLETED_INFO',
  'WAIT_VERIFICATION',
  'USER_CONFIRMED',
  'SUBMITTED_SALESTRAX',
  'SURVEY',
  'APPROVED',
  'DISBURSED',
  'CANCEL',
  'REJECTED'
];
const statusHasil = [
  'READY_FOR_GO_LIVE',
  'GO_LIVE_IN_PROGRESS',
  'GO_LIVE',
  'DONE_GO_LIVE',
  'DISBURSED',
  'CANCEL',
  'REJECTED',
  'REJECTED_BLACKLIST_AREA',
  'APPROVED'
];
export async function getTokenARE(username, password) {
  const options = {
    method: 'POST',
    url: `${env[process.env.SQUAD].baseUrl}/keycloak/realms/Bravo/protocol/openid-connect/token`,
    headers: {
      Accept: '*/*',
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    data: new URLSearchParams({
      client_id: `${env[process.env.SQUAD].client_id}`,
      client_secret: `${env[process.env.SQUAD].client_secret}`,
      username: username,
      password: password,
      grant_type: 'password',
      scope: 'openid iam email profile'
    })
  };

  try {
    const response = await axios(options);
    return response.data.access_token;
  } catch (error) {
    console.error('Error getting token:', error);
    throw error;
  }
}

//MaintainActivity
export async function getMaintainable() {
  const res = await driver.call(async () => {
    return await axios.get(
      `${
        env[process.env.SQUAD].baseUrl
      }/agent/v1/agent/maintainable?are_id=fahmi1465&branch_id=465&product_id=1&start_date=${await getStartDateInISOFormat()}&end_date=${await getEndDateInISOFormat()}`,
      {
        headers: {
          'api-secret': `${env[process.env.SQUAD].api_secret}`
        }
      }
    );
  });
  const resSort = res.data.data.sort((a, b) => a.agent_confins.emp_name.localeCompare(b.agent_confins.emp_name));
  return resSort;
}

export async function profile(token) {
  const res = await driver.call(async () => {
    return await instance.get(`${env[process.env.SQUAD].baseUrl}/agency/v2/are/profile)}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });
  return res;
}

export async function getAssignmentList() {
  const res = await driver.call(async () => {
    return await axios.get(
      `${
        env[process.env.SQUAD].baseUrl
      }/agent/v1/maintain/assignment?are_marketing_id=fahmi1465&sort=agent.emp_name%2CASC&end_date=${await getEndDateInISOFormat()}&start_date=${await getStartDateInISOFormat()}`,
      {
        headers: {
          'api-secret': `${env[process.env.SQUAD].api_secret}`
        }
      }
    );
  });
  const resSort = res.data.data.sort((a, b) => a.agent_confins.emp_name.localeCompare(b.agent_confins.emp_name));
  return resSort;
}

//RecruitActivity
export async function getOngoingRecruit() {
  const res = await driver.call(async () => {
    return await axios.get(
      `${
        env[process.env.SQUAD].baseUrl
      }/agent/v1/recruit/agents?are_marketing_id=fahmi1465&start_date=${await getStartDate30DayAgo()}&end_date=${await getEndDateInISOFormat()}&recruit_status=ONGOING&with_deleted=false&unpaged=false&page=0&size=50&sort=created_at%2CASC`,
      {
        headers: {
          'api-secret': `${env[process.env.SQUAD].api_secret}`
        }
      }
    );
  });
  return res;
}

export async function getHistoriRekrutmen() {
  const res = await driver.call(async () => {
    return await axios.get(
      `${
        env[process.env.SQUAD].baseUrl
      }/agent/v1/recruit/agents?are_marketing_id=fahmi1465&start_date=${await getStartDate30DayAgo()}&end_date=${await getEndDateInISOFormat()}&recruit_status=REGISTERED&recruit_status=FAILED&recruit_status=EXPIRED&with_deleted=false&unpaged=false&page=0&size=50&sort=created_at%2CASC`,
      {
        headers: {
          'api-secret': `${env[process.env.SQUAD].api_secret}`
        }
      }
    );
  });
  return res;
}

export async function getAreaPotensial() {
  const res = await driver.call(async () => {
    return await axios.get(
      `${
        env[process.env.SQUAD].baseUrl
      }/agent/v2/recruit/performance/area?date=${await getEndDateInISOFormat()}&are_marketing_id=fahmi1465`,
      {
        headers: {
          'api-secret': `${env[process.env.SQUAD].api_secret}`
        }
      }
    );
  });
  const sortedData = await res.data.data.sort((a, b) => {
    if (b.registered === a.registered) {
      return b.first_meet - a.first_meet;
    }
    return b.registered - a.registered;
  });

  return sortedData;
}

//LeadsTracker
export async function getreservedList(token) {
  const res = await driver.call(async () => {
    return await axios.get(`${env[process.env.SQUAD].baseUrl}/agency/v1/are/application/reserved/list?sort=CREATE_DATE_TIME,ASC`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });
  return res;
}

export async function getreservedDetail(token, bravoAgentID, applicationGroupID) {
  const res = await driver.call(async () => {
    return await axios.get(
      `${
        env[process.env.SQUAD].baseUrl
      }/agency/v1/are/application/reserved/detail?bravo_agent_id=${bravoAgentID}&application_group_id=${applicationGroupID}&sort=CREATE_DATE_TIME,ASC`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  });
  return res;
}

export async function getProspectList(token, status) {
  const res = await driver.call(async () => {
    return await axios.get(
      `${
        env[process.env.SQUAD].baseUrl
      }/agency/v1/are/application/prospect/list?status_filter_type=INCLUDE&sort=create_date_time,DESC&status=${
        status === 'prospek' ? statusProspek : statusHasil
      }`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  });
  return res;
}

export async function getAddress(address) {
  const res = await driver.call(async () => {
    return await axios.get(`${env[process.env.SQUAD].baseUrl}/onboarding/address/search?q=${address}&page=1`, {});
  });
  return res;
}

export async function getAgentList(token) {
  const res = await driver.call(async () => {
    return await axios.get(`${env[process.env.SQUAD].baseUrl}/agency/v1/are/agent/list`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });
  const sortedData = res.data.sort((a, b) => {
    const nameA = a.agent.agent_name.toUpperCase(); // Mengubah ke huruf kapital untuk perbandingan yang konsisten
    const nameB = b.agent.agent_name.toUpperCase();
    if (nameA < nameB) {
      return -1;
    }
    if (nameA > nameB) {
      return 1;
    }
    return 0;
  });

  return sortedData[0].agent.agent_name;
}
export async function getKPIIncentif(token) {
  const res = await driver.call(async () => {
    return await instance.get(
      `${env[process.env.SQUAD].baseUrl}/agency/v1/are/incentive/report?month=8&year=2024&program=Regular&type_project=Non+Project`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  });
  return res;
}

export async function getAREPerformance(token) {
  const res = await driver.call(async () => {
    return await instance.get(`${env[process.env.SQUAD].baseUrl}/agency/v2/are/performance?month=8&year=2024`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });
  return res;
}

export async function getNotification(token) {
  const res = await driver.call(async () => {
    return await instance.get(`${env[process.env.SQUAD].baseUrl}/agency/v1/notification`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });
  return res;
}

export async function getReportlist(token) {
  const res = await driver.call(async () => {
    return await instance.get(`${env[process.env.SQUAD].baseUrl}/agency/v1/maintain/schedule-report/agent`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });
  return res;
}

export async function getReportlistDetail(token, id) {
  const res = await driver.call(async () => {
    return await instance.get(`${env[process.env.SQUAD].baseUrl}/agency/v1/maintain/report/detail?schedule_report_id=${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });
  return res;
}

export async function getActionPlan(token) {
  const res = await driver.call(async () => {
    return await instance.get(`${env[process.env.SQUAD].baseUrl}/agency/v1/one-on-one/action-plan`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });
  return res;
}
export async function getSummary(token) {
  const { month, year } = await getCurrentMonthAndYear();
  const res = await driver.call(async () => {
    return await instance.get(`${env[process.env.SQUAD].baseUrl}/agency/v1/join-visit/summary?month=${month}&year=${year}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });
  return res;
}

export async function getJoinVisit(token) {
  const res = await driver.call(async () => {
    return await instance.get(
      `${
        env[process.env.SQUAD].baseUrl
      }/agency/v1/join-visit/report?start_date=${await getStartDate30DayAgo()}&end_date=${await getEndDateInISOFormat()}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  });
  return res;
}

export async function getAgencyNews(token) {
  const res = await driver.call(async () => {
    return await instance.get(
      `${
        env[process.env.SQUAD].baseUrl
      }/agency/v1/media/are-brochures?date=${await getEndDateInISOFormat()}&channel_type=UPDATES&media_type=IMAGE&media_type=DOCUMENT&page=0&limit=20`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  });
  return res;
}

export async function agentPerformanceList(token) {
  const res = await driver.call(async () => {
    return await instance.get(`${env[process.env.SQUAD].baseUrl}/agency/v2/are/agent/performa`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });
  const sortedData = res.sort((a, b) => a.agent_name.localeCompare(b.agent_name));
  return sortedData;
}

export async function agentPerformanceDetail(token, marektingId) {
  const res = await driver.call(async () => {
    return await instance.get(`${env[process.env.SQUAD].baseUrl}/agency/v1/agent/target/summary?marketing_id=${marektingId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  });
  return res;
}

export async function leadsAgent(token, bravoAgentId) {
  const res = await driver.call(async () => {
    return await instance.get(
      `${
        env[process.env.SQUAD].baseUrl
      }/agency/v1/are/application/reserved/list?bravo_agent_id=${bravoAgentId}&sort=CREATE_DATE_TIME%2CASC`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  });
  return res;
}
