import RandomGenerator from '@support/RandomGenerator';
import { getEnv } from '@e2e/digital-customer/commonAction';

const ASSET = {
  '4W': {
    vehicleBrand: 'DAIHATSU',
    vehicleModel: 'SIGRA',
    vehicleType: 'R 1.2 AT',
    vehicleYear: '2024',
    vehicleCode: {
      brand: 'DAIHATSU',
      model: 'DAIHATSU.SIGRA',
      type: 'DAIHATSU.SIGRA.R12AT"'
    },
    loanAmount: '60000000',
    loanTenor: 30
  },
  '2W': {
    vehicleBrand: 'YAMAHA',
    vehicleModel: 'FAZZIO',
    vehicleType: '125',
    vehicleYear: '2024',
    vehicleCode: {
      brand: 'MTRYAMAHA',
      model: 'MTRYAMAHA.FAZZIO',
      type: 'MTRYAMAHA.FAZZIO.125'
    },
    loanAmount: '12000000',
    loanTenor: 18
  }
};

const CUSTOMER = {
  '4W': {
    fullname: 'ASIFAH UMMAIROH',
    nik: `111115700889${RandomGenerator.generateNumeric(4)}`,
    phoneNumber: generateRandomPhoneNumber(),
    gender: 'Perempuan',
    birthDate: '30-08-2005',
    birthPlace: 'JAKARTA'
  },
  '2W': {
    fullname: 'IRFAN JURUMUDI',
    nik: `111111280493${RandomGenerator.generateNumeric(4)}`,
    phoneNumber: generateRandomPhoneNumber(),
    gender: 'Laki-laki',
    birthDate: '28-04-2005',
    birthPlace: 'JAMBI',
    bpkbOwnership: 'Atas nama sendiri/pasangan',
    workField: 'Karyawan',
    homeOwnership: 'Sendiri',
    education: 'SMA atau Sederajat'
  }
};

export function generateRandomPhoneNumber() {
  return `80${RandomGenerator.generateNumeric(8)}`;
}

const phoneNumber = generateRandomPhoneNumber();
let generatedPlateNumber = null;
let cachedCustomerPayload = null;

function generateCustomerPayload() {
  if (cachedCustomerPayload) return cachedCustomerPayload;

  if (!generatedPlateNumber) {
    generatedPlateNumber = RandomGenerator.generateVehiclePlate().toUpperCase();
  }

  cachedCustomerPayload = {
    phoneNumber: phoneNumber,
    education: 'SMA atau Sederajat',
    email: RandomGenerator.generateEmailAddress('customer4W'),
    address: `JL ${RandomGenerator.generateAlphabet(5)} ${RandomGenerator.generateAlphabet(5)}`,
    fullAddress: 'Silalas',
    rt: RandomGenerator.generateNumeric(2),
    rw: RandomGenerator.generateNumeric(2),
    loanAmount: '80000000',
    loanTenor: 30,
    bpkbOwnership: 'Atas nama sendiri/pasangan',
    bpkbPosition: 'Lunas dan tersedia',
    stnkStatus: 'Aktif',
    vehicleTax: 'Pajak Hidup',
    plateNumber: generatedPlateNumber,
    workField: 'Karyawan',
    lengthOfWork: '10 s/d < 15 tahun',
    monthlyIncome: 10000000,
    extraIncome: 5000000,
    homeOwnership: 'Sendiri',
    marriageStatus: 'Menikah',
    spousePhoneNumber: `81${RandomGenerator.generateNumeric(10)}`,
    dependent: '1',
    motherName: `Mother Name ${RandomGenerator.generateAlphabet(4)}`,
    relativeName: `Relative Name ${RandomGenerator.generateAlphabet(4)}`,
    relativePhoneNumber: `81${RandomGenerator.generateNumeric(10)}`,
    spouseNik: '1807056109910009',
    spouseName: `ELEN NOVIYANTI`,
    spouseBirthPlace: 'Wonokarto',
    spouseBirthDate: '21-09-2006'
  };

  return cachedCustomerPayload;
}

function updateCustomerPayload() {
  return {
    phoneNumber: getEnv().minimumPhoneNumber,
    education: 'SMP',
    email: 'updatecustomer@email.test',
    fullAddress: 'Update Jalan Raya',
    rt: 22,
    rw: 33,
    domicileAddress: 'Ladang Peris',
    lengthOfWork: '>= 20 tahun',
    monthlyIncome: 24539000,
    workField: 'Wiraswasta',
    homeOwnership: 'Kontrak bulanan'
  };
}

let customer;

export function setCustomerByProductType(type) {
  let assetData = ASSET['2W'];
  let customerData = CUSTOMER['2W'];
  if (type === '4W') {
    assetData = ASSET['4W'];
    customerData = CUSTOMER['4W'];
  }

  customer = {
    ...generateCustomerPayload(),
    ...customerData,
    ...assetData
  };
}

export function setCustomerByKey(obj) {
  customer = {
    ...getCustomer(),
    ...obj
  };
}

export function getCustomer() {
  return customer;
}

export function updateCustomer() {
  return updateCustomerPayload();
}

export function resetGeneratedPlateNumber() {
  generatedPlateNumber = null;
}

export function setGeneratedPlateNumber(plateNumber) {
  generatedPlateNumber = plateNumber;
}

export function resetCachedCustomerPayload() {
  cachedCustomerPayload = null;
}
