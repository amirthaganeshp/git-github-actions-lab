# 00.1 · Git 4-Zone Architecture, Snapshots & Official Cheat Sheet

Git is a **distributed version control system**: every developer has a full local repository with complete commit history, pushing and pulling snapshots with a shared Remote Repository (like GitHub).

---

## 1. Visual Architecture: The 4 Zones & Sync Commands

```mermaid
flowchart LR
  WD["1. Working Directory\n(Your local edited files)"] -- "git add" --> ST["2. Staging Area (Index)\n(Next snapshot queue)"]
  ST -- "git commit" --> LR["3. Local Repository (.git)\n(Permanent snapshots)"]
  LR -- "git push" --> RR["4. Remote Repository\n(GitHub origin)"]
  RR -- "git fetch" --> LR
  LR -- "git merge" --> WD
  RR -- "git pull (fetch + merge)" --> WD
  RR -- "git clone" --> LR
  LR -- "git checkout / switch" --> WD
```

### Collaborative Flow (`Local Repo ↔ Remote Repo`)
```mermaid
flowchart LR
  L1["Developer A\nLocal Repository"] -- "git push" --> R["Central Remote\n(GitHub origin/main)"]
  R -- "git pull" --> L1
  L2["Developer B\nLocal Repository"] -- "git push" --> R
  R -- "git pull" --> L2
```

### What `git commit` Actually Does (3-Step Snapshot Flow)
```mermaid
flowchart LR
  A["1. Make Changes\nEdit tracked files"] -- "git add" --> B["2. Commit Snapshot\nSnapshot saved permanently"]
  B -- "git commit" --> C["3. Immutable History\nFFE7E7 → D7E5F6 → 258D46"]
```

---

## 2. Complete Git Cheat Sheet (`git-scm.com/cheat-sheet`)

### Getting Started & Config (`~/.gitconfig`, `.git/config`, `.gitignore`)
| Command | What It Does |
|---|---|
| `git init` | Start a new local Git repository in the current folder |
| `git clone <url>` | Download an existing remote repository + full commit history |
| `git config --global user.name "Your Name"` | Set global author name (`~/.gitconfig`) |
| `git config user.email "you@example.com"` | Set repo-local email (`.git/config`) |
| `git config alias.st status` | Create shortcut alias (`git st`) |

### Prepare to Commit & Make Commits
| Command | What It Does |
|---|---|
| `git status` | Show untracked, modified, and staged files |
| `git add <file>` / `git add .` | Stage one file or all changes in current folder |
| `git add -p` | Interactively choose specific code hunks to stage |
| `git mv <old> <new>` / `git rm <file>` | Rename or delete a tracked file |
| `git rm --cached <file>` | Stop tracking a file in Git *without deleting it from disk* |
| `git restore --staged <file>` | Unstage one file (`git restore --staged .` unstages everything) |
| `git commit -m "message"` | Record staged changes as a snapshot commit |
| `git commit -am "message"` | Stage tracked modified files + commit in one step |

### Diff, Inspect & Ways to Refer to a Commit
Any `<commit>` placeholder accepts: a branch (`main`), a tag (`v0.1`), a short SHA (`3e887ab`), a remote branch (`origin/main`), current commit (`HEAD`), or ancestor (`HEAD^^^` / `HEAD~3`).

| Command | What It Does |
|---|---|
| `git diff` | Show **unstaged** edits vs Staging Area |
| `git diff --staged` | Show **staged** edits vs last commit (`HEAD`) |
| `git diff HEAD` | Show all staged + unstaged edits together |
| `git show <commit>` / `--stat` | Show diff (or summary `--stat`) between `<commit>` and parent |
| `git diff <commit1> <commit2>` | Compare two commits (`git diff <commit> <file>` for 1 file) |

### Discard Changes, Edit History & Code Archaeology
| Command | What It Does |
|---|---|
| `git restore <file>` | Discard unstaged edits in `<file>` safely |
| `git restore --staged --worktree .` | Wipe all staged + unstaged edits (`git reset --hard` equivalent) |
| `git clean` | Remove untracked temporary files |
| `git stash` | Temporarily shelve dirty staged/unstaged work cleanly |
| `git commit --amend` | Update last commit message or add a forgotten file |
| `git reset HEAD^` | Undo last commit locally while keeping files editable |
| `git rebase -i HEAD~5` | Squash/reorder the last 5 local commits (`pick` → `fixup`) |
| `git reflog main` | Rescue mistakes—lists every `HEAD`/branch movement even after failed rebases |
| `git log --oneline --graph main` | Compact visual commit tree of `main` |
| `git log --follow <file>` | Track full commit history of `<file>` across renames |
| `git log -G banana` | Find commits whose diff added or removed text matching `banana` |
| `git blame <file>` | Show who last edited every single line of `<file>` |

### Push & Pull with Remotes (`origin`)
| Command | What It Does |
|---|---|
| `git remote add origin <url>` | Connect local repo to GitHub remote URL |
| `git push -u origin <branch>` | Push a brand-new branch and set upstream tracking |
| `git push` / `git push origin main` | Upload local commits to tracked remote (`--tags` pushes tags) |
| `git push --force-with-lease` | Safely update remote after rewriting personal feature branch (blocks overwriting teammate commits!) |
| `git fetch origin main` | Download remote commits *without modifying your local branches* |
| `git pull` / `git pull --rebase` | Fetch + merge (`pull`) or fetch + replay commits (`pull --rebase`) |
| `git restore <file> --source <commit>` | Restore a historical version of `<file>` |
