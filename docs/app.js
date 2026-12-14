const t=document.getElementById('themeToggle');if(t)t.addEventListener('click',()=>{const c=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';document.documentElement.setAttribute('data-theme',c);try{localStorage.setItem('theme',c);}catch(e){}});

let zState = { work: ['app.py (modified)'], stage: [], local: ['c0a1 init'], remote: ['c0a1 init'] };
function renderZones() {
  const cols = [
    ['1. Working Tree', zState.work],
    ['2. Staging Area (Index)', zState.stage],
    ['3. Local Repo (.git)', zState.local],
    ['4. Remote (origin/main)', zState.remote],
  ];
  document.getElementById('zonesGrid').innerHTML = cols.map(([h, items]) => `
    <div class="zone"><strong>${h}</strong>${items.length ? items.map((x) => `<div class="z-item">${x}</div>`).join('') : '<span style="color:var(--muted)">empty</span>'}</div>
  `).join('');
}
document.getElementById('gEdit').addEventListener('click', () => { zState.work = ['app.py (v2 edit)']; renderZones(); });
document.getElementById('gAdd').addEventListener('click', () => { if (zState.work.length) { zState.stage.push(...zState.work); zState.work = []; } renderZones(); });
document.getElementById('gCommit').addEventListener('click', () => { if (zState.stage.length) { zState.local.push('f3b9 feat: update app.py'); zState.stage = []; } renderZones(); });
document.getElementById('gPush').addEventListener('click', () => { zState.remote = [...zState.local]; renderZones(); });
document.getElementById('gReset').addEventListener('click', () => { zState = { work: ['app.py (modified)'], stage: [], local: ['c0a1 init'], remote: ['c0a1 init'] }; renderZones(); });

const GIT_CMDS = [
  { fam: 'Branch', cmd: 'git switch -c feat/api', use: 'Create and checkout new feature branch cleanly' },
  { fam: 'Branch', cmd: 'git rebase main', use: 'Replay feature commits atop latest main cleanly' },
  { fam: 'Undo', cmd: 'git restore --staged file.py', use: 'Unstage file without losing working-dir edits' },
  { fam: 'Undo', cmd: 'git revert HEAD', use: 'Create safe inverse commit (never rewrites shared history)' },
  { fam: 'Inspect', cmd: 'git log --oneline --graph --all', use: 'Compact ASCII branch topology view' },
  { fam: 'Inspect', cmd: 'git diff --staged', use: 'Review exact diff staged for the next commit' },
];
let gFam = 'All';
document.getElementById('gitTabs').innerHTML = ['All', 'Branch', 'Undo', 'Inspect'].map((f) => `<button type="button" class="seg-btn ${f==='All'?'active':''}" data-f="${f}">${f}</button>`).join('');
document.getElementById('gitTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { gFam = b.dataset.f; renderGitCards(); }));
function renderGitCards() {
  document.getElementById('gitTabs').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.f === gFam));
  const list = gFam === 'All' ? GIT_CMDS : GIT_CMDS.filter((x) => x.fam === gFam);
  document.getElementById('gitCards').innerHTML = list.map((x) => `<div class="card"><strong>${x.fam}</strong><code>${x.cmd}</code><span>${x.use}</span></div>`).join('');
}

const GHA_BLOCKS = [
  { id: 'on', lbl: 'on (Triggers)', yaml: 'on:\n  push:\n    branches: ["main"]\n  pull_request:' },
  { id: 'perms', lbl: 'permissions', yaml: 'permissions:\n  contents: read   # Least privilege token!\n  pull-requests: read' },
  { id: 'jobs', lbl: 'jobs + needs', yaml: 'jobs:\n  lint:\n    runs-on: ubuntu-latest\n  test:\n    needs: lint   # Runs only after lint succeeds!\n    steps:\n      - uses: actions/checkout@v4' },
];
let ghaId = 'on';
document.getElementById('ghaTabs').innerHTML = GHA_BLOCKS.map((g) => `<button type="button" class="seg-btn ${g.id==='on'?'active':''}" data-id="${g.id}">${g.lbl}</button>`).join('');
document.getElementById('ghaTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { ghaId = b.dataset.id; renderGha(); }));
function renderGha() {
  document.getElementById('ghaTabs').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.id === ghaId));
  document.getElementById('ghaOut').textContent = GHA_BLOCKS.find((x) => x.id === ghaId).yaml;
}

const REPO = 'https://github.com/amirthaganeshp/git-github-actions-lab/tree/main';
const MODS = [
  ['00_git_commands_basics', 'Git 4-area anatomy, git-scm cheat sheet & sandbox demo'],
  ['00_github_actions_basics', 'Workflow anatomy, triggers/jobs/steps & workflow_template.yml'],
  ['01_git_internals_and_workflows', 'git_audit.py hygiene audit & README guide'],
  ['02_git_hooks', 'commit-msg Conventional Commit guard & pre-push file-size guard'],
  ['03_reusable_workflows', 'validate_workflows.py & least-privilege reusable CI templates'],
  ['04_release_and_changelog', 'changelog_gen.py automated release notes generator'],
];
document.getElementById('modGrid').innerHTML = MODS.map(([m, d]) => `<a class="card" href="${REPO}/${m}" target="_blank" rel="noopener"><strong>${m} ↗</strong><span>${d}</span></a>`).join('');

renderZones();
renderGitCards();
renderGha();
