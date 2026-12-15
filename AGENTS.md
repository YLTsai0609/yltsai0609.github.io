# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Cursor, etc.) working in this repo.
`CLAUDE.md` is a symlink to this file: edit `AGENTS.md` only.

## What this is

Joe Tsai's (@yltsai0609) personal link-in-bio page: avatar, social links, and two tabs
("About Me", "Recommendation & Tech"). It started as a single-file Claude artifact and was split
into HTML / CSS / JS. Built with Vite, deployed to GitHub Pages by GitHub Actions, served at
https://yltsai0609.github.io/. No backend, no framework.

## Layout

```
index.html                 The page markup and all copy. Vite entry point.
src/style.css              All styles. Colors are CSS variables in :root; change them there.
src/main.js                Tab switching (click + ArrowLeft/ArrowRight), keeps ARIA state in sync.
src/assets/                Images referenced from HTML/CSS (avatar.png). Vite fingerprints them.
public/                    Optional: files copied as-is to the site root (CNAME, robots.txt, favicon.ico).
vite.config.js             Build config. base "./" keeps asset URLs relative, so do not change it to "/".
.github/workflows/ci.yml   PR checks: format, lint, build. Also called by deploy.yml.
.github/workflows/deploy.yml  On push to main: run CI, build, deploy dist/ to Pages.
scripts/setup-repo.sh      One-time GitHub settings (Pages source, ruleset on main, merge options).
dist/                      Build output. Generated; never edit or commit.
```

## Tech stack

See [TECHSTACK.md](TECHSTACK.md). Update it when adding or removing a language or major tool.

## Commands

Use the Node version in `.nvmrc` (`nvm use`).

| Task                        | Command           |
| --------------------------- | ----------------- |
| Install (clean, from lock)  | `npm ci`          |
| Dev server with live reload | `npm run dev`     |
| Production build to `dist/` | `npm run build`   |
| Serve the build locally     | `npm run preview` |
| Format everything           | `npm run format`  |
| Everything CI runs          | `npm run check`   |

Run `npm run check` before calling a change done. It must pass; CI runs the same steps.

## Conventions

- Keep it a static site. No server code, no secrets, no API keys in the page: everything in
  the repo and in `dist/` is public.
- Prettier owns formatting (`.prettierrc.json`, `.editorconfig`). Do not hand-format against it.
- `html-validate` checks `index.html` (`.htmlvalidate.json`). Fix the markup rather than
  disabling rules; if a rule really does not fit, turn it off in the config with a reason in
  the PR.
- Reference assets with relative paths (`./img/a.png`) or import them, never root-absolute
  (`/img/a.png`): a project Pages site is served under `/<repo>/`, and absolute paths break there.
- Put files that must keep their exact name and path (CNAME, robots.txt, favicon.ico) in
  `public/`. Put assets you reference from HTML/CSS/JS next to the source so Vite fingerprints them.
- Tabs: each `role="tab"` button needs `aria-controls` pointing at its `role="tabpanel"`
  section; only the selected panel lacks `hidden`. Adding a tab means adding both.
- External links open in a new tab with `target="_blank" rel="noopener"`.
- Artifact leftovers: Claude artifacts may call `window.claude` or other artifact-only runtime
  APIs. Those do not exist on GitHub Pages. Remove or replace such calls.
- Pin dev dependencies to exact versions (`npm install -D --save-exact`). Dependabot proposes
  upgrades weekly; commit `package-lock.json` with any dependency change.
- Page language is Traditional Chinese (`lang="zh-Hant"`); keep user-facing copy in the
  language it is already written in.

## Git and deployment

- `main` is protected: work on a branch, open a PR, merge with squash once CI is green.
- Merging to `main` deploys automatically. There is no staging; check with `npm run preview`
  first.
- Commit messages: imperative mood, short subject (e.g. `Add projects section`).
- Never commit `dist/`, `node_modules/`, `.env*`, or `.claude/settings.local.json`.
