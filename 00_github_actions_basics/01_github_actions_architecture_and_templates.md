# 00.1 · GitHub Actions Architecture, Components & Reusable Workflows

**[GitHub Actions](https://github.com/actions)** is GitHub's built-in **CI/CD automation platform**. Everything follows a clear, event-driven hierarchy.

---

## 1. Visual Event-Driven Core Hierarchy

```mermaid
flowchart LR
  EV["1. Events (Triggers)\npush · pull_request · schedule · workflow_dispatch · workflow_call"] --> WF["2. Workflow YAML\n.github/workflows/ci.yml\npermissions + concurrency"]
  WF --> J1["3A. Job: lint-and-test\nRunner: ubuntu-latest\n(Parallel by default)"]
  WF -- "needs: lint-and-test" --> J2["3B. Job: deploy-prod\nRunner: ubuntu / self-hosted\n(Sequential!)"]
  J1 --> ST["4. Steps (Sequential on shared VM)\n• uses: actions/checkout@v4\n• run: pytest -v"]
```

| Core Component | What It Is | Key Rules & Examples |
|---|---|---|
| **Workflows** | YAML pipelines stored inside `.github/workflows/*.yml` | A repo can have separate workflows for `ci.yml`, `deploy.yml`, and `release.yml`. |
| **Events (`on:`)** | Activities triggering a workflow run | `push`, `pull_request`, `schedule` (cron `'0 6 * * *'`), `workflow_dispatch` (manual UI button), `workflow_call` (called by another workflow). |
| **Jobs (`jobs:`)** | Groups of tasks on fresh VMs | Run **in parallel** by default; add `needs: build` to force sequential ordering. |
| **Runners (`runs-on:`)** | Servers executing each job | GitHub-hosted (`ubuntu-latest`, `windows-latest`, `macos-latest`) or **self-hosted** runners inside private VPCs/GPUs. |
| **Steps (`steps:`)** | Sequential tasks inside 1 job | Share the same runner disk/filesystem! Mix `uses:` Actions and shell `run:` commands. |
| **Actions (`uses:`)** | Reusable packaged units from Marketplace | `actions/checkout@v4`, `actions/setup-node@v4`, `astral-sh/setup-uv@v4`. |

---

## 2. Production Features (Secrets, Matrix Builds, Artifacts & Caching)

1. **Secrets & Variables:** Store API tokens/deploy keys in GitHub Settings → Secrets, and inject safely at runtime with `${{ secrets.DEPLOY_TOKEN }}` and `${{ vars.ENVIRONMENT }}` (secrets are automatically masked in logs!).
2. **Matrix Builds (`strategy.matrix`):** Automatically fan out parallel runners across multiple OS/runtime combinations (`os: [ubuntu-latest, windows-latest]`, `python-version: ["3.11", "3.12"]`).
3. **Artifacts vs Caching:**
   - **Artifacts (`actions/upload-artifact@v4`):** Save build binaries, HTML coverage reports, or wheel packages *for download or downstream deploy jobs*.
   - **Caching (`actions/cache@v4`):** Reuse downloaded packages (`~/.cache/pip`, `node_modules`) across workflow runs to slash CI runtime.

---

## 3. Reusable Workflow Pattern (`workflow_call`)

Stop copy-pasting identical CI pipelines across 10 repos—define inputs/secrets once in [reusable_ci_template.yml](reusable_ci_template.yml) and call it in 6 lines:

```yaml
# Caller: .github/workflows/ci.yml
name: Caller CI
on: [push, pull_request]
permissions:
  contents: read

jobs:
  ci:
    uses: ./.github/workflows/reusable_ci_template.yml
    with:
      python-version: "3.12"
      run-tests: true
```
