const { APPLICATION_FIELD } = require('../constants');
const { apiBaseUrl, getItems, requestJson } = require('../utils');

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const body = await requestJson(z, bundle, {
    url: `${apiBaseUrl()}/applications/${input.application_id}/fixes`,
    params: {
      limit: 100,
      skip: 0
    }
  });
  return getItems(body).filter((fix) => fix.status === 'completed');
};

module.exports = {
  key: 'new_fix_completed',
  noun: 'Fix',
  display: {
    label: 'New Fix Completed',
    description: 'Triggers when a Kolega.dev AI fix completes.'
  },
  operation: {
    perform,
    inputFields: [APPLICATION_FIELD],
    sample: {
      id: 'fix_123',
      application_id: 'app_123',
      title: 'Replace eval with literal_eval',
      status: 'completed',
      source_repo: 'acme/widgets',
      created_at: '2026-05-13T08:00:00Z',
      completed_at: '2026-05-13T08:03:00Z'
    },
    outputFields: [
      { key: 'id', label: 'Fix ID' },
      { key: 'application_id', label: 'Application ID' },
      { key: 'title', label: 'Title' },
      { key: 'status', label: 'Status' },
      { key: 'source_repo', label: 'Source Repository' },
      { key: 'completed_at', label: 'Completed At' }
    ]
  }
};
