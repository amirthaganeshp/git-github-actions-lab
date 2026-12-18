# Git & GitHub Actions Lab

Visual lifecycle diagrams, full `git-scm.com/cheat-sheet` playbooks, enforceable Git hooks, YAML security/policy validation, and reusable GitHub Actions CI/CD templates.

**Live Interactive Visual Lab:** https://amirthaganeshp.github.io/git-github-actions-lab/

## Modules & Handbooks

| Module | Contents | Purpose |
|---|---|---|
| `00_git_commands_basics` | [01_git_lifecycle_snapshots_and_sync.md](00_git_commands_basics/01_git_lifecycle_snapshots_and_sync.md) · [02_branching_merging_rebasing_and_cherrypick.md](00_git_commands_basics/02_branching_merging_rebasing_and_cherrypick.md) · [git_demo_walkthrough.sh](00_git_commands_basics/git_demo_walkthrough.sh) | 4-Zone Git architecture, `Local ↔ Remote`, Commit Snapshot flow, Branch/Merge/Rebase/Squash/Cherry-Pick visuals & complete `git-scm/cheat-sheet` |
| `00_github_actions_basics` | [01_github_actions_architecture_and_templates.md](00_github_actions_basics/01_github_actions_architecture_and_templates.md) · [workflow_template.yml](00_github_actions_basics/workflow_template.yml) · [reusable_ci_template.yml](00_github_actions_basics/reusable_ci_template.yml) | Event-driven hierarchy (`Workflows → Events → Jobs → Runners → Steps → Actions`), Secrets, Matrix, Caching & Reusable `workflow_call` template |
| `01_git_internals_and_workflows` | [git_audit.py](01_git_internals_and_workflows/git_audit.py), [README.md](01_git_internals_and_workflows/README.md) | Repository hygiene audit (branch, conventional commits, oversized blobs) |
| `02_git_hooks` | [commit-msg](02_git_hooks/commit-msg), [pre-push](02_git_hooks/pre-push), [install_hooks.sh](02_git_hooks/install_hooks.sh) | Conventional Commit guard & large-file push guard via `core.hooksPath` |
| `03_reusable_workflows` | [validate_workflows.py](03_reusable_workflows/validate_workflows.py), [ci.yml](.github/workflows/ci.yml) | Least-privilege, `workflow_call` CI templates & static YAML policy checks |
| `04_release_and_changelog` | [changelog_gen.py](04_release_and_changelog/changelog_gen.py) | Automated Markdown release notes from Conventional Commits |
| `docs/` | [index.html](docs/index.html) | Interactive Visual Git & GitHub Actions Explorer |

## Quickstart

```bash
uv sync
uv run ruff check .
uv run pytest -v
```
