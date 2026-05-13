const zapier = require('zapier-platform-core');

const authentication = require('./src/authentication');
const createFix = require('./src/creates/createFix');
const createPullRequest = require('./src/creates/createPullRequest');
const startScan = require('./src/creates/startScan');
const updateFindingStatus = require('./src/creates/updateFindingStatus');
const findFinding = require('./src/searches/findFinding');
const findFix = require('./src/searches/findFix');
const findScan = require('./src/searches/findScan');
const application = require('./src/triggers/application');
const newFinding = require('./src/triggers/newFinding');
const newFindingEvent = require('./src/triggers/newFindingEvent');
const newFixCompleted = require('./src/triggers/newFixCompleted');
const newScanCompleted = require('./src/triggers/newScanCompleted');
const { addApiKeyHeader, handleErrorResponse } = require('./src/utils');

module.exports = {
  version: require('./package.json').version,
  platformVersion: zapier.version,
  flags: {
    cleanInputData: false
  },
  authentication,
  beforeRequest: [addApiKeyHeader],
  afterResponse: [handleErrorResponse],
  triggers: {
    [application.key]: application,
    [newFindingEvent.key]: newFindingEvent,
    [newFinding.key]: newFinding,
    [newScanCompleted.key]: newScanCompleted,
    [newFixCompleted.key]: newFixCompleted
  },
  creates: {
    [startScan.key]: startScan,
    [updateFindingStatus.key]: updateFindingStatus,
    [createFix.key]: createFix,
    [createPullRequest.key]: createPullRequest
  },
  searches: {
    [findFinding.key]: findFinding,
    [findScan.key]: findScan,
    [findFix.key]: findFix
  }
};
