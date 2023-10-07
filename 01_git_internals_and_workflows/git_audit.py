"""Audit local Git repositories for hygiene, branch state, and oversized tracked files."""

from __future__ import annotations

import re
import subprocess
from dataclasses import dataclass
from pathlib import Path

CONVENTIONAL_RE = re.compile(
    r"^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9_.-]+\))?!?: .+"
)


@dataclass(frozen=True, slots=True)
class AuditReport:
    """Summary of repository audit checks."""

    branch: str
    total_commits: int
    non_conventional_commits: tuple[str, ...]
    oversized_files: tuple[tuple[str, int], ...]
    is_clean: bool


def _run_git(repo: Path, *args: str) -> str:
    proc = subprocess.run(
        ["git", "-C", str(repo), *args],
        capture_output=True,
        text=True,
        check=True,
    )
    return proc.stdout.strip()


def is_conventional_subject(subject: str) -> bool:
    """Return True if a commit subject follows Conventional Commits."""
    return bool(CONVENTIONAL_RE.match(subject.strip()))


def audit_repository(repo: Path, max_file_bytes: int = 25 * 1024 * 1024) -> AuditReport:
    """Inspect branch, commit subjects, tracked file sizes, and working tree cleanliness."""
    branch = _run_git(repo, "rev-parse", "--abbrev-ref", "HEAD")
    status_out = _run_git(repo, "status", "--porcelain")

    log_out = _run_git(repo, "log", "--format=%H\t%s")
    subjects = [line.split("\t", 1)[1] for line in log_out.splitlines() if "\t" in line]
    bad_commits = tuple(subj for subj in subjects if not is_conventional_subject(subj))

    ls_out = _run_git(repo, "ls-files")
    oversized: list[tuple[str, int]] = []
    for rel in ls_out.splitlines():
        path = repo / rel
        if path.is_file():
            size = path.stat().st_size
            if size > max_file_bytes:
                oversized.append((rel, size))

    return AuditReport(
        branch=branch,
        total_commits=len(subjects),
        non_conventional_commits=bad_commits,
        oversized_files=tuple(oversized),
        is_clean=(status_out == ""),
    )
