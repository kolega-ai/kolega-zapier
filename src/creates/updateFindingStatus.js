const { APPLICATION_FIELD, FINDING_STATUSES } = require('../constants');
const { apiBaseUrl, requestJson } = require('../utils');

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  return requestJson(z, bundle, {
    method: 'PATCH',
    url: `${apiBaseUrl()}/applications/${input.application_id}/findings/${input.finding || input.finding_id}`,
    body: {
      status: input.status
    }
  });
};

module.exports = {
  key: 'update_finding_status',
  noun: 'Finding',
  display: {
    label: 'Update Finding Status',
    description: 'Updates the status of a Kolega.dev finding.'
  },
  operation: {
    perform,
    inputFields: [
      APPLICATION_FIELD,
      {
        key: 'finding',
        label: 'Finding ID',
        required: true,
        helpText: 'The Kolega.dev finding id to update.'
      },
      {
        key: 'status',
        label: 'Status',
        required: true,
        choices: FINDING_STATUSES
      }
    ],
    sample: {
      id: 'finding_123',
      application_id: 'app_123',
      status: 'resolved'
    }
  }
};
