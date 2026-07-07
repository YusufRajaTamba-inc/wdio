const LAMBDA_RUN = process.env.LAMBDA_RUN ? process.env.LAMBDA_RUN : false;

module.exports = LAMBDA_RUN ? require('./wdio-lambda.conf') : require('./wdio-local.conf');
