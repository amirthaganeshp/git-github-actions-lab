#!/usr/bin/env bash
set -euo pipefail

git config core.hooksPath 02_git_hooks
chmod +x 02_git_hooks/commit-msg 02_git_hooks/pre-push
printf 'Configured core.hooksPath -> 02_git_hooks\n'
