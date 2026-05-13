const { DEFAULT_API_BASE_URL } = require('./constants');

const apiBaseUrl = () => (process.env.KOLEGA_API_BASE_URL || DEFAULT_API_BASE_URL).replace(/\/+$/, '');

const parseResponseBody = (response) => {
  if (response.data !== undefined) {
    return response.data;
  }
  if (response.json !== undefined) {
    return response.json;
  }
  if (!response.content) {
    return {};
  }
  try {
    return JSON.parse(response.content);
  } catch (_error) {
    return {};
  }
};

const getItems = (body) => {
  if (Array.isArray(body)) {
    return body;
  }
  return Array.isArray(body.items) ? body.items : [];
};

const addApiKeyHeader = (request, _z, bundle) => {
  const apiKey = bundle.authData && bundle.authData.api_key;
  if (apiKey) {
    request.headers = request.headers || {};
    request.headers.Authorization = `Bearer ${apiKey}`;
  }
  return request;
};

const errorDetail = (body) => {
  if (!body) {
    return null;
  }
  if (typeof body.detail === 'string') {
    return body.detail;
  }
  if (body.detail && typeof body.detail.detail === 'string') {
    return body.detail.detail;
  }
  if (body.message) {
    return body.message;
  }
  return null;
};

const errorCode = (body) => {
  if (!body) {
    return null;
  }
  return body.error_code || (body.detail && body.detail.error_code) || null;
};

const handleErrorResponse = (response, z) => {
  if (response.status < 400) {
    return response;
  }

  const body = parseResponseBody(response);
  const detail = errorDetail(body) || response.content || 'Kolega.dev API request failed.';
  const code = errorCode(body);

  if (response.status === 401) {
    throw new z.errors.RefreshAuthError('Kolega.dev API key is invalid or revoked.');
  }

  if (response.status === 403 && code === 'INSUFFICIENT_API_KEY_SCOPE') {
    throw new Error(`${detail} Create a Kolega.dev API key with the required scope and reconnect this Zap.`);
  }

  if (response.status === 403 && code === 'OPERATION_FAILED') {
    throw new Error(`${detail} Check your Kolega.dev quota balance before retrying.`);
  }

  if (response.status === 429) {
    throw new Error('Kolega.dev rate limit reached. Wait a minute and retry the Zap.');
  }

  throw new Error(detail);
};

const cleanParams = (params = {}) =>
  Object.fromEntries(
    Object.entries(params).filter(([_key, value]) => value !== undefined && value !== null && value !== '')
  );

const requestJson = async (z, bundle, options) => {
  const response = await z.request({
    ...options,
    params: cleanParams(options.params),
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options.headers || {})
    }
  });
  return parseResponseBody(response);
};

const commaSeparatedList = (value) => {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }
  return String(value || '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
};

const withId = (item, idKey) => ({
  id: item.id || item[idKey],
  ...item
});

module.exports = {
  addApiKeyHeader,
  apiBaseUrl,
  commaSeparatedList,
  cleanParams,
  getItems,
  handleErrorResponse,
  parseResponseBody,
  requestJson,
  withId
};
