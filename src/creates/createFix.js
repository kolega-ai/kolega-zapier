const { APPLICATION_FIELD } = require('../constants');
const { apiBaseUrl, commaSeparatedList, requestJson } = require('../utils');

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  return requestJson(z, bundle, {
    method: 'POST',
    url: `${apiBaseUrl()}/applications/${input.application_id}/fixes`,
    body: {
      finding_ids: commaSeparatedList(input.finding_ids),
      title: input.title,
      instructions: input.instructions,
      source_repo: input.source_repo,
      source_repo_provider: input.source_repo_provider || 'github',
      source_scan_branch: input.source_scan_branch || undefined
    }
  });
};

module.exports = {
  key: 'create_fix',
  noun: 'Fix',
  display: {
    label: 'Create AI Fix',
    description: 'Creates a Kolega.dev AI fix for one or more findings.'
  },
  operation: {
    perform,
    inputFields: [
      APPLICATION_FIELD,
      {
        key: 'finding_ids',
        label: 'Finding IDs',
        required: true,
        helpText: 'Comma-separated Kolega.dev finding ids.'
      },
      { key: 'title', label: 'Title', required: true },
      { key: 'instructions', label: 'Instructions', required: true, type: 'text' },
      {
        key: 'source_repo',
        label: 'Source Repository',
        required: true,
        helpText: 'Repository full name, for example acme/widgets.'
      },
      {
        key: 'source_repo_provider',
        label: 'Repository Provider',
        required: true,
        choices: {
          github: 'GitHub',
          gitlab: 'GitLab',
          azure_devops: 'Azure DevOps'
        },
        default: 'github'
      },
      {
        key: 'source_scan_branch',
        label: 'Source Scan Branch',
        required: false
      }
    ],
    sample: {
      id: 'fix_123',
      application_id: 'app_123',
      finding_ids: ['finding_123'],
      title: 'Replace eval with literal_eval',
      status: 'pending'
    }
  }
};
