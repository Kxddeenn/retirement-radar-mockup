{ // views/impact.js: blast radius for RR.state.noticeId
  window.RR_VIEWS = window.RR_VIEWS || {};

  const ORDER = ['review', 'ready', 'running', 'merged'];
  const LABEL = { review: 'Needs a human', ready: 'Ready', running: 'Running', merged: 'Merged' };
  const FILES = 1214; // ponytail: fake corpus size, RR has no file list
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const num = n => n.toLocaleString('en-US');
  const plural = (n, w) => num(n) + ' ' + w + (n === 1 ? '' : 's');
  const fmt = (d, o) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
  const DMY = { day: 'numeric', month: 'short', year: 'numeric' }, DM = { day: 'numeric', month: 'short' };
  const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  const initials = c => c.initials || c.owner.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const dur = s => s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
  const cmp = (x, y) => typeof x === 'number' ? x - y : String(x).localeCompare(y, 'en', { numeric: true });
  const svg = d => `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    arrow: svg('<path d="M3 8h10M9 4l4 4-4 4"/>'),
    down: svg('<path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/>'),
    search: svg('<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/>'),
    radar: '<svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="20" cy="20" r="18"/><circle cx="20" cy="20" r="11"/><circle cx="20" cy="20" r="4"/><path d="M20 20 32.7 7.3" stroke-linecap="round"/></svg>',
  };
  const HEAD = "'Inter Tight',Inter,system-ui,-apple-system,'Segoe UI',sans-serif";
  const MONO = "'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace";

  const CSS = `
.im{container:im/inline-size;position:relative;display:flex;flex-direction:column;gap:32px;min-width:0;font-size:15px;line-height:1.5}
.im>*,.im-grid>*,.im-hd>*,.im-top>*{min-width:0}
.im h1,.im h2,.im p,.im dl,.im dd,.im ol,.im ul{margin:0;padding:0}
.im ol,.im ul{list-style:none}
.im :focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.im-muted{color:var(--muted)}
.im-mono,.im code{font-family:${MONO};font-size:13px}
.im-num{font-family:${HEAD};font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-.01em}

.im-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}
.im-pick{position:relative;display:flex;align-items:center;gap:10px;max-width:100%;font-size:14px;color:var(--muted)}
.im-pick select{appearance:none;-webkit-appearance:none;flex:1 1 auto;min-width:0;max-width:100%;height:40px;min-height:40px;padding:0 36px 0 12px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:500 13px/1 ${MONO};text-overflow:ellipsis;cursor:pointer}
.im-pick select:hover{border-color:var(--steel)}
.im-pick::after{content:'';position:absolute;right:15px;top:50%;width:6px;height:6px;margin-top:-5px;border:solid var(--muted);border-width:0 1.5px 1.5px 0;transform:rotate(45deg);pointer-events:none}
.im-actions{display:flex;flex-wrap:wrap;gap:8px}
.im-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:40px;min-height:40px;padding:0 16px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:inherit;font-size:14px;font-weight:500;line-height:1;white-space:nowrap;cursor:pointer}
.im-btn:hover{background:var(--panel);border-color:var(--steel)}
.im-btn.im-primary{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.im-btn.im-primary:hover{background:var(--ink);opacity:.86}
.im-btn:disabled{opacity:.6;cursor:progress}

.im-hd{display:flex;flex-direction:column;gap:14px}
.im-title{font-family:${HEAD};font-weight:700;font-size:clamp(32px,4.2cqi,40px);line-height:1.05;letter-spacing:-.02em;max-width:30ch;text-wrap:balance;overflow-wrap:anywhere}
.im-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:14px;color:var(--muted)}
.im-meta code{color:var(--ink)}
.im-sep{color:var(--steel)}
.im-tag{display:inline-flex;align-items:center;height:24px;padding:0 8px;border:1px solid var(--line);border-radius:6px;color:var(--ink);font-size:13px;font-weight:500}
.im-sum{max-width:72ch;color:var(--muted)}

.im-grid{display:grid;gap:24px;align-items:start}
@container im (min-width:880px){.im-grid{grid-template-columns:minmax(0,4fr) minmax(0,6fr);gap:48px}.im-read{position:sticky;top:88px}}

