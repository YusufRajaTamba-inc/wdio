class LambdaHelper {
  static async injectImage(mediaUrl) {
    if (process.env.LAMBDA_RUN) {
      await driver.execute(`lambda-image-injection=${mediaUrl}`);
    }
  }

  static async changeNameOfTest(testName) {
    if (process.env.LAMBDA_RUN) {
      await driver.execute(`lambda-name=${testName}`);
    }
  }

  static async chageTestStatus(status) {
    if (process.env.LAMBDA_RUN) {
      await driver.execute(`lambda-status=${status}`);
    }
  }
}

module.exports.LambdaHelper = LambdaHelper;
