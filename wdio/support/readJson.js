const fs = require('fs');
const path = require('path');

module.exports.loadEnvFromJson = () => {
  const absolutePath = path.resolve(__dirname, '../../wdio.env.json');
  const jsonData = fs.readFileSync(absolutePath, 'utf8');
  return JSON.parse(jsonData);
};
