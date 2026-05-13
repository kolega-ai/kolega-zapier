const { APPLICATION_FIELD } = require('../constants');
const { apiBaseUrl, requestJson } = require('../utils');

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const finding = await requestJson(z, bundle, {
    url: `${apiBaseUrl()}/applications/${input.application_id}/findings/${input.finding || input.finding_id}`
  });
  return [finding];
};

module.exports = {
  key: 'find_finding',
  noun: 'Finding',
  display: {
    label: 'Find Finding',
    description: 'Finds a Kolega.dev finding by id.'
  },
  operation: {
    perform,
    inputFields: [
      APPLICATION_FIELD,
      { key: 'finding', label: 'Finding ID', required: true }
    ],
    sample: {
      id: 'finding_123',
      application_id: 'app_123',
      severity: 'high',
      status: 'open',
      message: 'Use of eval detected.'
    }
  }
};
