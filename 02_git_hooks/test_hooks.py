import os
import shutil
import subprocess
from pathlib import Path

HOOKS_DIR = Path(__file__).resolve().parent


def _find_bash() -> str:
    win_git_bash = Path(r"C:\Program Files\Git\bin\bash.exe")
    if win_git_bash.exists():
        return str(win_git_bash)
    found = shutil.which("bash")
    assert found, "bash executable not found"
    return found


def test_commit_msg_hook_accepts_and_rejects(tmp_path: Path):
    bash = _find_bash()
    hook = str(HOOKS_DIR / "commit-msg")

    good = tmp_path / "GOOD_MSG"
    good.write_text("feat(hooks): enforce conventional commits\n", encoding="utf-8")
    res_ok = subprocess.run([bash, hook, str(good)], capture_output=True, text=True)
    assert res_ok.returncode == 0

    bad = tmp_path / "BAD_MSG"
    bad.write_text("updated files\n", encoding="utf-8")
    res_bad = subprocess.run([bash, hook, str(bad)], capture_output=True, text=True)
    assert res_bad.returncode == 1
    assert "Conventional Commits" in res_bad.stderr


def test_pre_push_hook_blocks_oversized_tracked_file(tmp_path: Path):
    bash = _find_bash()
    hook = str(HOOKS_DIR / "pre-push")

    subprocess.run(["git", "-C", str(tmp_path), "init", "-b", "main"], check=True)
    big = tmp_path / "payload.dat"
    big.write_bytes(b"0" * 2048)
    subprocess.run(["git", "-C", str(tmp_path), "add", "payload.dat"], check=True)

    env = dict(os.environ, MAX_PUSH_FILE_BYTES="1024")
    res = subprocess.run([bash, hook], cwd=tmp_path, env=env, capture_output=True, text=True)
    assert res.returncode == 1
    assert "exceeds limit" in res.stderr
