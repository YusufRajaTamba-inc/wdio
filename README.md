# WebdriverIO Test Automation

## **Prerequisites**

Before you continue, ensure you meet the following requirements:

- Version Appium: 2.x.x `npm i --location=global appium`
- Appium Flutter Driver `appium driver install --source=npm appium-flutter-driver`
- Appium UIAutomator2 Driver `appium driver install uiautomator2`
- All the necessary dependencies are checked from command `appium-doctor`
- Build Debug APK with [dependency](https://github.com/appium/appium-flutter-driver?tab=readme-ov-file#usage-and-requirement)
- Visual Code: https://code.visualstudio.com/
- Install dependency at current working directory: `npm install`

## **How to Run Example**

Lambda Run

```
LAMBDA_RUN=true LAMBDA_APP_ID=lt://APP1016041711724520367924687 DEVICE_TYPE=android DEVICE_NAME="Galaxy S23" PLATFORM_VERSION="13" SQUAD=digital-customer SPEC_PATTERN=wdio/e2e/digital-customer/**/*.feature npx wdio ./config/wdio.conf.js
```

Lambda Run with Specific Tag

```
LAMBDA_RUN=true LAMBDA_APP_ID=lt://APP10160301691751882172686100 DEVICE_TYPE=android SQUAD=digital-customer SPEC_PATTERN=wdio/e2e/digital-customer/**/*.feature npx wdio ./config/wdio.conf.js --cucumberOpts.tags='@DM-T143'
```

Local Run

```
DEVICE_TYPE=android SQUAD=digital-customer SPEC_PATTERN=wdio/e2e/digital-customer/**/*.feature npx wdio ./config/wdio.conf.js
```

Local Run with specific tag

```
DEVICE_TYPE=android SQUAD=digital-customer SPEC_PATTERN=wdio/e2e/digital-customer/**/*.feature npx wdio ./config/wdio.conf.js --cucumberOpts.tags='@DM-T582'
```

Do not forget to create `wdio.env.json` file beforehand, to set environment variables please collect from [here](https://docs.google.com/spreadsheets/d/1iqv09Fo3P_4_soctVDLjbCwMTjun02pf0D8SVcOFDy4/edit?gid=1624991982#gid=1624991982)

Do not forget to put the apk file in folder `app` beforehand, to set environment variables needed for your test

Do not forget to set your Zephyr test cycle on `wdio.config.js` file beforehand

```
const zephyrTestCycleKey = {
    ...
    QA: 'QA-R7'
}
```

Or if you want to run without uploading to Zephyr, just simply update this config

```
const zephyrUploadResult = false, //default value is false - true means upload test result to zephyr.
```

if you want to run locally,

1. Run Appium server on separate terminal using command `appium`
2. Update this value to `false` ini the `wdio.env.json`

## **Folder Structure**

```
Folder structure of UI test
    wdio
    ├── app                           # APK Build folder
    ├── e2e                           # E2E tests folder
    │   ├── agency-square             # Platform folder
    │   │   ├── login                 # Feature folder
    │   │   │   ├── login.feature     # Feature file
    │   │   │   ├── login.js          # Step definitions file
    ├── pom                           # Page object folder
    │   ├── agency-square             # Platform folder
    │   │   ├── loginPage.js          # Page object class
    ├── support                       # Support folder includes zephyr integration
    ├── wdio.config.js                # Configuration file
    ├── wdio.env.json                 # Environment configuration (ie URL, API Key, Credentials), never pushed to repo
    └── ...
```
