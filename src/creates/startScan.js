const { APPLICATION_FIELD, SCAN_TYPES } = require('../constants');
const { apiBaseUrl, requestJson, withId } = require('../utils');

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const body = await requestJson(z, bundle, {
    method: 'POST',
    url: `${apiBaseUrl()}/applications/${input.application_id}/scans`,
    body: {
      scan_type: input.scan_type
    }
  });
  return withId(body, 'batch_id');
};

module.exports = {
  key: 'start_scan',
  noun: 'Scan',
  display: {
    label: 'Start Scan',
    description: 'Starts a Kolega.dev scan for an application.'
  },
  operation: {
    perform,
    inputFields: [
      APPLICATION_FIELD,
      {
        key: 'scan_type',
        label: 'Scan Type',
        required: true,
        choices: SCAN_TYPES,
        default: 'semgrep_scan'
      }
    ],
    sample: {
      id: 'batch_123',
      batch_id: 'batch_123',
      application_id: 'app_123',
      scan_type: 'semgrep_scan',
      status: 'queued'
    }
  }
};
