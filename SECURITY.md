# Security Policy

## Reporting a Vulnerability

Please report suspected vulnerabilities privately to Kolega.dev support.

Do not open public GitHub issues for security vulnerabilities, exposed API keys, or customer data concerns.

## Secrets

Never commit:

- Kolega.dev API keys
- Zapier `.zapierapprc`
- test account credentials
- customer payloads
- production Zap screenshots containing secrets

Use mocked fixtures in tests. Redact any copied API response before adding it to this repository.
