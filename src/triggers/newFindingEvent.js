const { APPLICATION_FIELD, FINDING_EVENT_TYPES, SEVERITIES } = require('../constants');
const { apiBaseUrl, getItems, requestJson } = require('../utils');

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const body = await requestJson(z, bundle, {
    url: `${apiBaseUrl()}/finding-events`,
    params: {
      application_id: input.application_id || undefined,
      finding_id: input.finding || input.finding_id || undefined,
      scan_type: input.scan_type || undefined,
      severity: input.severity || undefined,
      event_type: input.event_type || undefined,
      limit: 100,
      skip: 0
    }
  });
  return getItems(body);
};

module.exports = {
  key: 'new_finding_event',
  noun: 'Finding Event',
  display: {
    label: 'New Finding Event',
    description: 'Triggers when a Kolega.dev finding lifecycle event is recorded.'
  },
  operation: {
    perform,
    inputFields: [
      { ...APPLICATION_FIELD, required: false },
      {
        key: 'event_type',
        label: 'Event Type',
        required: false,
        choices: FINDING_EVENT_TYPES
      },
      {
        key: 'severity',
        label: 'Severity',
        required: false,
        choices: SEVERITIES
      },
      {
        key: 'scan_type',
        label: 'Scan Type',
        required: false
      },
      {
        key: 'finding',
        label: 'Finding ID',
        required: false,
        helpText: 'Optional finding id to restrict events to one finding.'
      }
    ],
    sample: {
      id: 'event_123',
      application_id: 'app_123',
      finding_id: 'finding_123',
      event_type: 'detected',
      severity: 'high',
      check_id: 'python.lang.security.audit.eval',
      file_path: 'src/handler.py',
      event_timestamp: '2026-05-13T08:00:00Z'
    },
    outputFields: [
      { key: 'id', label: 'Event ID' },
      { key: 'application_id', label: 'Application ID' },
      { key: 'finding_id', label: 'Finding ID' },
      { key: 'event_type', label: 'Event Type' },
      { key: 'severity', label: 'Severity' },
      { key: 'check_id', label: 'Check ID' },
      { key: 'file_path', label: 'File Path' },
      { key: 'event_timestamp', label: 'Event Timestamp' }
    ]
  }
};
