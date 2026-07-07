const axios = require('axios');
const fs = require('fs');
const path = require('path');
const { loadEnvFromJson } = require('./readJson.js');
const env = loadEnvFromJson();

class ZephyrAPI {
  constructor() {
    this.baseUrl = env.zephyr.baseUrl;
    this.accountId = env.zephyr.accountId;
    this.apiKey = env.zephyr.apiKey;
  }

  async getProject(key, value) {
    const fixtureFilePath = path.resolve(__dirname, '../support/projects.json');

    try {
      const fileContent = await fs.promises.readFile(fixtureFilePath, 'utf-8');
      const projects = JSON.parse(fileContent).projects;
      const project = projects.find((p) => p[key] === value);
      return project;
    } catch (err) {
      console.error('Error reading project file:', err);
      throw err;
    }
  }

  async getTestCaseStatusId(projectKey, testStatus) {
    const project = await this.getProject('key', projectKey);
    const statusId = testStatus === 'Pass' ? project.tcStatus.automated : project.tcStatus.failed;
    return statusId;
  }

  async getTestCaseByTestCaseKey(testCaseKey) {
    try {
      const response = await axios.get(`${this.baseUrl}/testcases/${testCaseKey}`, {
        headers: {
          Authorization: `Bearer ${this.apiKey}`
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching test case:', error);
      throw error;
    }
  }

  async updateTestCaseByTestCaseKey(testCaseKey, testCaseJson) {
    try {
      const response = await axios.put(`${this.baseUrl}/testcases/${testCaseKey}`, testCaseJson, {
        headers: {
          Authorization: `Bearer ${this.apiKey}`
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error updating test case:', error);
      throw error;
    }
  }

  async updateBDDScriptByTestCaseKey(projectKey, testCaseKey, bddScript, testStatus) {
    try {
      const statusId = await this.getTestCaseStatusId(projectKey, testStatus);
      const testCase = await this.getTestCaseByTestCaseKey(testCaseKey);
      testCase.status.id = statusId;
      testCase.customFields = {
        ...testCase.customFields,
        'BDD Script': bddScript
      };

      await this.updateTestCaseByTestCaseKey(testCaseKey, testCase);
    } catch (error) {
      console.error('Error updating BDD script:', error);
      throw error;
    }
  }

  async addTestExecution(projectKey, testCaseKey, testCycleKey, testStatus, testComment) {
    try {
      const response = await axios.post(
        `${this.baseUrl}/testexecutions`,
        {
          projectKey: projectKey,
          testCaseKey: testCaseKey,
          testCycleKey: testCycleKey,
          statusName: testStatus,
          executedById: this.accountId,
          assignedToId: this.accountId,
          comment: testComment
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error adding test execution:', error);
      throw error;
    }
  }

  async addTestCycle(projectKey, name, folderId) {
    try {
      const response = await axios.post(
        `${this.baseUrl}/testcycles`,
        {
          projectKey: projectKey,
          name: name,
          folderId: folderId
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`
          }
        }
      );
      return response.data.key;
    } catch (error) {
      console.error('Error adding test testcycle:', error);
      throw error;
    }
  }
}

module.exports.ZephyrAPI = ZephyrAPI;
