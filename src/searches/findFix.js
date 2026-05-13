const { APPLICATION_FIELD } = require('../constants');
const { apiBaseUrl, requestJson } = require('../utils');

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const fix = await requestJson(z, bundle, {
    url: `${apiBaseUrl()}/applications/${input.application_id}/fixes/${input.fix || input.fix_id}`
  });
  return [fix];
};

module.exports = {
  key: 'find_fix',
  noun: 'Fix',
  display: {
    label: 'Find Fix',
    description: 'Finds a Kolega.dev fix by id.'
  },
  operation: {
    perform,
    inputFields: [
      APPLICATION_FIELD,
      { key: 'fix', label: 'Fix ID', required: true }
    ],
    sample: {
      id: 'fix_123',
      application_id: 'app_123',
      title: 'Replace eval with literal_eval',
      status: 'completed'
    }
  }
};
