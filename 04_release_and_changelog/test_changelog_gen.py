from changelog_gen import render_changelog


def test_render_changelog_groups_sections_and_breaking_changes():
    commits = [
        "feat(cli): add changelog generator",
        "fix!: prevent empty subject crash",
        "ci: add reusable workflow",
        "misc unformatted note",
    ]
    md = render_changelog("v0.2.0", commits)
    assert "## v0.2.0" in md
    assert "### Breaking Changes\n- prevent empty subject crash" in md
    assert "### Features\n- **cli:** add changelog generator" in md
    assert "### CI & Build\n- add reusable workflow" in md
    assert "### Other\n- misc unformatted note" in md
