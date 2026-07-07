const { config } = require('./wdio-shared.conf');
const { loadEnvFromJson } = require('../wdio/support/readJson.js');
const { join } = require('path');
const env = loadEnvFromJson();
const glob = require('glob');

if (!process.env.DEVICE_TYPE) {
  throw new Error('No DEVICE_TYPE value provided. Example: DEVICE_TYPE=android or DEVICE_TYPE=ios');
}

if (!process.env.SQUAD) {
  throw new Error('No SQUAD value provided. Example: SQUAD=agencyARE');
}

if (!process.env.SPEC_PATTERN) {
  throw new Error('No SPEC_PATTERN value provided. Example: SPEC_PATTERN=wdio/e2e/**/*.feature');
}

const PARALLEL = process.env.PARALLEL ? process.env.PARALLEL : 1;
const DEVICE_TYPE = process.env.DEVICE_TYPE;
const SQUAD = process.env.SQUAD;
const SPEC_PATTERN = process.env.SPEC_PATTERN;

let capabilities = [];
for (let i = 0; i < PARALLEL; i++) {
  const deviceConfig = env.devicesConfig[DEVICE_TYPE][i];
  const caps = {
    'appium:platformName': DEVICE_TYPE,
    'appium:orientation': 'PORTRAIT',
    'appium:automationName': env[SQUAD][`${DEVICE_TYPE}AutomationName`],
    'appium:udid': deviceConfig.udid,
    'appium:app': join(process.cwd(), env[SQUAD][`${DEVICE_TYPE.toLocaleLowerCase()}AppPath`]),
    'appium:ignoreHiddenApiPolicyError': true,
    // 'appium:noReset': true,
    port: deviceConfig.port,
    specs: []
  };
  const grantPermission = DEVICE_TYPE === 'ios' ? 'appium:autoAcceptAlerts' : 'appium:autoGrantPermissions';
  caps[grantPermission] = true;
  capabilities.push(caps);
}

const allSpecs = glob.sync(SPEC_PATTERN);
for (let i = 0; i < allSpecs.length; i++) {
  capabilities[i % capabilities.length].specs.push(process.cwd() + '/' + allSpecs[i]);
}
config.maxInstances = capabilities.length;
config.capabilities = capabilities;

module.exports.config = config;
