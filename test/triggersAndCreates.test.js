const assert = require('node:assert/strict');
const { afterEach, beforeEach, test } = require('node:test');

const nock = require('nock');
const zapier = require('zapier-platform-core');

const App = require('../index');

const appTester = zapier.createAppTester(App);
const API_BASE_URL = 'https://api.test.kolega.dev/api/v1';
const API_ORIGIN = 'https://api.test.kolega.dev';
const bundle = {
  authData: { api_key: 'kcp_live_test' }
};

beforeEach(() => {
  process.env.KOLEGA_API_BASE_URL = API_BASE_URL;
});

afterEach(() => {
  nock.cleanAll();
  delete process.env.KOLEGA_API_BASE_URL;
});

test('new finding event returns event ids for Zapier dedupe', async () => {
  nock(API_ORIGIN)
    .get('/api/v1/finding-events')
    .query({
      application_id: 'app_123',
      limit: 100,
      skip: 0
    })
    .reply(200, {
      items: [
        {
          id: 'event_123',
          application_id: 'app_123',
          finding_id: 'finding_123',
          event_type: 'detected',
          severity: 'high'
        }
      ],
      total: 1,
      limit: 100,
      skip: 0,
      has_next: false
    });

  const results = await appTester(App.triggers.new_finding_event.operation.perform, {
    ...bundle,
    inputData: { application_id: 'app_123' }
  });

  assert.equal(results.length, 1);
  assert.equal(results[0].id, 'event_123');
});

test('start scan posts scan type and maps batch id to id', async () => {
  nock(API_ORIGIN)
    .post('/api/v1/applications/app_123/scans', {
      scan_type: 'semgrep_scan'
    })
    .reply(202, {
      batch_id: 'batch_123',
      application_id: 'app_123',
      scan_type: 'semgrep_scan',
      status: 'queued'
    });

  const result = await appTester(App.creates.start_scan.operation.perform, {
    ...bundle,
    inputData: {
      application_id: 'app_123',
      scan_type: 'semgrep_scan'
    }
  });

  assert.equal(result.id, 'batch_123');
  assert.equal(result.batch_id, 'batch_123');
});

test('create fix splits comma-separated finding ids', async () => {
  nock(API_ORIGIN)
    .post('/api/v1/applications/app_123/fixes', {
      finding_ids: ['finding_1', 'finding_2'],
      title: 'Fix findings',
      instructions: 'Apply the safest fix.',
      source_repo: 'acme/widgets',
      source_repo_provider: 'github'
    })
    .reply(201, {
      id: 'fix_123',
      application_id: 'app_123',
      finding_ids: ['finding_1', 'finding_2'],
      status: 'pending'
    });

  const result = await appTester(App.creates.create_fix.operation.perform, {
    ...bundle,
    inputData: {
      application_id: 'app_123',
      finding_ids: 'finding_1, finding_2',
      title: 'Fix findings',
      instructions: 'Apply the safest fix.',
      source_repo: 'acme/widgets',
      source_repo_provider: 'github'
    }
  });

  assert.equal(result.id, 'fix_123');
  assert.deepEqual(result.finding_ids, ['finding_1', 'finding_2']);
});
