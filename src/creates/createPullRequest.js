const { APPLICATION_FIELD } = require('../constants');
const { apiBaseUrl, requestJson, withId } = require('../utils');

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const body = await requestJson(z, bundle, {
    method: 'POST',
    url: `${apiBaseUrl()}/applications/${input.application_id}/fixes/${input.fix || input.fix_id}/pull-requests`,
    body: {
      title: input.title || undefined,
      body: input.body || undefined,
      branch_name: input.branch_name || undefined
    }
  });
  return withId(body, 'fix_id');
};

module.exports = {
  key: 'create_pull_request',
  noun: 'Pull Request',
  display: {
    label: 'Create Pull Request for Fix',
    description: 'Creates a pull request from a completed Kolega.dev fix.'
  },
  operation: {
    perform,
    inputFields: [
      APPLICATION_FIELD,
      {
        key: 'fix',
        label: 'Fix ID',
        required: true,
        helpText: 'The completed Kolega.dev fix id.'
      },
      { key: 'title', label: 'Pull Request Title', required: false },
      { key: 'body', label: 'Pull Request Body', required: false, type: 'text' },
      { key: 'branch_name', label: 'Branch Name', required: false }
    ],
    sample: {
      id: 'fix_123',
      fix_id: 'fix_123',
      pull_requests: [
        {
          repo_full_name: 'acme/widgets',
          branch_name: 'kolega/fix-123',
          pr_number: 42,
          pr_url: 'https://github.com/acme/widgets/pull/42',
          merge_status: 'open'
        }
      ]
    }
  }
};
