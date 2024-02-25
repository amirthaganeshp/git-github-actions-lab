# Git & GitHub CLI (`gh`) Commands Basics

Quick-reference guide to everyday Git commands, history inspection, undoing mistakes safely, and GitHub CLI (`gh`) workflows.

## 1. Daily Git Workflow

| Command | Example | Purpose |
|---|---|---|
| `git status` | `git status -s` | Compact view of staged, modified, and untracked files |
| `git switch` | `git switch -c feat/add-auth` | Create and switch to a new branch |
| `git add` | `git add -p` | Stage changes interactively hunk by hunk |
| `git diff` | `git diff --staged` | Inspect staged changes before committing |
| `git commit` | `git commit -m "feat(api): add health endpoint"` | Commit with Conventional Commit message |
| `git pull --rebase` | `git pull --rebase origin main` | Sync branch cleanly without merge commits |
| `git push` | `git push -u origin feat/add-auth` | Push branch and set upstream tracking |

## 2. Inspecting & Undoing Safely

| Command | Example | Purpose |
|---|---|---|
| `git log` | `git log --oneline --graph -n 15` | Compact branch & commit history |
| `git show` | `git show <sha> --stat` | Inspect files changed in a specific commit |
| `git restore` | `git restore app.py` / `git restore --staged app.py` | Discard working edits or unstage a file |
| `git stash` | `git stash push -m "wip"` / `git stash pop` | Temporarily shelve uncommitted work |
| `git reset --soft` | `git reset --soft HEAD~1` | Undo last commit while keeping changes staged |
| `git revert` | `git revert <sha>` | Create a safe inverse commit on shared branches |

## 3. GitHub CLI (`gh`) & Actions

| Command | Example | Purpose |
|---|---|---|
| `gh auth status` | `gh auth status` | Verify active GitHub account and scopes |
| `gh repo create` | `gh repo create my-repo --public --source=. --push` | Create GitHub repo from local directory and push |
| `gh pr create` | `gh pr create --fill` | Open a pull request from current branch |
| `gh pr checks` | `gh pr checks --watch` | Stream CI check status on a PR |
| `gh run list` | `gh run list -L 5` | List recent GitHub Actions workflow runs |
| `gh run view` | `gh run view <run-id> --log-failed` | Print logs for failed workflow steps |
