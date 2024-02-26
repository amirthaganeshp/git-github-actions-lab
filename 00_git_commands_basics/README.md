# 00 · Git Anatomy, Cheat Sheet & Sandbox Demo

Start here before `01_git_internals_and_workflows`. This module explains Git's 3-tree architecture, organizes essential commands from the official [Git Cheat Sheet](https://git-scm.com/cheat-sheet), and includes a runnable sandbox demo (`git_demo_walkthrough.sh`) showing commits, branches, merges, and stashes on a temporary repo.

---

## 1. Anatomy of Git (The 4 Areas)

```text
Working Directory  ──(git add)──▶  Staging Index  ──(git commit)──▶  Local Repo (.git)  ──(git push)──▶  Remote (origin)
     (files)                        (snapshot)                          (commits)                         (GitHub)
        ▲                                                                   │
        └──────────────────────(git restore / switch)───────────────────────┘
```

- **Commit:** Immutable snapshot of staged files + author, timestamp, message, and parent SHA.
- **Branch:** A movable pointer to a commit (`main`, `feat/login`).
- **`HEAD`:** Pointer to your currently checked-out branch or commit.

---

## 2. Git Cheat Sheet (By Workflow Stage)

### Setup & Init
| Command | Purpose |
|---|---|
| `git config --global user.name "Your Name"` | Set commit author name |
| `git config --global user.email "you@example.com"` | Set commit author email |
| `git config --global init.defaultBranch main` | Default new repos to `main` |
| `git init` / `git clone <url>` | Create a new repo or clone an existing one |

### Stage & Snapshot
| Command | Purpose |
|---|---|
| `git status -s` | Compact status of modified, staged, and untracked files |
| `git add <file>` / `git add -p` | Stage file or review & stage hunks interactively |
| `git diff` / `git diff --staged` | View unstaged vs staged line diffs |
| `git commit -m "feat(api): add health route"` | Record staged snapshot as a commit |
| `git restore <file>` / `git restore --staged <file>` | Discard working edit or unstage a file |

### Branch & Merge
| Command | Purpose |
|---|---|
| `git branch` / `git branch -d <name>` | List branches or delete a merged branch |
| `git switch -c feat/auth` | Create and switch to a new branch |
| `git merge feat/auth` | Merge branch history into current branch |
| `git rebase main` | Replay current branch commits onto latest `main` |

### Inspect & Compare
| Command | Purpose |
|---|---|
| `git log --oneline --graph --decorate -n 15` | Compact branch graph history |
| `git show <sha>` | View commit metadata and full patch |
| `git log -S "pattern"` | Find commits that added/removed a string |

### Share, Update & Stash
| Command | Purpose |
|---|---|
| `git remote -v` | List remote URLs (`origin`) |
| `git fetch origin` | Download remote updates without merging |
| `git pull --rebase origin main` | Fetch + rebase local commits cleanly |
| `git push -u origin feat/auth` | Push branch and set upstream tracking |
| `git stash push -m "wip"` / `git stash pop` | Temporarily shelve or restore dirty changes |
| `git revert <sha>` | Create a safe new commit that undoes `<sha>` |

---

## 3. Runnable Sandbox Demo

Runs `git init`, commits dummy files, creates a `feat/greet` branch, merges it back into `main`, and prints the resulting commit graph in a temporary directory:

```bash
bash 00_git_commands_basics/git_demo_walkthrough.sh
```
