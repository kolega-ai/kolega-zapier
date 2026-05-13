# Release Process

Zapier distribution is managed through the Zapier Platform CLI and Zapier Platform UI. This repo is the public source for the integration; users do not install it from npm.

## One-Time Setup

Install dependencies and log in:

```bash
npm install
npx zapier-platform login
```

Register the Zapier app once:

```bash
npx zapier-platform register "Kolega.dev"
```

If the local repo is not linked to the Zapier app, link it:

```bash
npx zapier-platform link
```

The generated `.zapierapprc` is local machine state and must not be committed.

## Versioned Release

1. Update `package.json` version using semantic versioning.
2. Run local tests:

```bash
npm test
```

3. Validate the Zapier app:

```bash
npx zapier-platform validate
```

4. Push the version to Zapier:

```bash
npx zapier-platform push
```

5. Test the pushed version in the live Zap editor with a Kolega.dev test organization.

## Live Zap Test Checklist

Create and run at least one successful Zap for each public operation before review:

- New Finding Event
- New Finding
- New Scan Completed
- New Fix Completed
- Start Scan
- Update Finding Status
- Create AI Fix
- Create Pull Request for Fix
- Find Finding
- Find Scan
- Find Fix

Keep successful Zap history available for Zapier review.

## Beta User Invites

Invite test users to a private version when needed:

```bash
npx zapier-platform users:add user@example.com 1.0.0
```

Use the version currently pushed to Zapier.

## Public Review Submission

Submit the integration for public review in the Zapier Platform UI after:

- All tests and validation pass.
- Live Zaps have successful history.
- The public help docs are published.
- A support URL is available.
- A Zapier test account and Kolega.dev test organization are ready.
- Listing copy, logo assets, category, homepage URL, and example workflows are prepared.

## Promotion

After Zapier approves a version, promote it:

```bash
npx zapier-platform promote 1.0.0
```

## Future Releases

- Use patch versions for bug fixes and copy-only improvements.
- Use minor versions for new triggers, actions, searches, or optional fields.
- Use major versions only for breaking changes.
- Keep older versions available long enough for active Zaps to migrate.
- Document breaking changes and migration steps in this file before pushing a major version.
