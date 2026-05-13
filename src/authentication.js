const { apiBaseUrl, requestJson } = require('./utils');

const test = async (z, bundle) => requestJson(z, bundle, { url: `${apiBaseUrl()}/me` });

const connectionLabel = (z, bundle) => {
  const me = bundle.inputData || {};
  const apiKey = me.api_key || {};
  if (me.organization_name && apiKey.name) {
    return `${me.organization_name} - ${apiKey.name}`;
  }
  return me.organization_name || 'Kolega.dev';
};

module.exports = {
  type: 'custom',
  fields: [
    {
      key: 'api_key',
      label: 'API Key',
      type: 'password',
      required: true,
      helpText:
        'Create an API key in Kolega.dev Organization Settings > API Keys, then paste it here. Setup notes: https://github.com/kolega-ai/kolega-zapier#user-authentication'
    }
  ],
  test,
  connectionLabel
};
