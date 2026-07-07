import { Then } from '@wdio/cucumber-framework';
import { loadEnvFromJson } from '../../../support/readJson.js';
import loungePage from '../../../pom/agency-agenttools/lounge/loungePage.js';
import { generateOTP, getTokenAgentMarketing, getApplicationsSummary } from '../../../e2e/agency-agenttools/endpointDefinitions.js';

const env = loadEnvFromJson();
let transactionId;
const otp = '1111';
const startDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0];
const endDate = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).toISOString().split('T')[0];

Then('Agent Validate Sales Funnel in lounge page', async function () {
  const phone = env[process.env.SQUAD]?.phone4w;
  if (!phone) throw new Error('Phone number is not defined for the specified SQUAD');
  transactionId = await generateOTP(phone);
  console.log('Transaction ID:', transactionId);
  const accessToken = await getTokenAgentMarketing(transactionId, phone, otp);
  const response = await getApplicationsSummary(accessToken, startDate, endDate);
  if (!response || !response.data) throw new Error('Invalid response data');
  const goLiveValue = response.data.find((item) => item.name === 'Pencairan Berhasil')?.value || 0;
  const approvalProcessValue = response.data.find((item) => item.name === 'Proses Persetujuan')?.value || 0;
  const submissionProcessByAgentValue = response.data.find((item) => item.name === 'Proses Pengajuan Agent')?.value || 0;
  const surveyProcessValue = response.data.find((item) => item.name === 'Proses Survei')?.value || 0;
  const submissionProcessByCustomerValue = response.data.find((item) => item.name === 'Proses Pengajuan Konsumen')?.value || 0;
  const rejectedValue = response.data.find((item) => item.name === 'Ditolak/Batal/Kadaluwarsa')?.value || 0;
  const currentMonth = new Date().toLocaleString('id-ID', { month: 'long', year: 'numeric' });
  console.log('Current Month:', currentMonth);
  await loungePage.switchToNativeContext();
  await loungePage.currentMonth(currentMonth);
  expect(await loungePage.pengajuanAgentCount(submissionProcessByAgentValue)).toBeTruthy();
  expect(await loungePage.rejectCount(rejectedValue)).toBeTruthy();
  expect(await loungePage.pengajuanKonsumenCount(submissionProcessByCustomerValue)).toBeTruthy();
  expect(await loungePage.surveyCount(surveyProcessValue)).toBeTruthy();
  expect(await loungePage.goliveCount(goLiveValue)).toBeTruthy();
  expect(await loungePage.approvalProcessCount(approvalProcessValue)).toBeTruthy();
});
