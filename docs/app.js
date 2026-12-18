const t = document.getElementById('themeToggle');
if (t) {
  t.addEventListener('click', () => {
    const c = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', c);
    try { localStorage.setItem('theme', c); } catch (e) {}
  });
}

// --- 0. Visual Git Architecture (Recreating 4-Zone, Collaboration, and Snapshot diagrams) ---
const GIT_DIAGRAMS = [
  { id: 'zones4', lbl: '4-Zone Git Flow' },
  { id: 'collab', lbl: 'Local ↔ Remote Repo' },
  { id: 'snapshot', lbl: 'Git Commit Snapshot' },
];
let activeGitDiag = 'zones4';

function renderGitDiagram() {
  document.getElementById('gitDiagramTabs').innerHTML = GIT_DIAGRAMS.map((d) => `<button type="button" class="seg-btn ${d.id === activeGitDiag ? 'active' : ''}" data-id="${d.id}">${d.lbl}</button>`).join('');
  document.getElementById('gitDiagramTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { activeGitDiag = b.dataset.id; renderGitDiagram(); }));

  const el = document.getElementById('gitDiagramSvg');
  if (activeGitDiag === 'zones4') {
    el.innerHTML = `<svg viewBox="0 0 920 195">
      <rect x="8" y="8" width="665" height="178" rx="10" fill="rgba(52,211,153,0.08)" stroke="var(--accent-2)" stroke-width="1.4"/>
      <text x="24" y="28" fill="var(--accent-2)" font-size="11.5" font-weight="800">LOCAL MACHINE</text>
      <rect x="685" y="8" width="225" height="178" rx="10" fill="rgba(56,189,248,0.08)" stroke="var(--accent)" stroke-width="1.4"/>
      <text x="702" y="28" fill="var(--accent)" font-size="11.5" font-weight="800">REMOTE (GITHUB)</text>
      <rect x="24" y="42" width="150" height="44" rx="8" fill="var(--surface)" stroke="var(--accent)"/><text x="99" y="69" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Working Directory</text>
      <rect x="245" y="42" width="150" height="44" rx="8" fill="var(--surface)" stroke="#fbbf24"/><text x="320" y="69" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Staging Area</text>
      <rect x="466" y="42" width="150" height="44" rx="8" fill="var(--surface)" stroke="var(--accent-2)"/><text x="541" y="69" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Local Repo (.git)</text>
      <rect x="720" y="75" width="155" height="54" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/><text x="797" y="106" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="800">Remote Repository</text>
      <line x1="174" y1="64" x2="245" y2="64" stroke="var(--accent-2)" stroke-width="2"/><text x="209" y="57" text-anchor="middle" fill="var(--accent-2)" font-size="10.5" font-weight="700">git add</text>
      <line x1="395" y1="64" x2="466" y2="64" stroke="var(--accent-2)" stroke-width="2"/><text x="430" y="57" text-anchor="middle" fill="var(--accent-2)" font-size="10.5" font-weight="700">git commit</text>
      <line x1="616" y1="64" x2="720" y2="85" stroke="var(--accent)" stroke-width="2"/><text x="668" y="64" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="700">git push</text>
      <line x1="720" y1="106" x2="616" y2="106" stroke="#fbbf24" stroke-width="2"/><text x="668" y="100" text-anchor="middle" fill="#d97706" font-size="10.5" font-weight="700">git fetch / clone</text>
      <line x1="541" y1="126" x2="99" y2="126" stroke="#f472b6" stroke-width="2"/><text x="320" y="120" text-anchor="middle" fill="#f472b6" font-size="10.5" font-weight="700">git merge / git checkout / switch</text>
      <line x1="720" y1="156" x2="99" y2="156" stroke="var(--accent-2)" stroke-width="2" stroke-dasharray="5 3"/><text x="410" y="150" text-anchor="middle" fill="var(--accent-2)" font-size="10.5" font-weight="700">git pull (= fetch + merge directly into Working Directory)</text>
    </svg>`;
  } else if (activeGitDiag === 'collab') {
    el.innerHTML = `<svg viewBox="0 0 880 155">
      <rect x="16" y="16" width="215" height="122" rx="10" fill="rgba(52,211,153,0.12)" stroke="var(--accent-2)"/><text x="123" y="46" text-anchor="middle" fill="var(--accent-2)" font-size="12.5" font-weight="800">Developer A · LOCAL Repo</text><text x="123" y="72" text-anchor="middle" fill="var(--muted)" font-size="11">Laptop Working Files + .git</text><text x="123" y="106" text-anchor="middle" fill="var(--text)" font-size="11">git add → commit → push</text>
      <rect x="332" y="28" width="216" height="98" rx="10" fill="rgba(56,189,248,0.14)" stroke="var(--accent)" stroke-width="1.8"/><text x="440" y="66" text-anchor="middle" fill="var(--accent)" font-size="13" font-weight="800">Remote Repository</text><text x="440" y="92" text-anchor="middle" fill="var(--muted)" font-size="11">GitHub Shared origin/main</text>
      <rect x="649" y="16" width="215" height="122" rx="10" fill="rgba(52,211,153,0.12)" stroke="var(--accent-2)"/><text x="756" y="46" text-anchor="middle" fill="var(--accent-2)" font-size="12.5" font-weight="800">Developer B · LOCAL Repo</text><text x="756" y="72" text-anchor="middle" fill="var(--muted)" font-size="11">Workstation Working Files</text><text x="756" y="106" text-anchor="middle" fill="var(--text)" font-size="11">git pull ← sync updates</text>
      <line x1="231" y1="60" x2="332" y2="60" stroke="var(--accent-2)" stroke-width="2"/><text x="281" y="53" text-anchor="middle" fill="var(--accent-2)" font-size="11" font-weight="700">Push →</text>
      <line x1="332" y1="95" x2="231" y2="95" stroke="var(--accent)" stroke-width="2"/><text x="281" y="110" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700">← Pull</text>
      <line x1="649" y1="60" x2="548" y2="60" stroke="var(--accent-2)" stroke-width="2"/><text x="598" y="53" text-anchor="middle" fill="var(--accent-2)" font-size="11" font-weight="700">← Push</text>
      <line x1="548" y1="95" x2="649" y2="95" stroke="var(--accent)" stroke-width="2"/><text x="598" y="110" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700">Pull →</text>
    </svg>`;
  } else {
    el.innerHTML = `<svg viewBox="0 0 880 155">
      <rect x="20" y="16" width="230" height="122" rx="10" fill="var(--surface-2)" stroke="var(--accent)"/><text x="135" y="42" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="800">1. Make Changes</text><text x="135" y="75" text-anchor="middle" fill="var(--text)" font-size="11.5">Edit files in Working Directory</text><text x="135" y="102" text-anchor="middle" fill="var(--muted)" font-size="11">app.py · README.md · tests/</text>
      <line x1="250" y1="77" x2="318" y2="77" stroke="var(--accent-2)" stroke-width="2"/><text x="284" y="68" text-anchor="middle" fill="var(--accent-2)" font-size="11" font-weight="700">git commit</text>
      <rect x="318" y="16" width="230" height="122" rx="10" fill="var(--surface-2)" stroke="var(--accent-2)"/><text x="433" y="42" text-anchor="middle" fill="var(--accent-2)" font-size="12.5" font-weight="800">2. Snapshot Saved</text><text x="433" y="75" text-anchor="middle" fill="var(--text)" font-size="11.5">Immutable SHA-1 snapshot stored</text><text x="433" y="102" text-anchor="middle" fill="var(--muted)" font-size="11">Never loses prior versions</text>
      <line x1="548" y1="77" x2="612" y2="77" stroke="var(--accent-2)" stroke-width="2"/>
      <rect x="612" y="16" width="248" height="122" rx="10" fill="var(--surface-2)" stroke="#fbbf24"/><text x="736" y="42" text-anchor="middle" fill="#d97706" font-size="12.5" font-weight="800">3. Ordered Commit History</text>
      <circle cx="655" cy="82" r="12" fill="rgba(244,114,182,0.25)" stroke="#f472b6"/><text x="655" y="108" text-anchor="middle" fill="var(--muted)" font-size="9.5">FFE7E7</text>
      <line x1="667" y1="82" x2="722" y2="82" stroke="var(--muted)" stroke-width="2"/>
      <circle cx="734" cy="82" r="12" fill="rgba(56,189,248,0.25)" stroke="var(--accent)"/><text x="734" y="108" text-anchor="middle" fill="var(--muted)" font-size="9.5">D7E5F6</text>
      <line x1="746" y1="82" x2="800" y2="82" stroke="var(--muted)" stroke-width="2"/>
      <circle cx="812" cy="82" r="12" fill="rgba(52,211,153,0.35)" stroke="var(--accent-2)"/><text x="812" y="108" text-anchor="middle" fill="var(--accent-2)" font-size="9.5" font-weight="700">258D46</text>
    </svg>`;
  }
}

let zState = { work: ['app.py (modified)'], stage: [], local: ['c0a1 init'], remote: ['c0a1 init'] };
function renderZones() {
  const cols = [
    ['1. Working Tree', zState.work],
    ['2. Staging Area (Index)', zState.stage],
    ['3. Local Repo (.git)', zState.local],
    ['4. Remote (origin/main)', zState.remote],
  ];
  document.getElementById('zonesGrid').innerHTML = cols.map(([h, items]) => `<div class="zone"><strong>${h}</strong>${items.length ? items.map((x) => `<div class="z-item">${x}</div>`).join('') : '<span style="color:var(--muted)">empty</span>'}</div>`).join('');
}
document.getElementById('gEdit').addEventListener('click', () => { zState.work = ['app.py (v2 edit)']; renderZones(); });
document.getElementById('gAdd').addEventListener('click', () => { if (zState.work.length) { zState.stage.push(...zState.work); zState.work = []; } renderZones(); });
document.getElementById('gCommit').addEventListener('click', () => { if (zState.stage.length) { zState.local.push('f3b9 feat: update app.py'); zState.stage = []; } renderZones(); });
document.getElementById('gPush').addEventListener('click', () => { zState.remote = [...zState.local]; renderZones(); });
document.getElementById('gReset').addEventListener('click', () => { zState = { work: ['app.py (modified)'], stage: [], local: ['c0a1 init'], remote: ['c0a1 init'] }; renderZones(); });

// --- 1. Branching, Merging, Rebasing, Squash, Fast-Forward & Cherry-Pick Visuals ---
const BRANCH_STRATS = [
  {
    id: 'multi',
    lbl: 'Multi-Branch (Features)',
    cmds: 'git switch -c Feature-1\ngit commit -m "feat: part 1"\ngit switch main\ngit switch -c Feature-2\ngit merge Feature-1 Feature-2',
    note: '<strong>Isolated Parallel Work:</strong> Team members branch Feature-1 (pink) and Feature-2 (purple) off Master cleanly, developing independently until reviewed and merged back.',
    svg: `<svg viewBox="0 0 460 190">
      <line x1="25" y1="95" x2="430" y2="95" stroke="var(--accent-2)" stroke-width="2.5"/>
      <path d="M90 95 C120 145, 130 145, 160 145 L240 145 C270 145, 280 120, 300 95" fill="none" stroke="#f472b6" stroke-width="2.4"/>
      <path d="M195 95 C225 45, 235 45, 275 45 L335 45 C365 45, 375 70, 395 95" fill="none" stroke="#a78bfa" stroke-width="2.4"/>
      <circle cx="85" cy="95" r="11" fill="var(--accent-2)"/><circle cx="195" cy="95" r="11" fill="var(--accent-2)"/><circle cx="300" cy="95" r="11" fill="var(--accent-2)"/><circle cx="395" cy="95" r="11" fill="var(--accent-2)"/>
      <circle cx="165" cy="145" r="10" fill="#f472b6"/><circle cx="235" cy="145" r="10" fill="#f472b6"/><text x="200" y="172" text-anchor="middle" fill="#f472b6" font-size="11" font-weight="700">Feature-1</text>
      <circle cx="300" cy="45" r="10" fill="#a78bfa"/><text x="355" y="49" fill="#a78bfa" font-size="11" font-weight="700">Feature-2</text>
      <text x="435" y="114" text-anchor="end" fill="var(--accent-2)" font-size="11.5" font-weight="800">main / master</text>
    </svg>`,
  },
  {
    id: 'merge',
    lbl: 'Hotfix Merge (Before/After)',
    cmds: 'git switch main\ngit merge hotfix\n# Combines C2 (main) + C3 (hotfix)\n# into a diamond merge commit',
    note: '<strong>True Parallel History:</strong> Before merge, <code>hotfix (C3)</code> and <code>master (C2)</code> diverge from C1. After merge, Git creates merge commit <code>C4</code> preserving both parent paths.',
    svg: `<svg viewBox="0 0 460 190">
      <text x="16" y="24" fill="var(--muted)" font-size="11" font-weight="700">BEFORE MERGE</text>
      <line x1="40" y1="55" x2="210" y2="55" stroke="var(--accent)" stroke-width="2"/><path d="M125 55 C155 24, 175 24, 210 24" fill="none" stroke="#f472b6" stroke-width="2"/>
      <circle cx="45" cy="55" r="11" fill="#818cf8"/><text x="45" y="59" text-anchor="middle" fill="#fff" font-size="9">C0</text>
      <circle cx="125" cy="55" r="11" fill="#818cf8"/><text x="125" y="59" text-anchor="middle" fill="#fff" font-size="9">C1</text>
      <circle cx="210" cy="55" r="11" fill="var(--accent-2)"/><text x="210" y="59" text-anchor="middle" fill="#0b1020" font-size="9" font-weight="700">C2</text>
      <circle cx="210" cy="24" r="11" fill="#f472b6"/><text x="210" y="28" text-anchor="middle" fill="#fff" font-size="9">C3</text>
      <text x="275" y="28" fill="#f472b6" font-size="10.5" font-weight="700">← hotfix</text><text x="275" y="59" fill="var(--accent-2)" font-size="10.5" font-weight="700">← master</text>
      <line x1="16" y1="88" x2="444" y2="88" stroke="rgba(148,163,184,0.25)"/>
      <text x="16" y="108" fill="var(--muted)" font-size="11" font-weight="700">AFTER MERGE</text>
      <line x1="40" y1="150" x2="295" y2="150" stroke="var(--accent)" stroke-width="2"/><path d="M125 150 C155 118, 175 118, 210 118 C245 118, 265 150, 295 150" fill="none" stroke="#f472b6" stroke-width="2"/>
      <circle cx="45" cy="150" r="11" fill="#818cf8"/><text x="45" y="154" text-anchor="middle" fill="#fff" font-size="9">C0</text>
      <circle cx="125" cy="150" r="11" fill="#818cf8"/><text x="125" y="154" text-anchor="middle" fill="#fff" font-size="9">C1</text>
      <circle cx="210" cy="150" r="11" fill="#818cf8"/><text x="210" y="154" text-anchor="middle" fill="#fff" font-size="9">C2</text>
      <circle cx="210" cy="118" r="11" fill="#f472b6"/><text x="210" y="122" text-anchor="middle" fill="#fff" font-size="9">C3</text>
      <circle cx="295" cy="150" r="12" fill="var(--accent-2)"/><text x="295" y="154" text-anchor="middle" fill="#0b1020" font-size="9" font-weight="800">C4</text>
      <text x="360" y="154" fill="var(--accent-2)" font-size="11" font-weight="800">← master</text>
    </svg>`,
  },
  {
    id: 'rebase',
    lbl: 'Rebase (Linear Replay)',
    cmds: 'git switch banana\ngit rebase main\n# Replays D & E atop C as new D\' & E\'',
    note: '<strong>Clean Straight History:</strong> <code>git rebase main</code> replays branch commits <code>D, E</code> on top of latest <code>C</code> as brand-new commits <code>D\', E\'</code> (never rebase shared public branches!).',
    svg: `<svg viewBox="0 0 460 190">
      <text x="16" y="24" fill="var(--muted)" font-size="11" font-weight="700">BEFORE: D-E branched from B</text>
      <line x1="40" y1="50" x2="180" y2="50" stroke="var(--text)" stroke-width="2"/><path d="M110 50 L160 76 L220 76" fill="none" stroke="#f97316" stroke-width="2"/>
      <circle cx="45" cy="50" r="10" fill="var(--surface)" stroke="var(--text)"/><text x="45" y="54" text-anchor="middle" fill="var(--text)" font-size="10">A</text>
      <circle cx="110" cy="50" r="10" fill="var(--surface)" stroke="var(--text)"/><text x="110" y="54" text-anchor="middle" fill="var(--text)" font-size="10">B</text>
      <circle cx="180" cy="50" r="10" fill="var(--surface)" stroke="var(--text)"/><text x="180" y="54" text-anchor="middle" fill="var(--text)" font-size="10">C</text>
      <circle cx="160" cy="76" r="10" fill="rgba(249,115,22,0.2)" stroke="#f97316"/><text x="160" y="80" text-anchor="middle" fill="#f97316" font-size="10">D</text>
      <circle cx="220" cy="76" r="10" fill="rgba(249,115,22,0.2)" stroke="#f97316"/><text x="220" y="80" text-anchor="middle" fill="#f97316" font-size="10">E</text>
      <text x="255" y="54" fill="var(--accent)" font-size="10.5" font-weight="700">← main</text><text x="255" y="80" fill="#f97316" font-size="10.5" font-weight="700">← banana</text>
      <line x1="16" y1="100" x2="444" y2="100" stroke="rgba(148,163,184,0.25)"/>
      <text x="16" y="122" fill="var(--muted)" font-size="11" font-weight="700">AFTER REBASE: Linear A-B-C-D\'-E\' (old D-E orphaned)</text>
      <line x1="40" y1="150" x2="320" y2="150" stroke="var(--accent-2)" stroke-width="2.2"/>
      <circle cx="45" cy="150" r="10" fill="var(--surface)" stroke="var(--text)"/><text x="45" y="154" text-anchor="middle" fill="var(--text)" font-size="10">A</text>
      <circle cx="110" cy="150" r="10" fill="var(--surface)" stroke="var(--text)"/><text x="110" y="154" text-anchor="middle" fill="var(--text)" font-size="10">B</text>
      <circle cx="180" cy="150" r="10" fill="var(--surface)" stroke="var(--accent)"/><text x="180" y="154" text-anchor="middle" fill="var(--accent)" font-size="10">C (main)</text>
      <circle cx="250" cy="150" r="10" fill="var(--accent-2)"/><text x="250" y="154" text-anchor="middle" fill="#0b1020" font-size="10" font-weight="700">D'</text>
      <circle cx="320" cy="150" r="10" fill="var(--accent-2)"/><text x="320" y="154" text-anchor="middle" fill="#0b1020" font-size="10" font-weight="700">E'</text>
      <text x="378" y="154" fill="var(--accent-2)" font-size="10.5" font-weight="700">← banana</text>
    </svg>`,
  },
  {
    id: 'squash',
    lbl: 'Squash Merge (--squash)',
    cmds: 'git switch main\ngit merge --squash banana\ngit commit -m "feat: bundled feature"',
    note: '<strong>1 Clean Commit on Main:</strong> Collapses multiple messy WIP commits (D, E) from a feature branch into a single commit <code>DE</code> on <code>main</code>.',
    svg: `<svg viewBox="0 0 460 175">
      <line x1="45" y1="65" x2="265" y2="65" stroke="var(--accent-2)" stroke-width="2.4"/><path d="M120 65 L175 115 L245 115" fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="50" cy="65" r="11" fill="var(--surface)" stroke="var(--text)"/><text x="50" y="69" text-anchor="middle" fill="var(--text)" font-size="10">A</text>
      <circle cx="120" cy="65" r="11" fill="var(--surface)" stroke="var(--text)"/><text x="120" y="69" text-anchor="middle" fill="var(--text)" font-size="10">B</text>
      <circle cx="190" cy="65" r="11" fill="var(--surface)" stroke="var(--text)"/><text x="190" y="69" text-anchor="middle" fill="var(--text)" font-size="10">C</text>
      <rect x="248" y="47" width="38" height="36" rx="6" fill="var(--accent-2)"/><text x="267" y="69" text-anchor="middle" fill="#0b1020" font-size="11" font-weight="800">D+E</text>
      <text x="340" y="69" fill="var(--accent-2)" font-size="11" font-weight="700">← main (squashed!)</text>
      <circle cx="175" cy="115" r="10" fill="rgba(249,115,22,0.2)" stroke="#f97316"/><text x="175" y="119" text-anchor="middle" fill="#f97316" font-size="10">D</text>
      <circle cx="245" cy="115" r="10" fill="rgba(249,115,22,0.2)" stroke="#f97316"/><text x="245" y="119" text-anchor="middle" fill="#f97316" font-size="10">E (banana)</text>
    </svg>`,
  },
  {
    id: 'ff',
    lbl: 'Fast-Forward Merge',
    cmds: 'git switch main\ngit merge banana\n# Since main had no new commits,\n# pointer jumps C → E cleanly',
    note: '<strong>Zero Merge Commit Needed:</strong> Because <code>main</code> stayed untouched while <code>banana</code> added <code>D, E</code>, Git simply slides <code>main</code> forward to <code>E</code>.',
    svg: `<svg viewBox="0 0 460 155">
      <line x1="45" y1="68" x2="345" y2="68" stroke="var(--accent-2)" stroke-width="2.4"/>
      <circle cx="45" cy="68" r="11" fill="var(--surface)" stroke="var(--text)"/><text x="45" y="72" text-anchor="middle" fill="var(--text)" font-size="10">A</text>
      <circle cx="120" cy="68" r="11" fill="var(--surface)" stroke="var(--text)"/><text x="120" y="72" text-anchor="middle" fill="var(--text)" font-size="10">B</text>
      <circle cx="195" cy="68" r="11" fill="rgba(148,163,184,0.2)" stroke="var(--muted)"/><text x="195" y="72" text-anchor="middle" fill="var(--muted)" font-size="10">C</text>
      <circle cx="270" cy="68" r="11" fill="var(--surface)" stroke="var(--accent)"/><text x="270" y="72" text-anchor="middle" fill="var(--accent)" font-size="10">D</text>
      <circle cx="345" cy="68" r="12" fill="var(--accent-2)"/><text x="345" y="72" text-anchor="middle" fill="#0b1020" font-size="10.5" font-weight="800">E</text>
      <text x="195" y="108" text-anchor="middle" fill="var(--muted)" font-size="10">old main ──▶ slides forward to E</text>
      <text x="345" y="38" text-anchor="middle" fill="var(--accent-2)" font-size="11" font-weight="800">main &amp; banana</text>
    </svg>`,
  },
  {
    id: 'cherry',
    lbl: 'Cherry-Pick (Single Commit)',
    cmds: 'git switch main\ngit cherry-pick <SHA_of_D>\n# Copies ONLY commit D onto main as D\'',
    note: '<strong>Surgical Bugfix Copy:</strong> Pulls one specific commit (<code>D</code>) onto <code>main</code> as <code>D\'</code> without merging unfinished feature commit <code>E</code>.',
    svg: `<svg viewBox="0 0 460 175">
      <line x1="45" y1="62" x2="265" y2="62" stroke="var(--accent)" stroke-width="2.2"/><path d="M120 62 L175 118 L245 118" fill="none" stroke="#f97316" stroke-width="2"/>
      <circle cx="45" cy="62" r="11" fill="var(--surface)" stroke="var(--text)"/><text x="45" y="66" text-anchor="middle" fill="var(--text)" font-size="10">A</text>
      <circle cx="120" cy="62" r="11" fill="var(--surface)" stroke="var(--text)"/><text x="120" y="66" text-anchor="middle" fill="var(--text)" font-size="10">B</text>
      <circle cx="195" cy="62" r="11" fill="var(--surface)" stroke="var(--accent)"/><text x="195" y="66" text-anchor="middle" fill="var(--accent)" font-size="10">C</text>
      <circle cx="265" cy="62" r="11" fill="#f472b6"/><text x="265" y="66" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">D'</text>
      <path d="M175 104 Q220 92 258 75" fill="none" stroke="#f472b6" stroke-dasharray="3 2" stroke-width="1.8"/>
      <text x="335" y="66" fill="var(--accent-2)" font-size="11" font-weight="700">← main</text>
      <circle cx="175" cy="118" r="10" fill="rgba(244,114,182,0.25)" stroke="#f472b6"/><text x="175" y="122" text-anchor="middle" fill="#f472b6" font-size="10">D</text>
      <circle cx="245" cy="118" r="10" fill="var(--surface)" stroke="var(--muted)"/><text x="245" y="122" text-anchor="middle" fill="var(--muted)" font-size="10">E (skipped)</text>
    </svg>`,
  },
];
let branchId = 'merge';
function renderBranchStrat() {
  document.getElementById('branchTabs').innerHTML = BRANCH_STRATS.map((b) => `<button type="button" class="seg-btn ${b.id === branchId ? 'active' : ''}" data-id="${b.id}">${b.lbl}</button>`).join('');
  document.getElementById('branchTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { branchId = b.dataset.id; renderBranchStrat(); }));
  const cur = BRANCH_STRATS.find((x) => x.id === branchId);
  document.getElementById('branchSvg').innerHTML = cur.svg;
  document.getElementById('branchCmds').textContent = cur.cmds;
  document.getElementById('branchNote').innerHTML = cur.note;
}

// --- 2. Full git-scm.com/cheat-sheet Explorer ---
const GIT_CMDS = [
  { fam: 'Setup', cmd: 'git init / git clone <url>', use: 'Start a fresh repo or clone existing remote history' },
  { fam: 'Setup', cmd: 'git config --global user.name "Name" / alias.st status', use: 'Set author identity (~/.gitconfig, .git/config) & shortcuts' },
  { fam: 'Stage', cmd: 'git status / git add . / git add -p', use: 'Inspect working tree or stage whole / interactive hunks' },
  { fam: 'Stage', cmd: 'git rm --cached <file> / git mv <old> <new>', use: 'Untrack file without deleting from disk or rename cleanly' },
  { fam: 'Stage', cmd: 'git restore --staged <file> / git commit -am "msg"', use: 'Unstage file or stage modified tracked files + commit' },
  { fam: 'Branch', cmd: 'git switch -c <name> / git branch --sort=-committerdate', use: 'Create & switch branches cleanly or sort by latest commit' },
  { fam: 'Branch', cmd: 'git merge / --squash / git rebase main / cherry-pick', use: 'Combine diverged branches or copy a single bugfix commit' },
  { fam: 'Inspect', cmd: 'git diff / git diff --staged / git diff HEAD', use: 'Compare unstaged, staged, or combined edits vs HEAD' },
  { fam: 'Inspect', cmd: 'git show <commit> --stat / git diff <c1> <c2>', use: 'Inspect patch summary or diff any two commits/tags/HEAD~3' },
  { fam: 'Archaeology', cmd: 'git log --oneline --graph / --follow <file>', use: 'Visualize commit graph or follow file history across renames' },
  { fam: 'Archaeology', cmd: 'git log -G banana / git blame <file>', use: 'Find commits changing matching text or inspect per-line author' },
  { fam: 'Undo', cmd: 'git restore <file> / git clean / git stash', use: 'Discard working edits, remove untracked files, or stash WIP' },
  { fam: 'Undo', cmd: 'git commit --amend / reset HEAD^ / rebase -i HEAD~5 / reflog', use: 'Fix last commit, squash history, or rescue lost commits via reflog' },
  { fam: 'Remote', cmd: 'git push -u origin <branch> / --force-with-lease / --tags', use: 'Push new branches, safe-force rewritten history, or push tags' },
  { fam: 'Remote', cmd: 'git fetch origin main / git pull --rebase', use: 'Fetch remote state safely or pull with linear rebase' },
];
let gFam = 'All';
document.getElementById('gitTabs').innerHTML = ['All', 'Setup', 'Stage', 'Branch', 'Inspect', 'Archaeology', 'Undo', 'Remote'].map((f) => `<button type="button" class="seg-btn ${f === 'All' ? 'active' : ''}" data-f="${f}">${f}</button>`).join('');
document.getElementById('gitTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { gFam = b.dataset.f; renderGitCards(); }));
document.getElementById('gitSearch').addEventListener('input', renderGitCards);
function renderGitCards() {
  document.getElementById('gitTabs').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.f === gFam));
  const q = document.getElementById('gitSearch').value.trim().toLowerCase();
  const list = GIT_CMDS.filter((x) => (gFam === 'All' || x.fam === gFam) && (!q || x.cmd.toLowerCase().includes(q) || x.use.toLowerCase().includes(q)));
  document.getElementById('gitCards').innerHTML = list.map((x) => `<div class="card"><strong>${x.fam}</strong><code>${x.cmd}</code><span>${x.use}</span></div>`).join('');
}

// --- 3. GitHub Actions Hierarchy + Production & Reusable Templates ---
const GHA_COMPS = [
  { id: 'events', lbl: '1. Events (on:)', title: 'Events (Triggers)', desc: 'Specific triggers launching a workflow: <code>push</code>, <code>pull_request</code>, <code>schedule</code> (cron), <code>workflow_dispatch</code> (manual button), or <code>workflow_call</code> (reusable).' },
  { id: 'workflow', lbl: '2. Workflow YAML', title: 'Workflows (.github/workflows/*.yml)', desc: 'YAML automation definitions living in <code>.github/workflows/</code>. Enforces top-level least-privilege <code>permissions: contents: read</code> and <code>concurrency</code> cancellation.' },
  { id: 'jobs', lbl: '3. Jobs & needs:', title: 'Jobs (Parallel vs Sequential)', desc: 'Independent job groups run in parallel on separate VMs by default. Add <code>needs: [lint, test]</code> to force sequential dependencies (e.g., deploy only after tests pass).' },
  { id: 'runners', lbl: '4. Runners', title: 'Runners (GitHub-Hosted vs Self-Hosted)', desc: 'Fresh Ephemeral VMs (<code>ubuntu-latest</code>, <code>windows-latest</code>, <code>macos-latest</code>) or self-hosted servers for private VPC/GPU hardware.' },
  { id: 'steps', lbl: '5. Steps & Actions', title: 'Steps (Sequential Tasks) & Actions (uses:)', desc: 'Steps run sequentially inside 1 job and share the local disk. Combine pre-packaged Marketplace Actions (<code>uses: actions/checkout@v4</code>) with custom CLI commands (<code>run:</code>).' },
];
let ghaCompId = 'events';
function renderGhaHierarchy() {
  document.getElementById('ghaCompTabs').innerHTML = GHA_COMPS.map((c) => `<button type="button" class="seg-btn ${c.id === ghaCompId ? 'active' : ''}" data-id="${c.id}">${c.lbl}</button>`).join('');
  document.getElementById('ghaCompTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { ghaCompId = b.dataset.id; renderGhaHierarchy(); }));

  const box = (id, x, y, w, h, title, sub) => {
    const on = id === ghaCompId;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${on ? 'rgba(56,189,248,0.2)' : 'rgba(148,163,184,0.1)'}" stroke="${on ? 'var(--accent)' : 'rgba(148,163,184,0.35)'}" stroke-width="${on ? 2.2 : 1.2}"/><text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" fill="${on ? 'var(--accent)' : 'var(--text)'}" font-size="11.5" font-weight="800">${title}</text><text x="${x + w / 2}" y="${y + 42}" text-anchor="middle" fill="var(--muted)" font-size="10">${sub}</text>`;
  };
  document.getElementById('ghaArchSvg').innerHTML = `<svg viewBox="0 0 920 82">
    ${box('events', 8, 12, 160, 58, '1. Events (on:)', 'push · PR · cron · call')}
    <line x1="168" y1="41" x2="195" y2="41" stroke="var(--accent-2)" stroke-width="2"/>
    ${box('workflow', 195, 12, 165, 58, '2. Workflow YAML', '.github/workflows/*.yml')}
    <line x1="360" y1="41" x2="387" y2="41" stroke="var(--accent-2)" stroke-width="2"/>
    ${box('jobs', 387, 12, 160, 58, '3. Jobs (needs:)', 'Parallel or Sequential')}
    <line x1="547" y1="41" x2="574" y2="41" stroke="var(--accent-2)" stroke-width="2"/>
    ${box('runners', 574, 12, 160, 58, '4. Runners (VM)', 'ubuntu · win · mac · self')}
    <line x1="734" y1="41" x2="761" y2="41" stroke="var(--accent-2)" stroke-width="2"/>
    ${box('steps', 761, 12, 151, 58, '5. Steps + uses:', 'checkout@v4 + run:')}
  </svg>`;
  const cur = GHA_COMPS.find((c) => c.id === ghaCompId);
  document.getElementById('ghaCompNote').innerHTML = `<strong>${cur.title}</strong><span>${cur.desc}</span>`;
}

const GHA_BLOCKS = [
  { id: 'basic', lbl: 'Basic CI Pipeline', yaml: 'name: CI Pipeline\non:\n  push:\n    branches: [ main ]\n  pull_request:\n    branches: [ main ]\npermissions:\n  contents: read\njobs:\n  build-and-test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: echo "Running automated tests..."' },
  { id: 'reusable', lbl: 'Reusable Workflow (workflow_call)', yaml: '# Called workflow: .github/workflows/reusable-ci.yml\non:\n  workflow_call:\n    inputs:\n      python-version: { type: string, default: "3.12" }\n    secrets:\n      PACKAGE_REGISTRY_TOKEN: { required: false }\npermissions: { contents: read }\njobs:\n  quality:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: uv run pytest -v\n\n# Caller repo calls it in 4 lines:\n#   python-ci:\n#     uses: ./.github/workflows/reusable-ci.yml\n#     with: { python-version: "3.12" }' },
  { id: 'matrix', lbl: 'Matrix Builds (OS × Runtime)', yaml: 'jobs:\n  test-matrix:\n    runs-on: ${{ matrix.os }}\n    strategy:\n      fail-fast: false\n      matrix:\n        os: [ubuntu-latest, windows-latest]\n        python-version: ["3.11", "3.12"]\n    steps:\n      - uses: actions/checkout@v4\n      - uses: astral-sh/setup-uv@v4\n        with:\n          python-version: ${{ matrix.python-version }}' },
  { id: 'secrets', lbl: 'Secrets & Variables', yaml: 'jobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Deploy cleanly without hardcoding keys\n        env:\n          DEPLOY_ENV: ${{ vars.APP_ENV }}\n          API_TOKEN: ${{ secrets.CLOUD_API_TOKEN }}\n        run: ./scripts/deploy.sh "$DEPLOY_ENV"' },
  { id: 'cache', lbl: 'Artifacts & Caching', yaml: 'steps:\n  - uses: astral-sh/setup-uv@v4\n    with: { enable-cache: true }   # Speeds up repeat runs!\n  - run: uv run pytest --junitxml=report.xml\n  - uses: actions/upload-artifact@v4 # Persists reports/builds\n    if: always()\n    with:\n      name: test-report\n      path: report.xml' },
];
let ghaId = 'basic';
document.getElementById('ghaTabs').innerHTML = GHA_BLOCKS.map((g) => `<button type="button" class="seg-btn ${g.id === 'basic' ? 'active' : ''}" data-id="${g.id}">${g.lbl}</button>`).join('');
document.getElementById('ghaTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { ghaId = b.dataset.id; renderGha(); }));
function renderGha() {
  document.getElementById('ghaTabs').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.id === ghaId));
  document.getElementById('ghaOut').textContent = GHA_BLOCKS.find((x) => x.id === ghaId).yaml;
}

const REPO = 'https://github.com/amirthaganeshp/git-github-actions-lab/blob/main';
const TREE = 'https://github.com/amirthaganeshp/git-github-actions-lab/tree/main';
const MODS = [
  ['00.1 · Git 4-Zone Lifecycle & Cheat Sheet', 'Local ↔ Remote, Commit Snapshots & complete git-scm cheat sheet', `${REPO}/00_git_commands_basics/01_git_lifecycle_snapshots_and_sync.md`],
  ['00.2 · Branch, Merge, Rebase & Cherry-Pick', 'Before/After graphs comparing Merge, FF, Squash, Rebase & Cherry-Pick', `${REPO}/00_git_commands_basics/02_branching_merging_rebasing_and_cherrypick.md`],
  ['00 · GitHub Actions Hierarchy & Reusable CI', 'Event-driven components, Matrix/Secrets/Caching & reusable_ci_template.yml', `${REPO}/00_github_actions_basics/01_github_actions_architecture_and_templates.md`],
  ['01 · git_audit.py', 'Python audit enforcing Conventional Commits & large blob checks', `${TREE}/01_git_internals_and_workflows`],
  ['02 · Git Hooks (commit-msg & pre-push)', 'Automated local commit-message & large-file guards', `${TREE}/02_git_hooks`],
  ['03 · validate_workflows.py & 04 · Changelog', 'Static least-privilege YAML policy validator & automated changelogs', `${TREE}/03_reusable_workflows`],
];
document.getElementById('modGrid').innerHTML = MODS.map(([m, d, url]) => `<a class="card" href="${url}" target="_blank" rel="noopener"><strong>${m} ↗</strong><span>${d}</span></a>`).join('');

renderGitDiagram();
renderZones();
renderBranchStrat();
renderGitCards();
renderGhaHierarchy();
renderGha();
