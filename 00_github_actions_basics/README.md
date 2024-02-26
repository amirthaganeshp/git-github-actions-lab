# 00 · GitHub Actions Anatomy, Triggers & Workflow Template

Start here before `03_reusable_workflows`. This guide explains the anatomy of a GitHub Actions CI/CD workflow and provides a copy-ready starter template (`workflow_template.yml`).

---

## 1. Anatomy of a GitHub Actions Workflow

```text
.github/workflows/ci.yml
├── name: CI                       # Display name in GitHub Actions UI
├── on: [push, pull_request]       # Trigger events
├── permissions: { contents: read }# Least-privilege GITHUB_TOKEN scopes
├── concurrency: ...               # Cancel outdated runs on the same PR/branch
└── jobs:
    └── test:
        ├── runs-on: ubuntu-latest # Runner VM (ubuntu / windows / macos)
        ├── strategy.matrix:       # Fan out across Python/Node versions
        └── steps:
            ├── uses: actions/checkout@v4   # Prebuilt marketplace Action
            └── run: pytest -v              # Shell command on runner
```

### Core Building Blocks

| Block | Purpose | Common Example |
|---|---|---|
| `on` | When workflow runs | `push`, `pull_request`, `workflow_dispatch`, `schedule` (cron) |
| `permissions` | Restrict `GITHUB_TOKEN` | `contents: read` (never leave unrestricted) |
| `jobs.<id>` | Independent execution unit | Runs in parallel unless `needs: [lint]` is set |
| `strategy.matrix` | Test multiple versions | `python-version: ["3.10", "3.11", "3.12"]` |
| `steps[].uses` | Run a reusable Action | `actions/checkout@v4`, `astral-sh/setup-uv@v4` |
| `steps[].run` | Run CLI commands | `uv run ruff check .`, `uv run pytest -v` |
| `env` / `secrets` | Pass config & credentials | `${{ secrets.DEPLOY_KEY }}`, `${{ vars.APP_ENV }}` |
| `actions/upload-artifact` | Save logs/reports/builds | Share outputs between jobs or download from UI |

---

## 2. Starter Workflow Template

Copy [workflow_template.yml](workflow_template.yml) into `.github/workflows/ci.yml` for any new Python project (passes the repository's `validate_workflows.py` policy checks: least-privilege `permissions`, `concurrency`, pinned `@v4` actions, and matrix testing).
