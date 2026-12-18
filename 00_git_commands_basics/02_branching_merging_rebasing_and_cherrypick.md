# 00.2 · Branching, Merging, Rebasing, Squash & Cherry-Pick

---

## 1. Visual Git Branching (`Feature-1` & `Feature-2` off `main`)

Branches isolate features or hotfixes without destabilizing `main`:

```mermaid
gitGraph
  commit id: "c0"
  commit id: "c1"
  branch feature-1
  checkout feature-1
  commit id: "f1-a"
  commit id: "f1-b"
  checkout main
  commit id: "c2"
  branch feature-2
  checkout feature-2
  commit id: "f2-a"
  checkout main
  merge feature-1 id: "m1"
  merge feature-2 id: "m2"
```

### Move Between Branches
- `git switch <name>` (or `git checkout <name>`): Switch active branch.
- `git switch -c <name>` (or `git checkout -b <name>`): Create and switch immediately.
- `git branch --sort=-committerdate`: List branches sorted by latest activity.
- `git branch -d <name>` (`-D` forces delete): Clean up merged branches.

---

## 2. How Diverged Branches Combine (5 Visual Strategies)

Suppose `main` (`A ─ B ─ C`) and feature branch `banana` (`D ─ E`, split from `B`) both moved forward:

| Strategy | Commands | Resulting Graph History | Best When |
|---|---|---|---|
| **1. Merge Commit** | `git switch main`<br>`git merge banana` | `A ─ B ─ C ─ ◇ (merge)` joining `D ─ E` cleanly (exact `Before → After` hotfix merge) | Preserving true parallel feature/hotfix history on shared branches |
| **2. Fast-Forward Merge** | `git switch main`<br>`git merge banana` | When `main` stayed at `C` with no divergence, pointer simply moves `C → D → E` (zero extra merge commit!) | Linear solo feature when `main` hasn't moved |
| **3. Squash Merge** | `git switch main`<br>`git merge --squash banana`<br>`git commit` | Combines all messy WIP commits `D, E` into **one clean commit `DE`** on `main` | Keeping `main` readable after 20+ PR fixup commits |
| **4. Rebase** | `git switch banana`<br>`git rebase main` | Replays `D, E` atop `C` as **brand-new commits `D', E'`** (`A ─ B ─ C ─ D' ─ E'`). Original `D, E` become unreachable | Updating your *personal* feature branch before opening a PR (**never rebase shared `main`!**) |
| **5. Cherry-Pick** | `git cherry-pick <D>` | Copies **only commit `D`** (ignoring `E`) onto `main` as `D'` | Emergency hotfix: pull 1 bugfix commit into release without merging unfinished work |
