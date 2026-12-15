#!/usr/bin/env bash
# One-time GitHub repository settings for this site.
# Requires the GitHub CLI (`brew install gh`, then `gh auth login`).
# Usage: scripts/setup-repo.sh [owner/repo]   (defaults to the current repo)
set -euo pipefail

REPO="${1:-$(gh repo view --json nameWithOwner -q .nameWithOwner)}"
echo "Configuring ${REPO}"

# Merge strategy: squash only, tidy branches after merge.
gh repo edit "$REPO" \
  --enable-squash-merge \
  --enable-merge-commit=false \
  --enable-rebase-merge=false \
  --delete-branch-on-merge \
  --enable-wiki=false \
  --enable-projects=false

# GitHub Pages: publish from the Actions workflow, not from a branch.
if gh api "repos/${REPO}/pages" >/dev/null 2>&1; then
  gh api -X PUT "repos/${REPO}/pages" -f build_type=workflow >/dev/null
else
  gh api -X POST "repos/${REPO}/pages" -f build_type=workflow >/dev/null
fi
echo "Pages source set to GitHub Actions"

# Protect main: changes arrive through PRs that pass CI.
gh api -X POST "repos/${REPO}/rulesets" --input - >/dev/null <<'JSON'
{
  "name": "protect-main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": true,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": false
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": false,
        "required_status_checks": [{ "context": "Format, lint, build" }]
      }
    }
  ]
}
JSON
echo "Ruleset 'protect-main' created"

# Security features.
gh api -X PUT "repos/${REPO}/vulnerability-alerts" >/dev/null
gh api -X PUT "repos/${REPO}/automated-security-fixes" >/dev/null
echo "Dependabot alerts and security updates enabled"
