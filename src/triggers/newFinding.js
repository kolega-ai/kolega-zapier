const { APPLICATION_FIELD, FINDING_STATUSES, SEVERITIES } = require('../constants');
const { apiBaseUrl, getItems, requestJson } = require('../utils');

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const body = await requestJson(z, bundle, {
    url: `${apiBaseUrl()}/applications/${input.application_id}/findings`,
    params: {
      severity: input.severity || undefined,
      status: input.status || undefined,
      scan_type: input.scan_type || undefined,
      limit: 100,
      skip: 0
    }
  });
  return getItems(body);
};

module.exports = {
  key: 'new_finding',
  noun: 'Finding',
  display: {
    label: 'New Finding',
    description: 'Triggers when Kolega.dev returns a finding for an application.'
  },
  operation: {
    perform,
    inputFields: [
      APPLICATION_FIELD,
      { key: 'severity', label: 'Severity', required: false, choices: SEVERITIES },
      { key: 'status', label: 'Status', required: false, choices: FINDING_STATUSES },
      { key: 'scan_type', label: 'Scan Type', required: false }
    ],
    sample: {
      id: 'finding_123',
      application_id: 'app_123',
      check_id: 'python.lang.security.audit.eval',
      severity: 'high',
      status: 'open',
      file_path: 'src/handler.py',
      message: 'Use of eval detected.',
      scan_type: 'semgrep_scan'
    },
    outputFields: [
      { key: 'id', label: 'Finding ID' },
      { key: 'application_id', label: 'Application ID' },
      { key: 'check_id', label: 'Check ID' },
      { key: 'severity', label: 'Severity' },
      { key: 'status', label: 'Status' },
      { key: 'file_path', label: 'File Path' },
      { key: 'message', label: 'Message' },
      { key: 'scan_type', label: 'Scan Type' }
    ]
  }
};
