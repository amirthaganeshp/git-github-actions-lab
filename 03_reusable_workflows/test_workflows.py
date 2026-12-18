from pathlib import Path

from validate_workflows import validate_workflow_file, validate_workflows_dir

REPO_ROOT = Path(__file__).resolve().parent.parent


def test_repo_github_workflows_pass_policy():
    wf_dir = REPO_ROOT / ".github" / "workflows"
    issues = validate_workflows_dir(wf_dir)
    assert issues == []


def test_validate_workflow_flags_missing_permissions(tmp_path: Path):
    wf = tmp_path / "bad.yml"
    wf.write_text(
        "name: Bad\non: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n",
        encoding="utf-8",
    )
    issues = validate_workflow_file(wf)
    assert len(issues) == 1
    assert "permissions" in issues[0].message


def test_starter_workflow_template_passes_policy():
    tmpl = REPO_ROOT / "00_github_actions_basics" / "workflow_template.yml"
    reusable = REPO_ROOT / "00_github_actions_basics" / "reusable_ci_template.yml"
    assert validate_workflow_file(tmpl) == []
    assert validate_workflow_file(reusable) == []
