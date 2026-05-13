const { APPLICATION_FIELD } = require('../constants');
const { apiBaseUrl, requestJson, withId } = require('../utils');

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const scan = await requestJson(z, bundle, {
    url: `${apiBaseUrl()}/applications/${input.application_id}/scans/${input.scan || input.scan_id}`
  });
  return [withId(scan, 'batch_id')];
};

module.exports = {
  key: 'find_scan',
  noun: 'Scan',
  display: {
    label: 'Find Scan',
    description: 'Finds a Kolega.dev scan batch by id.'
  },
  operation: {
    perform,
    inputFields: [
      APPLICATION_FIELD,
      { key: 'scan', label: 'Scan Batch ID', required: true }
    ],
    sample: {
      id: 'batch_123',
      batch_id: 'batch_123',
      application_id: 'app_123',
      scan_type: 'semgrep_scan',
      status: 'completed'
    }
  }
};