.im-read{background:var(--panel);border-radius:10px;padding:28px;display:flex;flex-direction:column;gap:24px}
.im-days{display:flex;flex-direction:column}
.im-big{font-family:${HEAD};font-weight:700;font-size:clamp(96px,12cqi,152px);line-height:.86;letter-spacing:-.045em;font-variant-numeric:tabular-nums;margin-left:-.04em}
.im-late .im-big{color:var(--red)}
.im-dl{margin-top:16px;font-weight:500}
.im-days .im-muted{font-size:14px}
.im-track{position:relative;height:4px;border-radius:2px;background:var(--steel)}
.im-track i{position:absolute;left:0;top:0;bottom:0;border-radius:2px;background:var(--ink)}
.im-time .im-track i::after{content:'';position:absolute;right:-6px;top:-4px;width:12px;height:12px;border-radius:50%;background:inherit;box-shadow:0 0 0 3px var(--panel)}
.im-late .im-track i{background:var(--red)}
.im-ends{display:flex;justify-content:space-between;gap:12px;margin-top:12px;font-size:13px;color:var(--muted)}
.im-fig{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:14px 0;border-top:1px solid var(--bg)}
.im-fig dd{text-align:right;font-size:clamp(34px,3.6cqi,44px);line-height:1}
.im-fig dt{font-size:14px;color:var(--muted)}
.im-prog{display:flex;flex-direction:column;gap:12px;padding-top:18px;border-top:1px solid var(--bg)}
.im-prog-h{display:flex;justify-content:space-between;gap:12px;font-size:14px;font-weight:500}
.im-prog-h .im-muted{font-weight:400}
.im-meter{display:flex;gap:2px;height:8px}
.im-meter i{min-width:4px;border-radius:2px}
.im-key{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px 20px;font-size:13px}
.im-key li{display:flex;align-items:center;gap:8px}
.im-key b{margin-left:auto;font-weight:500;font-variant-numeric:tabular-nums}
.im-sw{width:10px;height:10px;border-radius:3px;flex:none}

.im-s-review{background:var(--red)}
.im-s-ready{background:var(--ink)}
.im-s-merged{background:var(--steel)}
.im-s-running{background:transparent;box-shadow:inset 0 0 0 1.5px var(--ink);animation:im-pulse 2.4s ease-in-out infinite}
@keyframes im-pulse{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){.im-s-running{animation:none}}

.im-courses{container:imc/inline-size}
.im-sec{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 16px;margin-bottom:12px}
.im-sec .im-muted{font-size:14px}
.im h2{font-family:${HEAD};font-size:20px;font-weight:600;line-height:1.3;letter-spacing:-.01em}
.im h2 .im-muted{font-weight:500;margin-left:6px}
.im-strips{display:grid;grid-template-columns:28px minmax(0,1fr) auto;column-gap:14px;border-bottom:1px solid var(--line)}
.im-strips>li{grid-column:1/-1;display:grid;grid-template-columns:subgrid;align-items:center;row-gap:10px;padding:12px 8px}
.im-strips>.im-cols{display:none;padding-top:0;padding-bottom:8px;font-size:13px;color:var(--muted)}
.im-cols span:first-child{grid-column:1/3}
.im-strip{border-top:1px solid var(--line);cursor:pointer}
.im-strip:hover,.im-strip:focus-within{background:var(--panel)}
.im-av{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--steel);color:var(--ink);font-size:13px;font-weight:600;line-height:1;flex:none}
.im-strip .im-av{grid-column:1;grid-row:1}
.im-ct{grid-column:2;grid-row:1;display:flex;flex-direction:column;gap:2px;min-width:0}
.im-ctitle{color:var(--ink);font-weight:500;text-decoration:none;text-wrap:pretty}
.im-ctitle:hover{text-decoration:underline;text-underline-offset:3px}
.im-ct .im-muted{font-size:13px}
.im-sqs{grid-column:2/-1;grid-row:2;display:flex;flex-wrap:wrap;gap:4px}
.im-learn{grid-column:3;grid-row:1;text-align:right;white-space:nowrap}
.im-unit{color:var(--muted);font-size:13px;margin-left:2px}
.im-r{text-align:right}
.im-sq{width:24px;height:24px;min-height:0;padding:0;border:0;border-radius:5px;cursor:pointer}
.im-sq:hover{outline:2px solid var(--muted);outline-offset:2px}
.im-sq[aria-current=true]{outline:2px solid var(--ink);outline-offset:2px}
@container imc (min-width:520px){
  .im-strips{grid-template-columns:28px minmax(0,1fr) max-content max-content}
  .im-strips>.im-cols{display:grid}
  .im-sqs{grid-column:3;grid-row:1}
  .im-learn{grid-column:4}
  .im-unit{display:none}
}
.im .im-foot{margin-top:12px;font-size:13px;color:var(--muted)}

