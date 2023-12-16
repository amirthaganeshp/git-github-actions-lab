"""Static policy checks for GitHub Actions workflow YAML files."""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path

import yaml


@dataclass(frozen=True, slots=True)
class WorkflowIssue:
    """Policy violation detected in a GitHub Actions workflow."""

    file: str
    message: str


def validate_workflow_file(path: Path) -> list[WorkflowIssue]:
    """Validate structure, permissions, and trigger declarations of a workflow YAML."""
    issues: list[WorkflowIssue] = []
    data = yaml.safe_load(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        return [WorkflowIssue(path.name, "workflow YAML must parse to a mapping")]

    # YAML 1.1 parses bare `on:` as boolean True
    if "on" not in data and True not in data:
        issues.append(WorkflowIssue(path.name, "missing top-level 'on' trigger"))

    if "permissions" not in data:
        issues.append(WorkflowIssue(path.name, "missing top-level least-privilege 'permissions'"))

    jobs = data.get("jobs")
    if not isinstance(jobs, dict) or not jobs:
        issues.append(WorkflowIssue(path.name, "workflow must define at least one job"))

    return issues


def validate_workflows_dir(workflows_dir: Path) -> list[WorkflowIssue]:
    """Validate all .yml/.yaml files in a workflows directory."""
    all_issues: list[WorkflowIssue] = []
    for wf in sorted(workflows_dir.glob("*.y*ml")):
        all_issues.extend(validate_workflow_file(wf))
    return all_issues
