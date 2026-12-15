{ // views/notices.js: start view, a dense issue-tracker list of retirement notices
  window.RR_VIEWS = window.RR_VIEWS || {};

  const FILES = 1214; // fake size of the lab repo scan
  const MONO = '"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace';
  const STATUSES = [
    ['merged', () => 'merged'],
    ['ready', () => 'ready'],
    ['review', c => (c === 1 ? 'needs' : 'need') + ' a human'],
    ['running', () => 'running'],
  ];
  const FILTERS = [['all', 'All', () => true], ['scanned', 'Scanned', n => n.scanned], ['pending', 'Not scanned', n => !n.scanned]];
  const num = x => x.toLocaleString('en-US');
  const pl = (c, w) => `${num(c)} ${w}${c === 1 ? '' : 's'}`;
  const fmtDate = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const initials = c => c.initials || c.owner.replace(/[^A-Z]/g, '').slice(0, 2);
  const svg = d => `<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    model: svg('<rect x="4" y="4" width="8" height="8" rx="1.5"/><path d="M6.5 1.5V4M9.5 1.5V4M6.5 12v2.5M9.5 12v2.5M1.5 6.5H4M1.5 9.5H4M12 6.5h2.5M12 9.5h2.5"/>'),
    library: svg('<path d="M8 1.75 14 4.75v6.5L8 14.25l-6-3v-6.5z"/><path d="M2 4.75 8 7.75l6-3M8 7.75v6.5"/>'),
  };
  const CHEVRON = svg('<path d="m6 3.5 4.5 4.5L6 12.5"/>');

  const css = `
.nt{container-type:inline-size;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;font-size:14px;line-height:1.45;color:var(--ink)}
.nt p{margin:0}
.nt-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.nt-top{margin:0 0 24px}
.nt-title{font:700 clamp(32px,4.2vw,40px)/1.05 "Inter Tight",Inter,system-ui,sans-serif;letter-spacing:-.02em;margin:0 0 10px}
.nt-sum{color:var(--muted);font-size:15px;font-variant-numeric:tabular-nums}
.nt-sum b{color:var(--ink);font-weight:600}
.nt-red,.nt-sum b.nt-red{color:var(--red)}

.nt-paste{background:var(--panel);border-radius:var(--radius,10px);padding:16px;margin:0 0 32px}
.nt-paste-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 16px;margin:0 0 10px}
.nt-label{font-weight:600;font-size:15px}
.nt-hint{color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.nt-hint kbd{margin-left:2px}
.nt-row{display:flex;gap:12px;align-items:flex-end}
.nt-input{flex:1;min-width:0;min-height:64px;resize:vertical;font:14px/1.55 ${MONO};color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px 12px;margin:0}
.nt-input:focus{outline:none;border-color:var(--ink)}
.nt-input:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.nt-input:disabled{color:var(--muted)}
.nt-prog{margin-top:12px}
.nt-prog-t{display:flex;gap:16px;justify-content:space-between;font:13px/1.4 ${MONO};color:var(--muted);font-variant-numeric:tabular-nums}
.nt-prog-t span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.nt-ptext{color:var(--ink)}
.nt-track{height:2px;background:var(--steel);border-radius:1px;overflow:hidden;margin-top:8px}
.nt-fill{height:100%;width:0;background:var(--ink)}

.nt-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:40px;padding:0 18px;border-radius:8px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font-family:inherit;font-size:14px;font-weight:500;line-height:1;cursor:pointer;white-space:nowrap;font-variant-numeric:tabular-nums}
.nt-btn:hover{opacity:.86}
.nt-btn:disabled{cursor:progress;opacity:.7}
.nt-btn:focus-visible,.nt-tab:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.nt-sec{min-height:40px;padding:0 14px;background:var(--bg);color:var(--ink);border-color:var(--line)}
.nt-sec:hover{opacity:1;border-color:var(--steel);background:var(--panel)}

.nt-tools{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;margin:0 0 8px}
.nt-tabs{display:flex;flex-wrap:wrap;gap:4px}
.nt-tab{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 12px;border:0;border-radius:8px;background:none;color:var(--muted);font-family:inherit;font-size:14px;font-weight:500;cursor:pointer}
.nt-tab:hover{color:var(--ink);background:var(--panel)}
.nt-tab[aria-pressed=true]{color:var(--ink);background:var(--panel)}
.nt-tab span{color:var(--muted);font-variant-numeric:tabular-nums}
.nt-legend{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;color:var(--muted)}
.nt-legend li{display:flex;align-items:center;gap:6px}
.nt-sw{width:10px;height:8px;border-radius:2px;flex:none}