.im-empty{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:8px 0;max-width:56ch}
.im-empty svg{color:var(--muted)}
.im-scan{width:100%;max-width:360px;display:flex;flex-direction:column;gap:8px;color:var(--muted)}
.im-scan[hidden]{display:none}
.im-scan .im-track i{width:0;transition:width .1s linear}

.im-tip{position:absolute;z-index:5;max-width:320px;overflow-wrap:anywhere;padding:10px 12px;border-radius:8px;background:var(--ink);color:var(--bg);font-size:13px;line-height:1.4;display:flex;flex-direction:column;gap:2px;pointer-events:none;box-shadow:0 8px 24px rgb(0 0 0 / .18)}
.im-tip[hidden]{display:none}
.im-tip b{font-size:14px;font-weight:600}
.im-tip .im-mono{opacity:.75}

.im-hits{display:flex;flex-direction:column;gap:12px;margin-top:16px}
.im-tools{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}
.im-segw{max-width:100%;overflow-x:auto}
.im-seg{display:inline-flex;gap:2px;padding:3px;border-radius:8px;background:var(--panel)}
.im-seg button{display:inline-flex;align-items:center;gap:6px;height:36px;min-height:36px;padding:0 12px;border:0;border-radius:6px;background:transparent;color:var(--muted);font:inherit;font-size:14px;font-weight:500;white-space:nowrap;cursor:pointer}
.im-seg button:hover{color:var(--ink)}
.im-seg button[aria-pressed=true]{background:var(--bg);color:var(--ink);box-shadow:0 0 0 1px var(--line)}
.im-seg b{font-weight:500;color:var(--muted);font-variant-numeric:tabular-nums}
.im-seg :focus-visible,.im-scroll :focus-visible{outline-offset:-2px}
.im-q{position:relative;flex:1 1 220px;max-width:320px}
.im-q svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--muted);pointer-events:none}
.im-q input{width:100%;height:40px;min-height:40px;padding:0 12px 0 36px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:inherit;font-size:14px}
.im-q input:hover{border-color:var(--steel)}
.im-scroll{overflow-x:auto;max-width:100%}
.im-table{width:100%;min-width:960px;table-layout:fixed;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}
.im-table th{height:40px;padding:0;text-align:left;vertical-align:middle;font-size:13px;font-weight:500;color:var(--muted);background:transparent;border-bottom:1px solid var(--line);white-space:nowrap}
.im-table th.im-plain{padding:0 12px}
.im-table th button{display:flex;align-items:center;justify-content:flex-start;gap:6px;width:100%;height:40px;min-height:0;padding:0 12px;border:0;border-radius:0;background:none;color:inherit;font:inherit;cursor:pointer}
.im-table th.im-r button{justify-content:flex-end}
.im-table th button:hover,.im-table th[aria-sort$=ending] button{color:var(--ink)}
.im-arr{opacity:.35}
.im-table th button:hover .im-arr{opacity:.7}
.im-table th[aria-sort$=ending] .im-arr{opacity:1}
.im-table td{height:58px;padding:0 12px;border-bottom:1px solid var(--line);vertical-align:middle;white-space:nowrap}
.im-table tbody tr{cursor:pointer}
.im-table tbody tr:hover td,.im-table tr.im-on td{background:var(--panel)}
.im-trunc{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.im-cc{display:flex;align-items:center;gap:12px;min-width:0}
.im-cc .im-av{width:26px;height:26px}
.im-two{display:flex;flex-direction:column;min-width:0}
.im-two .im-muted,.im-sm{font-size:13px}
.im-lab{color:var(--ink);font-weight:500;text-decoration:none}
.im-lab:hover{text-decoration:underline;text-underline-offset:3px}
.im-path{display:flex;min-width:0;color:var(--muted)}
.im-path .im-ln{flex:none;color:var(--ink)}
.im-code{display:flex;align-items:center;gap:8px;min-width:0}
.im-snip{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:pre;padding:3px 8px;border-radius:6px;background:var(--code-del);color:var(--ink)}
.im-more{flex:none;color:var(--muted);font-size:13px}
.im-table .im-none td{height:96px;text-align:center;color:var(--muted);cursor:default;background:none}
.im-count{font-size:13px}
.im-nw{white-space:nowrap}
/* Narrow: keep lab and status on screen, drop the columns that only make sense side by side. */
@container im (max-width:620px){
  .im-sep{display:none}
  .im-table{min-width:0}
  .im-table col:first-child{width:auto!important}
  .im-table col:nth-child(-n+5):not(:first-child),.im-table tr>:nth-child(-n+5):not(:first-child){display:none}
}
`;

  RR_VIEWS.impact = function (el) {
    if (!document.getElementById('style-impact')) {
      const s = document.createElement('style');
      s.id = 'style-impact';
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    // Own wrapper so listeners never leak onto a reused <main>.
    const root = document.createElement('div');
    root.className = 'im';
    el.appendChild(root);
    const tip = document.createElement('div');
    tip.className = 'im-tip';
    tip.setAttribute('role', 'tooltip');
    tip.hidden = true;

    const table = { key: 'status', dir: 1, status: 'all', q: '' };
    let notice, hits = [], byId = {}, C = {}, cols = [];
    const SORT = {
      course: h => C[h.courseId].title,
      lab: h => C[h.courseId].title + ' ' + h.lab,
      file: h => h.file + ':' + h.line,
      pr: h => h.pr ?? Infinity,
      run: h => h.runSeconds ?? Infinity,
      status: h => ORDER.indexOf(h.status),
    };

    root.addEventListener('change', e => {
      if (e.target.id !== 'im-notice') return;
      RR.state.noticeId = e.target.value;
      RR.state.hitId = null;
      table.status = 'all';
      table.q = '';
      render();
    });
    root.addEventListener('input', e => {
      if (e.target.id !== 'im-q') return;
      table.q = e.target.value.trim().toLowerCase();
      renderRows();
    });
    root.addEventListener('click', e => {
      const t = e.target.closest('[data-hit],[data-sort],[data-status],[data-act]');
      if (!t) return;
      const d = t.dataset;
      if (d.hit) { e.preventDefault(); RR.state.hitId = d.hit; RR.go('fixes'); }
      else if (d.sort) { table.dir = table.key === d.sort ? -table.dir : 1; table.key = d.sort; renderRows(); }
      else if (d.status) { table.status = d.status; renderRows(); }
      else if (d.act === 'fixes') { RR.state.hitId = null; RR.go('fixes'); }
      else if (d.act === 'csv') exportCsv();
      else if (d.act === 'scan') scan(t);
    });
    const tipFor = e => { const b = e.target.closest('.im-sq'); b ? showTip(b) : (tip.hidden = true); };
    root.addEventListener('pointerover', tipFor);
    root.addEventListener('focusin', tipFor);
    root.addEventListener('pointerleave', () => { tip.hidden = true; });
    root.addEventListener('focusout', () => { tip.hidden = true; });
    render();

    function showTip(b) {
      const h = byId[b.dataset.hit];
      tip.innerHTML = `<b>${esc(h.lab)}</b><span class="im-mono">${esc(h.file)}:${h.line}</span>
        <span>${LABEL[h.status]}${h.pr ? ` · <span class="im-mono">#${h.pr}</span>` : ''}${h.drafted ? ` · drafted ${esc(h.drafted)}` : ''}</span>`;
      tip.hidden = false;
      const r = b.getBoundingClientRect(), o = root.getBoundingClientRect();
      tip.style.left = Math.max(0, Math.min(r.left - o.left + r.width / 2 - tip.offsetWidth / 2, o.width - tip.offsetWidth)) + 'px';
      tip.style.top = (r.top - o.top - tip.offsetHeight - 10) + 'px';
    }

    function scan(btn) {
      const n = notice, box = root.querySelector('.im-scan'), bar = box.querySelector('i'), out = box.querySelector('span');
      btn.disabled = true;
      btn.textContent = 'Scanning…';
      box.hidden = false;
      let i = 0;
      const t = setInterval(() => {
        i = Math.min(FILES, i + 61);
        bar.style.width = (i / FILES * 100) + '%';
        out.textContent = `${num(i)} of ${num(FILES)} lab files`;
        if (i < FILES) return;
        clearInterval(t);
        n.scanned = true;
        if (root.isConnected && RR.state.noticeId === n.id) render();
      }, 100);
    }

    function exportCsv() {
      const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const rows = [['Course', 'Owner', 'Lab', 'File', 'Line', 'Status', 'PR', 'Code that breaks', 'Drafted fix'],
        ...hits.map(h => [C[h.courseId].title, C[h.courseId].owner, h.lab, h.file, h.line, LABEL[h.status], h.pr ? '#' + h.pr : '', h.before, h.after])];
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([rows.map(r => r.map(q).join(',')).join('\r\n')], { type: 'text/csv' }));
      a.download = notice.name.replace(/[^\w.-]+/g, '-') + '-impact.csv';
      a.click();
    }

    function render() {
      const n = notice = RR.notices.find(x => x.id === RR.state.noticeId) || RR.notices[0];
      RR.state.noticeId = n.id;
      C = Object.fromEntries(RR.courses.map(c => [c.id, c]));
      hits = RR.hits.filter(h => h.noticeId === n.id);
      byId = Object.fromEntries(hits.map(h => [h.id, h]));
      const count = s => hits.filter(h => h.status === s).length;
      const rows = RR.courses
        .map(c => ({ c, hits: hits.filter(h => h.courseId === c.id).sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status)) }))
        .filter(r => r.hits.length)
        .sort((a, b) => b.c.learnersPerMonth - a.c.learnersPerMonth);
      const spare = RR.courses.filter(c => !rows.some(r => r.c === c));
      const learners = rows.reduce((t, r) => t + r.c.learnersPerMonth, 0);
      const left = daysBetween(RR.today, n.retires);
      const pct = Math.min(100, Math.max(0, daysBetween(n.announced, RR.today) / Math.max(1, daysBetween(n.announced, n.retires)) * 100));
      const open = count('ready') + count('review');
      const sep = '<span class="im-sep" aria-hidden="true">·</span>';

      const top = `<div class="im-top">
          <label class="im-pick">Notice
            <select id="im-notice">${RR.notices.slice().sort((a, b) => a.retires.localeCompare(b.retires)).map(x =>
              `<option value="${esc(x.id)}"${x.id === n.id ? ' selected' : ''}>${esc(x.name)}${x.replacement ? ' → ' + esc(x.replacement) : ''}</option>`).join('')}
            </select>
          </label>
          ${hits.length ? `<div class="im-actions">
            <button class="im-btn" data-act="csv">${ICON.down}Export CSV</button>
            <button class="im-btn im-primary" data-act="fixes">${open ? `Review ${num(open)} open fix${open === 1 ? '' : 'es'}` : 'Open the fix queue'}${ICON.arrow}</button>
          </div>` : ''}
        </div>`;

      const head = `<header class="im-hd">
          <h1 class="im-title">${!n.scanned ? `<span class="im-nw">${esc(n.name)}</span> hasn’t been scanned yet`
            : hits.length ? `Retiring <span class="im-nw">${esc(n.name)}</span> breaks ${plural(hits.length, 'lab')} across ${plural(rows.length, 'course')}`
            : `Retiring <span class="im-nw">${esc(n.name)}</span> breaks no labs`}</h1>
          <p class="im-meta"><span class="im-tag">${n.kind === 'model' ? 'Model' : 'Library'}</span>
            ${n.replacement ? `<span>Replace with <code>${esc(n.replacement)}</code></span>${sep}` : ''}
            <span>Announced ${fmt(n.announced, DMY)}</span>${sep}<span>${esc(n.source)}</span></p>
          ${n.summary ? `<p class="im-sum">${esc(n.summary)}</p>` : ''}
        </header>`;

      const fig = (v, label) => `<div class="im-fig"><dt>${label}</dt><dd class="im-num">${v}</dd></div>`;
      const dash = n.scanned ? '0' : '—';
      const readout = `<section class="im-read${left < 60 ? ' im-late' : ''}" aria-label="Readout">
          <div class="im-days">
            <b class="im-big">${num(left)}</b>
            <span class="im-dl">${left === 1 ? 'day' : 'days'} left</span>
            <span class="im-muted">Retires ${fmt(n.retires, { weekday: 'short', ...DMY })}</span>
          </div>
          <div class="im-time" aria-hidden="true">
            <div class="im-track"><i style="width:${pct}%"></i></div>
            <div class="im-ends"><span>Notice ${fmt(n.announced, DM)}</span><span>Retires ${fmt(n.retires, DM)}</span></div>
          </div>
          <dl>
            ${fig(hits.length ? num(hits.length) : dash, 'Labs broken')}
            ${fig(rows.length ? num(rows.length) : dash, 'Courses affected')}
            ${fig(learners ? num(learners) : dash, 'Learners a month')}
          </dl>
          ${hits.length ? `<div class="im-prog">
            <div class="im-prog-h"><span>Fix progress</span><span class="im-muted">${count('merged')} of ${hits.length} merged</span></div>
            <div class="im-meter" role="img" aria-label="${ORDER.map(s => `${count(s)} ${LABEL[s].toLowerCase()}`).join(', ')}">${
              ORDER.filter(count).map(s => `<i class="im-s-${s}" style="flex:${count(s)}"></i>`).join('')}</div>
            <ul class="im-key">${ORDER.map(s => `<li><i class="im-sw im-s-${s}"></i>${LABEL[s]}<b>${count(s)}</b></li>`).join('')}</ul>
          </div>` : ''}
        </section>`;

      const sq = h => `<button class="im-sq im-s-${h.status}" data-hit="${esc(h.id)}"${h.id === RR.state.hitId ? ' aria-current="true"' : ''}
          aria-label="${esc(h.lab)}, ${LABEL[h.status]}"></button>`;
      const courses = hits.length ? `<section class="im-courses" aria-labelledby="im-ch">
          <div class="im-sec"><h2 id="im-ch">Affected courses</h2><span class="im-muted">Most learners first · one square per broken lab</span></div>
          <ol class="im-strips">
            <li class="im-cols" aria-hidden="true"><span>Course</span><span>Labs</span><span class="im-r">Learners/mo</span></li>
            ${rows.map(r => `<li class="im-strip" data-hit="${esc(r.hits[0].id)}">
              <span class="im-av" aria-hidden="true">${esc(initials(r.c))}</span>
              <div class="im-ct">
                <a class="im-ctitle" href="#fixes" data-hit="${esc(r.hits[0].id)}">${esc(r.c.title)}</a>
                <span class="im-muted">${esc(r.c.owner)} · ${plural(r.hits.length, 'lab')}</span>
              </div>
              <div class="im-sqs">${r.hits.map(sq).join('')}</div>
              <div class="im-learn"><span class="im-num">${num(r.c.learnersPerMonth)}</span><span class="im-unit">/mo</span></div>
            </li>`).join('')}
          </ol>
          ${spare.length ? `<p class="im-foot" title="${esc(spare.map(c => c.title).join(', '))}">Not affected: ${spare.length > 3 ? plural(spare.length, 'other course') : spare.map(c => esc(c.title)).join(', ')}</p>` : ''}
        </section>`
        : `<section class="im-empty">${ICON.radar}${n.scanned
          ? `<h2>Nothing to fix</h2><p class="im-muted">Scanned ${num(FILES)} lab notebooks and requirements files. No lab uses <code>${esc(n.name)}</code>, so nothing breaks on ${fmt(n.retires, DMY)}.</p>`
          : `<h2>Not scanned yet</h2><p class="im-muted">Scan ${num(FILES)} lab notebooks and requirements files to find every lab that still uses <code>${esc(n.name)}</code>.</p>
            <button class="im-btn im-primary" data-act="scan">Scan labs now</button>
            <div class="im-scan" hidden><div class="im-track"><i></i></div><span class="im-mono" aria-live="polite"></span></div>`}
        </section>`;

      cols = [['lab', 'Lab', 0, '25%'], ['file', 'File', 0, '21%'], [null, 'Code that breaks'], ['pr', 'PR', 1, '92px'], ['run', 'Run time', 1, '96px'], ['status', 'Status', 0, '140px']];
      const th = ([key, label, right]) => key
        ? `<th data-col="${key}"${right ? ' class="im-r"' : ''}><button data-sort="${key}">${label}<span class="im-arr" aria-hidden="true"></span></button></th>`
        : `<th class="im-plain${right ? ' im-r' : ''}">${label}</th>`;
      const hitsTable = hits.length ? `<section class="im-hits" aria-labelledby="im-th">
          <h2 id="im-th">All hits<span class="im-muted">${hits.length}</span></h2>
          <div class="im-tools">
            <div class="im-segw"><div class="im-seg" role="group" aria-label="Filter by status">${['all', ...ORDER.filter(count)].map(s =>
              `<button data-status="${s}" aria-pressed="false">${s === 'all' ? 'All' : LABEL[s]}<b>${s === 'all' ? hits.length : count(s)}</b></button>`).join('')}</div></div>
            <label class="im-q">${ICON.search}<input id="im-q" type="search" placeholder="Filter by course, lab or file" aria-label="Filter hits" autocomplete="off"></label>
          </div>
          <div class="im-scroll"><table class="im-table"><colgroup>${cols.map(c => `<col${c[3] ? ` style="width:${c[3]}"` : ''}>`).join('')}</colgroup><thead><tr>${cols.map(th).join('')}</tr></thead><tbody></tbody></table></div>
          <p class="im-count im-muted" aria-live="polite"></p>
        </section>` : '';

      root.innerHTML = `${top}${head}<div class="im-grid">${readout}${courses}</div>${hitsTable}`;
      root.append(tip);
      tip.hidden = true;
      renderRows();
    }

    function renderRows() {
      const tbody = root.querySelector('.im-table tbody');
      if (!tbody) return;
      const { key, dir, status, q } = table;
      const list = hits
        .filter(h => (status === 'all' || h.status === status) &&
          (!q || [C[h.courseId].title, C[h.courseId].owner, h.lab, h.file].join(' ').toLowerCase().includes(q)))
        .sort((a, b) => cmp(SORT[key](a), SORT[key](b)) * dir ||
          C[b.courseId].learnersPerMonth - C[a.courseId].learnersPerMonth || cmp(a.lab, b.lab));
      tbody.innerHTML = list.length ? list.map(h => {
        const c = C[h.courseId], lines = h.before.split('\n');
        return `<tr data-hit="${esc(h.id)}"${h.id === RR.state.hitId ? ' class="im-on"' : ''}>
          <td><div class="im-cc"><span class="im-av" aria-hidden="true">${esc(initials(c))}</span><div class="im-two">
            <a class="im-trunc im-lab" href="#fixes" data-hit="${esc(h.id)}" title="${esc(h.lab)}">${esc(h.lab)}</a>
            <span class="im-trunc im-muted" title="${esc(c.title)}">${esc(c.title)}</span></div></div></td>
          <td><span class="im-path im-mono" title="${esc(h.file)}:${h.line}"><span class="im-trunc">${esc(h.file)}</span><span class="im-ln">:${h.line}</span></span></td>
          <td><div class="im-code"><code class="im-snip" title="${esc(h.before)}">${esc(lines[0])}</code>${lines.length > 1 ? `<span class="im-more" title="${lines.length - 1} more">+${lines.length - 1}</span>` : ''}</div></td>
          <td class="im-r"><div class="im-mono">${h.pr ? '#' + h.pr : '<span class="im-muted">\u2014</span>'}</div>${h.drafted ? `<div class="im-muted im-sm">${esc(h.drafted)}</div>` : ''}</td>
          <td class="im-r">${h.runSeconds != null ? dur(h.runSeconds) : '<span class="im-muted">\u2014</span>'}</td>
          <td><span class="chip ${h.status}">${LABEL[h.status]}</span></td>
        </tr>`;
      }).join('') : `<tr class="im-none"><td colspan="${cols.length}">No hits match this filter.</td></tr>`;
      for (const th of root.querySelectorAll('.im-table th[data-col]')) {
        const on = th.dataset.col === key;
        th.setAttribute('aria-sort', on ? (dir > 0 ? 'ascending' : 'descending') : 'none');
        th.querySelector('.im-arr').textContent = on ? (dir > 0 ? '↑' : '↓') : '↕';
      }
      for (const b of root.querySelectorAll('[data-status]')) b.setAttribute('aria-pressed', b.dataset.status === status);
      root.querySelector('.im-count').textContent = `Showing ${num(list.length)} of ${plural(hits.length, 'hit')}`;
    }
  };
}
