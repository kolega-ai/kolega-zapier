const DEFAULT_API_BASE_URL = 'https://studio-api.app.kolega.co.uk/api/v1';

const SCAN_TYPES = {
  semgrep_scan: 'SAST scan',
  secrets_scan: 'Secrets scan',
  deep_ai_scan: 'Deep AI scan'
};

const FINDING_STATUSES = {
  open: 'Open',
  resolved: 'Resolved',
  ignored: 'Ignored',
  false_positive: 'False positive',
  needs_manual_review: 'Needs manual review'
};

const SEVERITIES = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low'
};

const FINDING_EVENT_TYPES = {
  detected: 'Detected',
  reopened: 'Reopened',
  resolved_auto: 'Resolved automatically',
  resolved_manual: 'Resolved manually',
  resolved_pr_merged: 'Resolved by merged pull request',
  resolved_pr_linked: 'Resolved by linked pull request',
  status_changed: 'Status changed',
  fix_created: 'Fix created',
  fix_started: 'Fix started',
  fix_completed: 'Fix completed',
  fix_failed: 'Fix failed',
  fix_pr_created: 'Fix pull request created',
  fix_pr_updated: 'Fix pull request updated'
};

const APPLICATION_FIELD = {
  key: 'application_id',
  label: 'Application',
  required: true,
  type: 'string',
  dynamic: 'application.id.name',
  altersDynamicFields: true,
  helpText: 'Choose the Kolega.dev application to use.'
};

module.exports = {
  APPLICATION_FIELD,
  DEFAULT_API_BASE_URL,
  FINDING_EVENT_TYPES,
  FINDING_STATUSES,
  SCAN_TYPES,
  SEVERITIES
};
