const assert = require('node:assert/strict');
const { afterEach, beforeEach, test } = require('node:test');

const nock = require('nock');
const zapier = require('zapier-platform-core');

const App = require('../index');

const appTester = zapier.createAppTester(App);
const API_BASE_URL = 'https://api.test.kolega.dev/api/v1';
const API_ORIGIN = 'https://api.test.kolega.dev';

beforeEach(() => {
  process.env.KOLEGA_API_BASE_URL = API_BASE_URL;
});

afterEach(() => {
  nock.cleanAll();
  delete process.env.KOLEGA_API_BASE_URL;
});

test('auth test calls /me with bearer token', async () => {
  const scope = nock(API_ORIGIN, {
    reqheaders: {
      authorization: 'Bearer kcp_live_test'
    }
  })
    .get('/api/v1/me')
    .reply(200, {
      organization_id: 'org_123',
      organization_name: 'Acme',
      organization_slug: 'acme',
      api_key: {
        id: 'key_123',
        name: 'Zapier',
        key_prefix: 'kcp_live_abcde',
        scopes: ['read']
      }
    });

  const result = await appTester(App.authentication.test, {
    authData: { api_key: 'kcp_live_test' }
  });

  assert.equal(result.organization_name, 'Acme');
  assert.equal(result.api_key.name, 'Zapier');
  assert.equal(scope.isDone(), true);
});

test('connection label uses organization and api key name', () => {
  const label = App.authentication.connectionLabel(null, {
    inputData: {
      organization_name: 'Acme',
      api_key: { name: 'Zapier' }
    }
  });

  assert.equal(label, 'Acme - Zapier');
});
