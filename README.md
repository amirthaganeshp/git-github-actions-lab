# Git & GitHub Actions Lab

Practical Git tooling, enforceable hooks, workflow YAML validation, and reusable GitHub Actions CI patterns.

**Live Interactive Visual Lab:** https://amirthaganeshp.github.io/git-github-actions-lab/

## Modules

| Module | Contents | Purpose |
|---|---|---|
| `00_git_commands_basics` | [README.md](00_git_commands_basics/README.md), [git_demo_walkthrough.sh](00_git_commands_basics/git_demo_walkthrough.sh) | Git 4-area anatomy, `git-scm.com/cheat-sheet` reference & runnable sandbox demo |
| `00_github_actions_basics` | [README.md](00_github_actions_basics/README.md), [workflow_template.yml](00_github_actions_basics/workflow_template.yml) | GitHub Actions workflow anatomy, triggers/jobs/steps & copy-ready CI template |
| `01_git_internals_and_workflows` | [git_audit.py](01_git_internals_and_workflows/git_audit.py), [README.md](01_git_internals_and_workflows/README.md) | Repository hygiene audit (branch, conventional commits, oversized blobs) |
| `02_git_hooks` | [commit-msg](02_git_hooks/commit-msg), [pre-push](02_git_hooks/pre-push), [install_hooks.sh](02_git_hooks/install_hooks.sh) | Conventional Commit guard & large-file push guard via `core.hooksPath` |
| `03_reusable_workflows` | [validate_workflows.py](03_reusable_workflows/validate_workflows.py), [ci.yml](.github/workflows/ci.yml) | Least-privilege, `workflow_call` CI templates & static YAML policy checks |
| `04_release_and_changelog` | [changelog_gen.py](04_release_and_changelog/changelog_gen.py) | Automated Markdown release notes from Conventional Commits |

## Quickstart

```bash
uv sync
uv run ruff check .
uv run pytest -v
```
