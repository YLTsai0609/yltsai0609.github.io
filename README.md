# Personal Website

Static personal site built with [Vite](https://vite.dev/) and deployed to GitHub Pages.

## Environment

| Tool    | Version           | Source of truth                   |
| ------- | ----------------- | --------------------------------- |
| Node.js | 26                | `.nvmrc` (CI reads the same file) |
| npm     | bundled with Node | `package-lock.json`               |

Everything else (Vite, Prettier, html-validate) is pinned in `package.json` and locked in
`package-lock.json`; `npm ci` installs exactly those versions.

## Develop

```sh
nvm use          # Node version from .nvmrc
npm ci
npm run dev      # http://localhost:5173
npm run check    # format check + HTML lint + build (same as CI)
```

## Deploy

Every push to `main` runs CI, builds `dist/`, and deploys it with GitHub Actions
(`.github/workflows/deploy.yml`).

Visual walkthrough of the workflows: [cicd_artifact](https://claude.ai/artifact/CedoJ84QrHxQWwu3CkStMi)

### First-time GitHub setup

1. Create the repository on GitHub and push `main`.
2. Run `scripts/setup-repo.sh` (needs the [GitHub CLI](https://cli.github.com/), logged in). It:
   - sets Pages to deploy from GitHub Actions,
   - allows squash merges only and deletes branches after merge,
   - adds a ruleset on `main`: PRs required, CI must pass, no force pushes or deletion,
   - turns on Dependabot alerts and security updates.

   Without the CLI, do the same under **Settings → Pages** (Source: GitHub Actions),
   **Settings → General**, and **Settings → Rules → Rulesets**.

### Site URL

| Repository name                    | URL                                  |
| ---------------------------------- | ------------------------------------ |
| `YLTsai0609.github.io` (this plan) | `https://yltsai0609.github.io/`      |
| anything else, e.g. `site`         | `https://yltsai0609.github.io/site/` |
| custom domain (see below)          | e.g. `https://yulongtsai.com/`       |

GitHub Actions (CI and deploy runs): <https://github.com/YLTsai0609/yltsai0609.github.io/actions>.

For a custom domain: buy it, add `public/CNAME` containing just the domain, point DNS at GitHub
(`CNAME` record to `yltsai0609.github.io` for a subdomain such as `www`; `A` records to
185.199.108.153, .109.153, .110.153, .111.153 for the apex), then in **Settings → Pages** enter
the domain, wait for the DNS check, and tick **Enforce HTTPS**. Verifying the domain under
**GitHub Settings → Pages → Verified domains** stops anyone else from claiming it.