.nt-grid{display:grid;grid-template-columns:96px minmax(0,1fr) 104px 88px 200px 96px 16px;grid-template-areas:"kind notice owners labs fixes when go";column-gap:16px;align-items:center;padding:0 12px}
.nt-cols{min-height:36px;color:var(--muted);font-size:13px;border-bottom:1px solid var(--line)}
.nt-list{list-style:none;margin:0;padding:0}
.nt-item{min-height:64px;padding-block:12px;border-bottom:1px solid var(--line);color:inherit;text-decoration:none}
a.nt-item{cursor:pointer}
a.nt-item:hover{background:var(--panel)}
a.nt-item:focus-visible{outline:2px solid var(--ink);outline-offset:2px;border-radius:6px}
.nt-kind{grid-area:kind;display:flex;align-items:center;gap:8px;color:var(--muted);font-size:13px;min-width:0}
.nt-kind svg{flex:none}
.nt-notice{grid-area:notice;min-width:0}
.nt-name{font:500 14px/1.4 ${MONO};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nt-nw{white-space:nowrap}
.nt-arrow{color:var(--muted);margin:0 8px 0 0;font-family:Inter,system-ui,sans-serif}
.nt-repl{color:var(--muted);font-weight:400}
.nt-desc{margin-top:3px;color:var(--muted);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nt-meta{display:none;margin-top:6px;color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.nt-owners{grid-area:owners;display:flex;align-items:center;min-width:0}
.nt-av{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--steel);color:var(--ink);font-size:13px;font-weight:600;letter-spacing:-.02em;box-shadow:0 0 0 2px var(--bg);flex:none}
.nt-av+.nt-av{margin-left:-3px}
a.nt-item:hover .nt-av{box-shadow:0 0 0 2px var(--panel)}
.nt-more{margin-left:6px;color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.nt-labs,.nt-when{text-align:right;font-variant-numeric:tabular-nums;min-width:0}
.nt-labs{grid-area:labs}
.nt-when{grid-area:when}
.nt-big{display:block;font-size:15px;font-weight:600;color:var(--ink);white-space:nowrap}
.nt-small{display:block;margin-top:2px;font-size:13px;color:var(--muted);white-space:nowrap}
.nt-soon .nt-big{color:var(--red)}
.nt-fixes{grid-area:fixes;min-width:0}
.nt-bar{display:flex;gap:2px;height:8px}
.nt-seg{min-width:4px;height:100%;border-radius:2px}
.nt-s-merged{background:var(--steel)}
.nt-s-ready{background:var(--ink)}
.nt-s-review{background:var(--red)}
.nt-s-running{box-shadow:inset 0 0 0 1.5px var(--ink)}
@media (prefers-reduced-motion:no-preference){.nt-s-running{animation:nt-pulse 2.4s ease-in-out infinite}}
@keyframes nt-pulse{50%{opacity:.35}}
.nt-fx-l{display:flex;justify-content:space-between;gap:8px;margin-top:7px;font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}
.nt-pend{display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.nt-pend>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.nt-go{grid-area:go;display:flex;color:var(--steel);transition:transform .15s,color .15s}
a.nt-item:hover .nt-go,a.nt-item:focus-visible .nt-go{color:var(--ink);transform:translateX(2px)}
.nt-empty{padding:32px 12px;color:var(--muted);border-bottom:1px solid var(--line)}
.nt-h2{font:600 18px/1.2 "Inter Tight",Inter,system-ui,sans-serif;letter-spacing:-.01em;margin:40px 0 8px}
.nt-grid.nt-log{grid-template-columns:8px minmax(0,1fr) minmax(0,180px) 88px;grid-template-areas:none;min-height:44px;padding-block:10px;font-size:14px}
.nt-log>*{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nt-dot{width:8px;height:8px;border-radius:2px}
.nt-pr{font:500 13px ${MONO};margin:0 6px}
.nt-lnote{font:13px ${MONO};color:var(--muted)}
.nt-ago{text-align:right;color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}


@container (max-width:1000px){
  .nt-grid{grid-template-columns:96px minmax(0,1fr) 88px 180px 96px 16px;grid-template-areas:"kind notice labs fixes when go"}
  .nt-owners{display:none}
}
@container (max-width:860px){
  .nt-grid{grid-template-columns:16px minmax(0,1fr) 72px 192px 88px 16px;column-gap:12px}
  .nt-kind-t{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  .nt-legend{display:none}
}
@container (max-width:700px){
  .nt-cols{display:none}
  .nt-list{border-top:1px solid var(--line)}
  .nt-grid{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"notice when" "fixes fixes";row-gap:12px;column-gap:12px;align-items:start}
  .nt-item{padding-block:14px}
  .nt-kind,.nt-labs,.nt-go{display:none}
  .nt-name{white-space:normal}
  .nt-desc{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
  .nt-meta{display:block}
  .nt-grid.nt-log{grid-template-columns:8px minmax(0,1fr) auto;align-items:center}
  .nt-lnote{display:none}
}
@container (max-width:520px){
  .nt-row{flex-direction:column;align-items:stretch}
  .nt-input{min-height:112px}
}`;

  RR_VIEWS.notices = function (el) {
    if (!document.getElementById('style-notices')) {
      const s = document.createElement('style');
      s.id = 'style-notices';
      s.textContent = css;
      document.head.appendChild(s);
    }
    const RR = window.RR;
    const hitsFor = id => RR.hits.filter(h => h.noticeId === id);
    const courseIds = hs => [...new Set(hs.map(h => h.courseId))];
    const daysLeft = d => Math.round((Date.parse(d) - Date.parse(RR.today)) / 864e5);
    let filter = 'all', scanningId = null;

    el.innerHTML = `
<div class="nt">
  <header class="nt-top">
    <h1 class="nt-title">Retirement notices</h1>
    <p class="nt-sum"></p>
  </header>
  <form class="nt-paste">
    <div class="nt-paste-h">
      <label class="nt-label" for="nt-input">Paste a retirement notice</label>
      <span class="nt-hint">Checks ${num(FILES)} lab files in ${num(RR.courses.length)} course repos <kbd>⌘</kbd><kbd>↵</kbd></span>
    </div>
    <div class="nt-row">
      <textarea id="nt-input" class="nt-input" rows="2" spellcheck="false" placeholder="lumen-13b-chat-v2 will be withdrawn from the model catalog on 3 March 2027. Move workloads to lumen-3-8b-instruct."></textarea>
      <button class="nt-btn" type="submit">Scan labs</button>
    </div>
    <div class="nt-prog" hidden>
      <div class="nt-prog-t"><span class="nt-ptext"></span><span class="nt-pfile"></span></div>
      <div class="nt-track" role="progressbar" aria-label="Files scanned" aria-valuemin="0" aria-valuemax="${FILES}" aria-valuenow="0"><div class="nt-fill"></div></div>
    </div>
  </form>
  <div class="nt-tools">
    <div class="nt-tabs" role="group" aria-label="Filter notices"></div>
    <ul class="nt-legend" aria-label="Fix status">
      <li><span class="nt-sw nt-s-merged"></span>Merged</li>
      <li><span class="nt-sw nt-s-ready"></span>Ready</li>
      <li><span class="nt-sw nt-s-review"></span>Needs a human</li>
      <li><span class="nt-sw nt-s-running"></span>Running</li>
    </ul>
  </div>
  <div class="nt-grid nt-cols" aria-hidden="true">
    <span class="nt-kind"><span class="nt-kind-t">Kind</span></span><span class="nt-notice">Notice</span><span class="nt-owners">Owners</span>
    <span class="nt-labs">Affected</span><span class="nt-fixes">Fixes</span><span class="nt-when">Retires</span>
  </div>
  <ol class="nt-list"></ol>
  <h2 class="nt-h2">Recent activity</h2>
  <ol class="nt-list nt-acts"></ol>
</div>`;

    const $ = s => el.querySelector(s);
    const sum = $('.nt-sum'), tabs = $('.nt-tabs'), list = $('.nt-list'), acts = $('.nt-acts');
    const form = $('.nt-paste'), input = $('.nt-input'), scanBtn = $('.nt-paste .nt-btn');
    const prog = $('.nt-prog'), ptext = $('.nt-ptext'), pfile = $('.nt-pfile'), track = $('.nt-track'), fill = $('.nt-fill');

    // Counts files up to FILES over ms, then calls done. Stops if the view is replaced.
    function fakeScan(ms, tick, done) {
      const t0 = performance.now();
      const iv = setInterval(() => {
        if (!el.isConnected) return clearInterval(iv);
        const p = Math.min(1, (performance.now() - t0) / ms);
        tick(Math.round(FILES * p), p);
        if (p === 1) { clearInterval(iv); done(); }
      }, 40);
    }

    function row(no) {
      const hs = hitsFor(no.id), d = daysLeft(no.retires);
      const cs = courseIds(hs).map(id => RR.courses.find(c => c.id === id)).sort((a, b) => b.learnersPerMonth - a.learnersPerMonth);
      const kind = no.kind === 'model' ? 'Model' : 'Library';
      const reach = `${pl(hs.length, 'lab')} · ${pl(cs.length, 'course')}`;
      const cells = [
        `<span class="nt-kind" title="${kind}">${ICON[no.kind]}<span class="nt-kind-t">${kind}</span></span>`,
        `<div class="nt-notice">
          <p class="nt-name"><span class="nt-nw">${no.name}</span> <span class="nt-nw"><span class="nt-arrow" aria-hidden="true">→</span><span class="nt-vh"> replaced by </span><span class="nt-repl">${no.replacement}</span></span></p>
          <p class="nt-desc">${no.summary}</p>
          <p class="nt-meta">${kind}${no.scanned ? ' · ' + reach : ''}</p>
        </div>`,
        `<span class="nt-owners">${cs.slice(0, 3).map(c => `<span class="nt-av" title="${c.owner}">${initials(c)}</span>`).join('')}${cs.length > 3 ? `<span class="nt-more">+${cs.length - 3}</span>` : ''}</span>`,
        `<span class="nt-labs">${no.scanned ? `<span class="nt-big">${pl(hs.length, 'lab')}</span><span class="nt-small">${pl(cs.length, 'course')}</span>` : '<span class="nt-small">–</span>'}</span>`,
      ];

      if (!no.scanned) {
        const busy = scanningId === no.id;
        cells.push(`<div class="nt-fixes nt-pend"><span data-scan-label="${no.id}">${busy ? 'Scanning…' : 'Not scanned yet'}</span><button class="nt-btn nt-sec" type="button" data-scan="${no.id}"${busy ? ' disabled' : ''}>Scan</button></div>`);
      } else if (!hs.length) {
        cells.push('<div class="nt-fixes nt-pend"><span>No labs affected</span></div>');
      } else {
        const counts = STATUSES.map(([s, label]) => [s, label, hs.filter(h => h.status === s).length]).filter(x => x[2]);
        const n = s => (counts.find(x => x[0] === s) || [, , 0])[2];
        const breakdown = counts.map(([, label, c]) => `${num(c)} ${label(c)}`).join(', ');
        const right = n('review') ? `<span class="nt-red">${num(n('review'))} ${STATUSES[2][1](n('review'))}</span>` : n('ready') ? `<span>${num(n('ready'))} ready</span>` : '';
        cells.push(`<div class="nt-fixes">
          <div class="nt-bar" role="img" aria-label="${breakdown}" title="${breakdown}">${counts.map(([s, , c]) => `<span class="nt-seg nt-s-${s}" style="width:${(c / hs.length) * 100}%"></span>`).join('')}</div>
          <div class="nt-fx-l"><span>${num(n('merged'))}/${num(hs.length)} merged</span>${right}</div>
        </div>`);
      }
      cells.push(`<span class="nt-when${d < 60 ? ' nt-soon' : ''}"><span class="nt-big">${pl(d, 'day')}</span><span class="nt-small">${fmtDate(no.retires)}</span></span>`);

      return hs.length
        ? `<a class="nt-grid nt-item" href="#impact" data-id="${no.id}">${cells.join('')}<span class="nt-go">${CHEVRON}</span></a>`
        : `<div class="nt-grid nt-item">${cells.join('')}</div>`;
    }

    function render() {
      const all = [...RR.notices].sort((a, b) => a.retires.localeCompare(b.retires));
      const scanned = all.filter(x => x.scanned);
      const hs = RR.hits.filter(h => scanned.some(x => x.id === h.noticeId));
      const ready = hs.filter(h => h.status === 'ready').length;
      const review = hs.filter(h => h.status === 'review').length;
      sum.innerHTML = `<b>${num(scanned.length)}</b> of ${num(all.length)} scanned · <b>${num(hs.length)}</b> labs across <b>${num(courseIds(hs).length)}</b> courses affected · <b>${num(ready)}</b> ${ready === 1 ? 'fix' : 'fixes'} ready to merge · <b class="nt-red">${num(review)}</b> ${review === 1 ? 'needs' : 'need'} a human`;

      tabs.innerHTML = FILTERS.map(([id, label, fn]) => `<button class="nt-tab" type="button" data-filter="${id}" aria-pressed="${id === filter}">${label}<span>${all.filter(fn).length}</span></button>`).join('');
      const shown = all.filter(FILTERS.find(f => f[0] === filter)[2]);
      list.innerHTML = shown.length
        ? shown.map(no => `<li>${row(no)}</li>`).join('')
        : `<li class="nt-empty">${filter === 'pending' ? 'Every notice has been scanned.' : 'No scanned notices yet.'}</li>`;
    }

    // Recent activity: the newest drafted fixes across scanned notices. Links into the fix queue.
    const VERB = { running: 'Running', ready: 'Drafted', review: 'Needs a human', merged: 'Merged' };
    const AGO = s => s === 'yesterday' ? 1440 : parseInt(s, 10) * (/day/.test(s) ? 1440 : /\dh/.test(s) ? 60 : 1);
    function renderActivity() {
      const items = RR.hits.filter(h => h.drafted && RR.notices.find(n => n.id === h.noticeId).scanned)
        .sort((a, b) => AGO(a.drafted) - AGO(b.drafted)).slice(0, 6);
      acts.previousElementSibling.hidden = !items.length;
      acts.innerHTML = items.map(h => {
        const c = RR.courses.find(x => x.id === h.courseId);
        return `<li><a class="nt-grid nt-item nt-log" href="#fixes" data-hit="${h.id}" data-notice="${h.noticeId}">
          <span class="nt-dot nt-s-${h.status}"></span>
          <span><span class="${h.status === 'review' ? 'nt-red' : ''}">${VERB[h.status]}</span>${h.pr ? `<span class="nt-pr">#${h.pr}</span>` : ' '}${h.lab} <span class="nt-repl">\u00b7 ${c.title}</span></span>
          <span class="nt-lnote">${RR.notices.find(n => n.id === h.noticeId).name}</span>
          <span class="nt-ago">${h.drafted}</span></a></li>`;
      }).join('');
    }
    acts.addEventListener('click', e => {
      const a = e.target.closest('a[data-hit]');
      if (a) { RR.state.noticeId = a.dataset.notice; RR.state.hitId = a.dataset.hit; } // href="#fixes" navigates
    });

    tabs.addEventListener('click', e => {
      const b = e.target.closest('[data-filter]');
      if (b) { filter = b.dataset.filter; render(); }
    });

    list.addEventListener('click', e => {
      const a = e.target.closest('a[data-id]');
      if (a) { RR.state.noticeId = a.dataset.id; RR.state.hitId = null; return; } // href="#impact" does the navigation
      const b = e.target.closest('button[data-scan]');
      if (!b || scanningId) return;
      const no = RR.notices.find(x => x.id === b.dataset.scan);
      scanningId = no.id;
      render();
      fakeScan(1600, c => {
        const label = el.querySelector(`[data-scan-label="${no.id}"]`); // re-query: a filter click re-renders the list
        if (label) label.textContent = `Scanning… ${num(c)}`;
      }, () => {
        scanningId = null;
        no.scanned = true;
        render();
        const n = hitsFor(no.id).length;
        RR.toast(`Scanned ${num(FILES)} lab files for ${no.name}. ${n ? `${pl(n, 'lab')} affected.` : 'No labs affected.'}`, () => { no.scanned = false; render(); });
      });
    });

    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); form.requestSubmit(); }
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (scanBtn.disabled) return;
      if (!input.value.trim()) input.value = input.placeholder;
      // ponytail: fake matcher, any pasted text maps to a known notice (n1 by default)
      const target = RR.notices.find(x => x.scanned && input.value.includes(x.name)) || RR.notices.find(x => x.id === 'n1');
      scanBtn.disabled = input.disabled = true;
      scanBtn.textContent = 'Scanning…';
      prog.hidden = false;
      fakeScan(2000, (c, p) => {
        ptext.textContent = `Scanning ${num(FILES)} lab files… ${num(c)}`;
        pfile.textContent = RR.hits[c % RR.hits.length].file;
        track.setAttribute('aria-valuenow', c);
        fill.style.width = p * 100 + '%';
      }, () => {
        const hs = hitsFor(target.id);
        ptext.textContent = `Found ${pl(hs.length, 'lab')} across ${pl(courseIds(hs).length, 'course')}. Opening impact…`;
        pfile.textContent = '';
        setTimeout(() => {
          if (!el.isConnected) return;
          RR.state.noticeId = target.id;
          RR.state.hitId = null;
          RR.go('impact');
        }, 700);
      });
    });

    render();
    renderActivity();
  };
}
