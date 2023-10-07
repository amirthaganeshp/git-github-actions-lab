# Git Workflows & Recovery Reference

- **Interactive rebase (clean local feature branch):** `git rebase -i origin/main`
- **Safe force push after rebase:** `git push --force-with-lease`
- **Find regression commit:** `git bisect start HEAD v1.0.0 && git bisect run pytest`
- **Recover dropped commit:** `git reflog` -> `git cherry-pick <sha>`
- **Isolated parallel branch checkout:** `git worktree add ../wt-feature feature/my-task`
