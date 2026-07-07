import { loadEnvFromJson } from './readJson';
import { join } from 'path';
const ENV = loadEnvFromJson();

export default class AppiumHelper {
  static async resetApp() {
    const SQUAD = process.env.SQUAD;
    const APP_ID = ENV[SQUAD].appId;
    const DEVICE_TYPE = process.env.DEVICE_TYPE;
    if ((await driver.getContexts()) === 'FLUTTER') {
      await driver.switchContext('NATIVE_APP');
    }

    if (driver.isIOS) {
      if (process.env.LAMBDA_RUN) {
        await driver.reloadSession();
      } else {
        await driver.execute('mobile: removeApp', { bundleId: APP_ID });
        await driver.execute('mobile: installApp', { app: join(process.cwd(), ENV[SQUAD][`${DEVICE_TYPE.toLocaleLowerCase()}AppPath`]) });
        await driver.execute('mobile: launchApp', { bundleId: APP_ID });
      }
    } else {
      if (process.env.LAMBDA_RUN) {
        await driver.reloadSession();
      } else {
        await driver.execute('mobile: clearApp', { appId: APP_ID });
        await driver.execute('mobile: activateApp', { appId: APP_ID });
        await driver.execute('mobile: changePermissions', { permissions: 'all' });
      }
    }
  }

  static async sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
