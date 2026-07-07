const { config } = require('./wdio-shared.conf');
const { loadEnvFromJson } = require('../wdio/support/readJson.js');
const env = loadEnvFromJson();
const glob = require('glob');
const moment = require('moment');

if (!process.env.DEVICE_TYPE) {
  throw new Error('No DEVICE_TYPE value provided. Example: DEVICE_TYPE=android or DEVICE_TYPE=ios');
}

if (!process.env.SQUAD) {
  throw new Error('No SQUAD value provided. Example: SQUAD=agencyARE');
}

if (!process.env.SPEC_PATTERN) {
  throw new Error('No SPEC_PATTERN value provided. Example: SPEC_PATTERN=wdio/e2e/**/*.feature');
}

if (!process.env.LAMBDA_APP_ID) {
  throw new Error('No LAMBDA_APP_ID value provided.');
}

const PARALLEL = parseInt(process.env.PARALLEL) ? parseInt(process.env.PARALLEL) : 1;
const DEVICE_TYPE = process.env.DEVICE_TYPE;
const SQUAD = process.env.SQUAD;
const SPEC_PATTERN = process.env.SPEC_PATTERN;
const DEVICE_NAME = process.env.DEVICE_NAME;
const PLATFORM_VERSION = process.env.PLATFORM_VERSION;
const APP = process.env.LAMBDA_APP_ID;

let capabilities = [];
for (let i = 0; i < PARALLEL; i++) {
  const caps = {
    enableImageInjection: true,
    platformName: DEVICE_TYPE,
    automationName: env[SQUAD][`${DEVICE_TYPE}AutomationName`],
    appiumVersion: '2.2.1',
    isRealMobile: true,
    app: APP,
    autoGrantPermissions: true,
    region: 'AP',
    network: true,
    video: true,
    w3c: true,
    specs: []
  };
  if (DEVICE_NAME) {
    caps.deviceName = DEVICE_NAME;
  }
  if (PLATFORM_VERSION) {
    caps.platformVersion = PLATFORM_VERSION;
  }

  caps.build = `[${SQUAD}][${DEVICE_TYPE}:${PLATFORM_VERSION ? PLATFORM_VERSION : DEVICE_NAME}][${moment().format('DD-MM-YY hh:mm')}]`;
  capabilities.push(caps);
}

config.services = [
  [
    'lambdatest',
    {
      tunnel: false
      // app_upload: true,
      // app: {
      //   app_name: env[SQUAD].appName,
      //   app_path: join(process.cwd(), env[SQUAD][`${DEVICE_TYPE}AppPath`]),
      //   enableCapability: true
      // }
    }
  ]
];

const allSpecs = glob.sync(SPEC_PATTERN);
for (let i = 0; i < allSpecs.length; i++) {
  capabilities[i % capabilities.length].specs.push(process.cwd() + '/' + allSpecs[i]);
}

config.maxInstances = capabilities.length;
config.capabilities = capabilities;

module.exports.config = {
  ...config,
  hostname: 'mobile-hub.lambdatest.com',
  path: '/wd/hub',
  port: 80,
  user: env.lambdaTest.username,
  key: env.lambdaTest.key
};
