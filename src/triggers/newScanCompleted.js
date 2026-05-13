const { APPLICATION_FIELD, SCAN_TYPES } = require('../constants');
const { apiBaseUrl, getItems, requestJson, withId } = require('../utils');

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const body = await requestJson(z, bundle, {
    url: `${apiBaseUrl()}/applications/${input.application_id}/scans`,
    params: {
      status: 'completed',
      scan_type: input.scan_type || undefined,
      limit: 100,
      skip: 0
    }
  });
  return getItems(body).map((scan) => withId(scan, 'batch_id'));
};

module.exports = {
  key: 'new_scan_completed',
  noun: 'Scan',
  display: {
    label: 'New Scan Completed',
    description: 'Triggers when a Kolega.dev scan batch completes.'
  },
  operation: {
    perform,
    inputFields: [
      APPLICATION_FIELD,
      { key: 'scan_type', label: 'Scan Type', required: false, choices: SCAN_TYPES }
    ],
    sample: {
      id: 'batch_123',
      batch_id: 'batch_123',
      application_id: 'app_123',
      scan_type: 'semgrep_scan',
      status: 'completed',
      findings_count: 4,
      completed_at: '2026-05-13T08:00:00Z'
    },
    outputFields: [
      { key: 'batch_id', label: 'Scan Batch ID' },
      { key: 'application_id', label: 'Application ID' },
      { key: 'scan_type', label: 'Scan Type' },
      { key: 'status', label: 'Status' },
      { key: 'completed_at', label: 'Completed At' }
    ]
  }
};
