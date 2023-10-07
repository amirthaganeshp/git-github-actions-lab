import subprocess
from pathlib import Path

from git_audit import audit_repository, is_conventional_subject


def _git(repo: Path, *args: str) -> None:
    subprocess.run(["git", "-C", str(repo), *args], check=True, capture_output=True, text=True)


def test_is_conventional_subject():
    assert is_conventional_subject("feat(api): add health endpoint")
    assert is_conventional_subject("fix!: handle empty payload")
    assert not is_conventional_subject("wip stuff")


def test_audit_repository_reports_hygiene_and_oversized(tmp_path: Path):
    _git(tmp_path, "init", "-b", "main")
    _git(tmp_path, "config", "user.name", "Tester")
    _git(tmp_path, "config", "user.email", "tester@example.com")

    small = tmp_path / "app.py"
    small.write_text("print('ok')\n", encoding="utf-8")
    _git(tmp_path, "add", "app.py")
    _git(tmp_path, "commit", "-m", "feat: initial app")

    big = tmp_path / "big.bin"
    big.write_bytes(b"x" * 2048)
    _git(tmp_path, "add", "big.bin")
    _git(tmp_path, "commit", "-m", "bad commit message")

    report = audit_repository(tmp_path, max_file_bytes=1024)
    assert report.branch == "main"
    assert report.total_commits == 2
    assert report.non_conventional_commits == ("bad commit message",)
    assert report.oversized_files == (("big.bin", 2048),)
    assert report.is_clean
