#!/usr/bin/env bash
set -euo pipefail

# Runs a complete Git workflow (init -> add -> commit -> branch -> merge -> log)
# inside an isolated temporary directory so the main repository is untouched.
work_dir="$(mktemp -d)"
trap 'rm -rf "$work_dir"' EXIT

git -C "$work_dir" init -b main >/dev/null
git -C "$work_dir" config user.name "Demo User"
git -C "$work_dir" config user.email "demo@example.com"

printf 'hello\n' > "$work_dir/app.txt"
git -C "$work_dir" add app.txt
git -C "$work_dir" commit -m "chore: initial commit" >/dev/null

git -C "$work_dir" switch -c feat/greet >/dev/null
printf 'hello world\n' > "$work_dir/app.txt"
git -C "$work_dir" add app.txt
git -C "$work_dir" commit -m "feat: expand greeting" >/dev/null

git -C "$work_dir" switch main >/dev/null
git -C "$work_dir" merge --no-ff feat/greet -m "merge: feat/greet into main" >/dev/null

commit_count="$(git -C "$work_dir" rev-list --count HEAD)"
latest_msg="$(git -C "$work_dir" log -1 --pretty=%s)"
printf 'commits=%s latest=%q\n' "$commit_count" "$latest_msg"
git -C "$work_dir" log --oneline --graph --decorate
