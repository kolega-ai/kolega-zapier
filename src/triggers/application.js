const { apiBaseUrl, getItems, requestJson } = require('../utils');

const perform = async (z, bundle) => {
  const body = await requestJson(z, bundle, {
    url: `${apiBaseUrl()}/applications`,
    params: {
      include_archived: false,
      limit: 200,
      skip: 0
    }
  });
  return getItems(body);
};

module.exports = {
  key: 'application',
  noun: 'Application',
  display: {
    label: 'Application',
    description: 'Lists Kolega.dev applications for dropdown fields.',
    hidden: true
  },
  operation: {
    perform,
    sample: {
      id: 'app_123',
      name: 'Payments API'
    },
    outputFields: [
      { key: 'id', label: 'Application ID' },
      { key: 'name', label: 'Name' },
      { key: 'description', label: 'Description' }
    ]
  }
};
