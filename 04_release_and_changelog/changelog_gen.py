"""Generate grouped Markdown release notes from Conventional Commits."""

from __future__ import annotations

import re
from collections import defaultdict
from collections.abc import Iterable

PREFIX_RE = re.compile(
    r"^(?P<kind>[a-z]+)(?:\((?P<scope>[^)]+)\))?(?P<breaking>!)?:\s*(?P<desc>.+)$"
)

SECTION_MAP = {
    "feat": "Features",
    "fix": "Bug Fixes",
    "perf": "Performance",
    "refactor": "Refactoring",
    "docs": "Documentation",
    "ci": "CI & Build",
    "build": "CI & Build",
    "test": "Tests",
    "chore": "Chores",
}


def render_changelog(version: str, subjects: Iterable[str]) -> str:
    """Group commit subjects by conventional prefix and render Markdown."""
    sections: defaultdict[str, list[str]] = defaultdict(list)
    breaking: list[str] = []

    for raw in subjects:
        subj = raw.strip()
        if not subj:
            continue
        match = PREFIX_RE.match(subj)
        if not match:
            sections["Other"].append(subj)
            continue
        kind = match.group("kind")
        scope = match.group("scope")
        desc = match.group("desc")
        bullet = f"**{scope}:** {desc}" if scope else desc
        if match.group("breaking"):
            breaking.append(bullet)
        sections[SECTION_MAP.get(kind, "Other")].append(bullet)

    lines = [f"## {version}", ""]
    if breaking:
        lines.append("### Breaking Changes")
        lines.extend(f"- {item}" for item in breaking)
        lines.append("")

    ordered_titles = [
        "Features",
        "Bug Fixes",
        "Performance",
        "Refactoring",
        "Tests",
        "Documentation",
        "CI & Build",
        "Chores",
        "Other",
    ]
    for title in ordered_titles:
        items = sections.get(title)
        if items:
            lines.append(f"### {title}")
            lines.extend(f"- {item}" for item in items)
            lines.append("")

    return "\n".join(lines).rstrip() + "\n"
