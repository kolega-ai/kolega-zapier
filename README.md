# Kolega.dev Zapier Integration

This repository contains the Zapier Platform app for Kolega.dev.

The Zapier app lets teams connect Kolega.dev findings, scans, fixes, and pull request workflows to tools such as Slack, Jira, Linear, Google Sheets, Airtable, and scheduled automations.

## Status

This integration is source-available as an open-source project and is intended for Zapier public directory submission. Distribution to Zapier users happens through the Zapier Platform release flow, not npm.

## Development

Prerequisites:

- Node.js 22 or newer
- npm
- Zapier Platform CLI access
- A Kolega.dev organization API key for live testing

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

Validate the Zapier app:

```bash
npm run validate
```

Use `KOLEGA_API_BASE_URL` for local or staging tests:

```bash
KOLEGA_API_BASE_URL=https://example.test/api/v1 npm test
```

## User Authentication

The integration uses Kolega.dev organization API keys.

Users create an API key in Kolega.dev under Organization Settings > API Keys, then paste it into Zapier. Zapier sends the key as:

```http
Authorization: Bearer <api-key>
```

## Public V1 Surface

Triggers:

- New Finding Event
- New Finding
- New Scan Completed
- New Fix Completed

Actions:

- Start Scan
- Update Finding Status
- Create AI Fix
- Create Pull Request for Fix

Searches and dropdowns:

- Application dropdown
- Find Finding
- Find Scan
- Find Fix

## Releasing

See [RELEASE.md](./RELEASE.md).

## Security

See [SECURITY.md](./SECURITY.md).
