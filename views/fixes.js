{ // views/fixes.js: the fix queue for RR.state.noticeId, laid out like a code-review tool
  window.RR_VIEWS = window.RR_VIEWS || {};

  const UI = "Inter,ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif";
  const HEAD = "'Inter Tight',Inter,ui-sans-serif,system-ui,sans-serif";
  const MONO = "'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace";
  const CSS = `
.fx{container:fx/inline-size;display:grid;grid-template-columns:minmax(0,1fr);gap:22px}
.fx code{font-family:${MONO};padding:0;background:none}
.fx-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px 24px}
.fx-head>div{min-width:0}
.fx-title{margin:0;font:700 40px/1.05 ${HEAD};letter-spacing:-.02em}
.fx-sub{margin:10px 0 0;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;color:var(--muted);font-size:15px}
.fx-sub code{font-size:14px;font-weight:500;color:var(--ink);overflow-wrap:anywhere}
.fx-late{color:var(--red);font-weight:600}

.fx-prog{display:flex;flex-wrap:wrap;align-items:center;gap:10px 20px;padding:14px 0;border-block:1px solid var(--line);color:var(--muted);font-size:14px;font-variant-numeric:tabular-nums}
.fx-prog strong{color:var(--ink);font-weight:600}
.fx-bar{flex:1 1 200px;display:flex;gap:2px;height:6px}
.fx-bar span{min-width:3px;border-radius:2px}
.fx-legend{display:flex;flex-wrap:wrap;gap:4px 18px;margin:0;padding:0;list-style:none}
.fx-legend li{display:inline-flex;align-items:center;gap:7px;white-space:nowrap}
.fx-st{display:inline-block;flex:none;width:8px;height:8px;border-radius:2px}
.fx-s-review{background:var(--red)}
.fx-s-ready{background:var(--ink)}
.fx-s-merged{background:var(--steel)}
.fx-s-running{box-shadow:inset 0 0 0 1.5px var(--ink);animation:fx-pulse 2s ease-in-out infinite}
@keyframes fx-pulse{50%{opacity:.3}}

.fx-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;align-items:start}
.fx-queue{display:flex;flex-direction:column;min-width:0;max-height:420px;padding-bottom:12px;border-bottom:1px solid var(--line)}
.fx-qbar{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:30px;padding:0 8px 8px;color:var(--muted);font-size:13px}
.fx-keys{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.fx-keys span{margin:0 8px 0 3px}
.fx-keys span:last-child{margin-right:0}
.fx-list{position:relative;flex:1;min-height:0;overflow:auto;overscroll-behavior:contain}
.fx-group h3{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:8px;margin:0;padding:12px 8px 6px;background:var(--bg);font:600 13px/1.3 ${UI};letter-spacing:0;color:var(--muted)}
.fx-n{font-weight:500;font-variant-numeric:tabular-nums;color:var(--muted)}
.fx-row{display:grid;grid-template-columns:8px minmax(0,1fr) auto;align-items:center;gap:3px 10px;width:100%;min-height:56px;margin:1px 0;padding:8px 10px;border:0;border-radius:8px;background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}
.fx-row:hover{background:color-mix(in srgb,var(--panel) 60%,transparent)}
.fx-row[aria-current=true]{background:var(--panel)}
.fx-row:focus-visible{outline:2px solid var(--ink);outline-offset:-2px}
.fx-lab{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-when{color:var(--muted);font-size:13px;white-space:nowrap}
.fx-rmeta{grid-column:2/-1;color:var(--muted);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-rmeta code{font-size:13px;color:var(--ink)}
.fx-done .fx-lab,.fx-done .fx-rmeta code{color:var(--muted)}

.fx-detail{display:grid;gap:24px;min-width:0;scroll-margin-top:16px}
.fx-detail>*{min-width:0}
.fx-pr{display:grid;gap:12px}
.fx-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px}
.fx-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:0;color:var(--muted);font-size:14px}
.fx-meta b{color:var(--ink);font-weight:600}
.fx-pager{display:flex;align-items:center;gap:6px;color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.fx-pager span{margin-right:4px}
.fx-icon{display:inline-grid;place-items:center;width:40px;height:40px;min-height:40px;padding:0;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);cursor:pointer}
.fx-icon:hover{background:var(--panel);border-color:var(--steel)}
.fx-prtitle{margin:0;font:600 26px/1.2 ${HEAD};letter-spacing:-.015em;overflow-wrap:anywhere}
.fx-prtitle:focus{outline:none}
.fx-prtitle span{font:400 .78em ${MONO};letter-spacing:0;color:var(--muted)}
.fx .fx-branch{padding:2px 7px;border-radius:6px;background:var(--panel);font-size:13px;font-weight:500;color:var(--ink);overflow-wrap:anywhere}
.fx-av{display:inline-grid;place-items:center;flex:none;width:24px;height:24px;border-radius:50%;background:var(--steel);color:var(--ink);font:600 13px/1 ${UI};letter-spacing:-.03em}
.fx-desc{margin:0;max-width:72ch;font-size:15px;line-height:1.6}
.fx-desc code{white-space:nowrap;padding:.1em .35em;border-radius:5px;background:var(--panel);font-size:14px}

.fx-mbox{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px;padding:16px 18px;border-radius:10px;background:var(--panel)}
.fx-mtext{flex:1 1 280px;display:flex;align-items:flex-start;gap:12px;min-width:0}
.fx-mtext strong{display:block;font-size:15px;font-weight:600}
.fx-mtext p{margin:2px 0 0;color:var(--muted);font-size:14px}
.fx-badge{display:inline-grid;place-items:center;flex:none;width:32px;height:32px;border-radius:50%;color:var(--bg)}
.fx-badge.fx-s-merged{color:var(--muted)}
.fx-badge.fx-s-running{color:var(--ink);animation:none}
.fx-mbox>.fx-btn,.fx-mbox>.fx-meta{margin-left:auto}

.fx-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:40px;padding:0 16px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:500 14px/1 ${UI};white-space:nowrap;text-decoration:none;cursor:pointer}
.fx-btn:hover{background:var(--panel);border-color:var(--steel)}
.fx-pri{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.fx-pri:hover{background:color-mix(in srgb,var(--ink) 84%,var(--bg));border-color:transparent}
.fx-btn:disabled{opacity:1;background:transparent;border-color:var(--line);color:var(--muted)}
.fx-btn kbd{min-width:0;height:20px;padding:0 5px;border-color:color-mix(in srgb,currentColor 35%,transparent);background:none;color:inherit;font:500 13px/1 ${MONO}}

.fx-h{display:flex;align-items:center;gap:8px;margin:0 0 10px;font:600 15px/1.3 ${UI};letter-spacing:0}
.fx-file{border:1px solid var(--line);border-radius:10px;overflow:hidden}
.fx-file>summary{display:flex;align-items:center;gap:10px;min-height:44px;padding:6px 14px;background:var(--panel);cursor:pointer;list-style:none;font:500 13px/1.4 ${MONO}}
.fx-file>summary::-webkit-details-marker,.fx-ci>summary::-webkit-details-marker{display:none}
.fx-file[open]>summary{border-bottom:1px solid var(--line)}
.fx-file>summary:focus-visible{outline-offset:-2px}
.fx-caret{flex:none;color:var(--muted);transition:transform .15s}
details:not([open])>summary .fx-caret{transform:rotate(-90deg)}
.fx-path{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;direction:rtl;text-align:left}
.fx-stat{flex:none;white-space:nowrap;font-variant-numeric:tabular-nums}
.fx-minus{color:var(--red)}
.fx-scroll{overflow-x:auto}
.fx-diff{width:100%;border-collapse:collapse;font:400 13px/21px ${MONO}}
.fx-diff tr:hover{background:none}
.fx-diff td{padding:0;border:0;vertical-align:top}
.fx-diff .fx-ln{width:1%;min-width:44px;padding:0 10px;text-align:right;color:var(--muted);user-select:none;white-space:nowrap}
.fx-diff .fx-sg{width:1%;padding:0 6px 0 4px;color:var(--muted);user-select:none}
.fx-diff .fx-code{padding-right:24px;white-space:pre}
.fx-diff .fx-hunk td{padding:5px 12px;background:color-mix(in srgb,var(--panel) 55%,transparent);color:var(--muted)}
.fx-del td{background:var(--code-del)}
.fx-add td{background:var(--code-add)}
.fx-diff .fx-del .fx-sg{color:var(--red)}
.fx-diff .fx-add .fx-sg{color:var(--ink)}
.fx-diff mark{border-radius:3px;color:inherit}
.fx-del mark{background:color-mix(in srgb,var(--red) 24%,transparent)}
.fx-add mark{background:var(--steel)}

.fx-ci{border-radius:10px;overflow:hidden;background:light-dark(var(--ink),var(--side));color:light-dark(var(--bg),var(--ink))}
.fx-ci>summary{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;min-height:48px;padding:10px 16px;cursor:pointer;list-style:none;font-size:14px}
.fx-ci[open]>summary{border-bottom:1px solid color-mix(in srgb,currentColor 14%,transparent)}
.fx-ci>summary:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
.fx-ci .fx-caret,.fx-dim{color:color-mix(in srgb,currentColor 55%,transparent)}
.fx-ci-name{font:500 13px ${MONO}}
.fx-ci-time{margin-left:auto;font:400 13px ${MONO};white-space:nowrap}
.fx-ci-review{color:var(--red)}
.fx-log{overflow-x:auto;padding:10px 0 12px;font:400 13px/21px ${MONO}}
.fx-log>div{width:max-content;min-width:100%}
.fx-log p{display:grid;grid-template-columns:48px 62px auto;margin:0;padding-right:24px;white-space:pre}
.fx-log p>span:first-child{padding-right:16px;text-align:right;user-select:none}
.fx-log p>span:nth-child(2){user-select:none}
.fx-log .fx-q>span:last-child{color:color-mix(in srgb,currentColor 55%,transparent)}
.fx-log .fx-bad{background:color-mix(in srgb,var(--red) 22%,transparent)}
.fx-log .fx-err{color:var(--red);font-weight:500}
.fx-cursor{display:inline-block;width:7px;height:14px;margin-left:6px;vertical-align:-2px;background:currentColor;animation:fx-pulse 1s steps(1) infinite}
.fx-spin{animation:fx-rot .9s linear infinite}
@keyframes fx-rot{to{transform:rotate(360deg)}}
/* After every font shorthand, which would reset it: no <| or -> ligatures in code. */
.fx code,.fx-diff,.fx-log,.fx-ci-name,.fx-ci-time,.fx-file>summary{font-variant-ligatures:none}

.fx-empty{display:grid;gap:10px;justify-items:start;padding:28px;border-radius:10px;background:var(--panel)}
.fx-empty strong{font:600 18px/1.3 ${HEAD}}
.fx-empty p{margin:0 0 6px;max-width:60ch;color:var(--muted)}

@container fx (min-width:780px){
  .fx-grid{grid-template-columns:minmax(260px,340px) minmax(0,1fr);gap:0}
  .fx-queue{position:sticky;top:16px;max-height:calc(100vh - 32px);padding:0 12px 0 0;border:0;border-right:1px solid var(--line)}
  .fx-detail{padding-left:32px}
}
@container fx (max-width:560px){
  .fx-title{font-size:32px}
  .fx-head>.fx-btn{width:100%}
  .fx-prtitle{font-size:22px}
  .fx-keys{display:none}
}
@media (hover:none){.fx-keys{display:none}}
@media (prefers-reduced-motion:reduce){.fx-s-running,.fx-spin,.fx-cursor,.fx-caret{animation:none;transition:none}}
`;

  const GROUPS = [['review', 'Needs a human first'], ['ready', 'Ready to merge'], ['running', 'Running'], ['merged', 'Merged']];
  const LABEL = { review: 'Needs a human', ready: 'Ready', running: 'Running', merged: 'Merged' };
  const COUNT = { review: 'need a human', ready: 'ready', running: 'running' };
  const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const ICON = {
    ok: '<circle cx="8" cy="8" r="6.5"/><path d="M5.3 8.3l1.9 1.9 3.6-4"/>',
    fail: '<circle cx="8" cy="8" r="6.5"/><path d="M6 6l4 4m0-4l-4 4"/>',
    check: '<path d="M4.5 8.4l2.3 2.3 4.7-5"/>',
    alert: '<path d="M8 4.2v4.6"/><path d="M8 11.6v.1"/>',
    merge: '<circle cx="5" cy="3.8" r="1.5"/><circle cx="5" cy="12.2" r="1.5"/><circle cx="11.5" cy="8.6" r="1.5"/><path d="M5 5.3v5.4M5 5.3c0 2.6 2 3.3 5 3.3"/>',
    spin: '<circle cx="8" cy="8" r="6" opacity=".3"/><path d="M8 2a6 6 0 0 1 6 6"/>',
    up: '<path d="M4 10l4-4 4 4"/>',
    down: '<path d="M4 6l4 4 4-4"/>',
  };
  // Same radar mark as the sidebar (styled by .rr-mark in styles.css): the avatar for every drafted fix.
  const MARK = '<svg class="rr-mark" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6"/><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="4"/><path class="rr-sweep" d="M12 12V4.5A7.5 7.5 0 0 1 17.3 6.7z"/><path class="rr-beam" d="M12 12l5.3-5.3"/><circle class="rr-blip" cx="15.4" cy="15.2" r="1.3"/></svg>';
  const svg = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

  // Data is ours, but code samples hold < and & (prompt templates), so escape before innerHTML.
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const day = s => Date.parse(s + 'T00:00:00Z') / 864e5;
  const fmtDate = s => { const [y, m, d] = s.split('-'); return `${+d} ${MONTHS[m - 1]} ${y}`; };
  const dur = s => s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
  const clock = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const num = h => parseInt(String(h.id).replace(/\D/g, ''), 10) || 0;
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // Line diff by LCS (snippets are 1 to 4 lines), so unchanged lines show as context like a real PR.
  function lineDiff(a, b) {
    const L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
      L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const ops = [];
    let i = 0, j = 0;
    while (i < a.length || j < b.length) {
      if (i < a.length && j < b.length && a[i] === b[j]) { ops.push(['=', a[i]]); i++; j++; }
      else if (i < a.length && (j === b.length || L[i + 1][j] >= L[i][j + 1])) ops.push(['-', a[i++]]);
      else ops.push(['+', b[j++]]);
    }
    return ops;
  }

  // Highlight the changed middle of a paired line, GitHub style; skip it when most of the line changed.
  function words(a, b) {
    let p = 0, s = 0;
    while (p < a.length && p < b.length && a[p] === b[p]) p++;
    while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
    const hl = t => {
      const mid = t.slice(p, t.length - s);
      return mid && mid.length < t.trim().length * .8 ? esc(t.slice(0, p)) + `<mark>${esc(mid)}</mark>` + esc(t.slice(t.length - s)) : esc(t);
    };
    return [hl(a), hl(b)];
  }

  RR_VIEWS.fixes = function (el) {
    if (!document.getElementById('style-fixes')) {
      const st = document.createElement('style');
      st.id = 'style-fixes';
      st.textContent = CSS;
      document.head.appendChild(st);
    }

    const RR = window.RR;
    let notice;
    const course = id => RR.courses.find(c => c.id === id) || { title: 'Unknown course', owner: 'the owner', learnersPerMonth: 0 };
    const initials = c => c.initials || c.owner.split(/\s+/).map(w => w[0] || '').join('').slice(0, 2).toUpperCase();
    const drafted = h => h.drafted || `${1 + num(h) % 9}h ago`;
    const hits = () => RR.hits.filter(h => h.noticeId === notice.id);
    const order = () => { const all = hits(); return GROUPS.flatMap(([s]) => all.filter(h => h.status === s)); };
    const selected = () => hits().find(h => h.id === RR.state.hitId);
    const toast = (msg, undo) => { if (typeof RR.toast === 'function') RR.toast(msg, undo); };

    const body = document.createElement('div');
    body.className = 'fx';
    el.append(body);

    function runLog(h) {
      const n = num(h);
      const m = /(?:step|cell)\s+(\d+)/i.exec(h.note || '');
      const fail = h.status === 'review' ? (m ? +m[1] : 2 + n % 4) : 0;
      const cells = Math.max(6 + n % 7, fail + 2);
      const last = fail || (h.status === 'running' ? 1 + n % (cells - 1) : cells);
      const total = h.runSeconds || 38 + n % 50; // running: seconds so far
      const setup = Math.round(total * .2);
      const w = Array.from({ length: last }, (_, i) => 1 + (n + i * 7) % 5);
      const per = (total - setup) / w.reduce((x, y) => x + y);
      const lines = [];
      const out = (t, text, cls = '') => lines.push([Math.round(t), text, cls]);
      out(0, `$ rr lab run ${h.file} --image python-3.11`);
      out(1, `Installing requirements (${8 + n % 9} packages)`, 'fx-q');
      out(setup, `Kernel ready, running ${cells} cells`, 'fx-q');
      let t = setup;
      w.forEach((wi, i) => {
        const cell = `cell ${String(i + 1).padStart(2)}`;
        if (i === last - 1 && h.status === 'running') return out(t, `▸ ${cell}  running`, 'fx-live');
        const d = wi * per;
        t += d;
        if (i === last - 1 && fail) {
          out(t, `✗ ${cell}  failed  ${d.toFixed(1).padStart(5)}s`, 'fx-bad');
          out(t, '    AssertionError: output does not match the expected answer in the lab text', 'fx-bad');
        } else out(t, `✓ ${cell}  passed  ${d.toFixed(1).padStart(5)}s`);
      });
      if (fail) out(total, `Run failed: ${fail - 1} of ${cells} cells passed, ${cells - fail} skipped`, 'fx-err');
      else if (h.status !== 'running') {
        out(total, `${cells} of ${cells} cells passed, outputs match the lab text`);
        out(total, `Attached the executed notebook to #${h.pr}`, 'fx-q');
      }
      const html = lines.map(([ts, text, cls], i) => `<p class="${cls}"><span class="fx-dim">${i + 1}</span><span class="fx-dim">${clock(ts)}</span><span>${esc(text)}${cls === 'fx-live' ? '<span class="fx-cursor"></span>' : ''}</span></p>`).join('');
      return { cells, fail, last, total, html };
    }

    function diff(h) {
      const a = String(h.before).split('\n'), b = String(h.after).split('\n');
      const ops = lineDiff(a, b);
      const tr = (cls, o, n, sg, code) => `<tr class="${cls}"><td class="fx-ln">${o}</td><td class="fx-ln">${n}</td><td class="fx-sg">${sg}</td><td class="fx-code">${code}</td></tr>`;
      let o = h.line, n = h.line, rows = '', dels = 0, adds = 0;
      for (let i = 0; i < ops.length;) {
        if (ops[i][0] === '=') { rows += tr('', o++, n++, ' ', esc(ops[i++][1])); continue; }
        const del = [], add = [];
        for (; i < ops.length && ops[i][0] !== '='; i++) (ops[i][0] === '-' ? del : add).push(ops[i][1]);
        const pairs = del.map((d, k) => k < add.length ? words(d, add[k]) : [esc(d)]);
        del.forEach((d, k) => { rows += tr('fx-del', o++, '', '-', pairs[k][0]); });
        add.forEach((x, k) => { rows += tr('fx-add', '', n++, '+', k < del.length ? pairs[k][1] : esc(x)); });
        dels += del.length; adds += add.length;
      }
      return `<details class="fx-file" open>
        <summary>${svg('down', 'fx-caret')}<span class="fx-path" title="${esc(h.file)}">${esc(h.file)}</span><span class="fx-stat">+${adds} <span class="fx-minus">−${dels}</span></span></summary>
        <div class="fx-scroll"><table class="fx-diff"><tbody>
          <tr class="fx-hunk"><td colspan="4">@@ -${h.line},${a.length} +${h.line},${b.length} @@</td></tr>${rows}
        </tbody></table></div>
      </details>`;
    }

    function describe(h, c) {
      const [no, name] = h.lab.split(/:\s*/);
      const lab = name ? `${esc(no)} (${esc(name)})` : esc(h.lab);
      const lead = `${lab} of ${esc(c.title)} uses <code>${esc(notice.name)}</code>, which retires on ${fmtDate(notice.retires)}. I switched it to <code>${esc(notice.replacement)}</code>`;
      if (h.status === 'review') return `${lead} and ran the lab, but it no longer matches the lab text on its own. The course owner should decide how the lab should read now.`;
      if (h.status === 'running') return `${lead} and I'm running the lab end to end now. The pull request opens when every cell passes.`;
      return `${lead} and ran the lab end to end. ${esc(h.note)}`;
    }

    function mergeBox(h, c, run) {
      const box = (st, icon, title, text, action) => `<div class="fx-mbox">
        <div class="fx-mtext"><span class="fx-badge fx-s-${st}">${svg(icon, st === 'running' ? 'fx-spin' : '')}</span><div><strong>${title}</strong><p>${text}</p></div></div>${action}
      </div>`;
      const owner = esc(c.owner);
      if (h.status === 'ready') return box('ready', 'check', 'Ready to merge',
        `Ran the patched lab end to end in ${dur(h.runSeconds)}, all ${run.cells} cells passed. No conflicts with main.`,
        '<button type="button" class="fx-btn fx-pri" data-act="merge">Merge pull request <kbd>M</kbd></button>');
      if (h.status === 'review') return box('review', 'alert', 'Needs a human', esc(h.note), h.assigned
        ? `<p class="fx-meta"><span class="fx-av" aria-hidden="true">${esc(initials(c))}</span>Assigned to ${owner}</p>`
        : `<button type="button" class="fx-btn fx-pri" data-act="assign">Assign to ${owner}</button>`);
      if (h.status === 'running') return box('running', 'spin', 'Waiting for the lab run',
        `Cell ${run.last} of ${run.cells} is running. Merge unlocks when every cell passes.`,
        '<button type="button" class="fx-btn" disabled>Merge pull request</button>');
      return box('merged', 'merge', 'Merged into main', `Learners get the fix on the next course publish. ${owner} was notified.`, '');
    }

    function row(h, sel) {
      const c = course(h.courseId);
      return `<button type="button" class="fx-row${h.status === 'merged' ? ' fx-done' : ''}" data-id="${esc(h.id)}" aria-current="${h === sel}">
        <span class="fx-st fx-s-${h.status}"></span><span class="fx-lab">${esc(h.lab)}</span><span class="fx-when">${esc(drafted(h))}</span>
        <span class="fx-rmeta">${h.pr ? `<code>#${h.pr}</code>` : 'Draft'} · ${h.assigned ? `assigned to ${esc(c.owner)}` : esc(c.title)}</span>
      </button>`;
    }

    function detail(h) {
      const c = course(h.courseId), o = order(), i = o.indexOf(h), run = runLog(h);
      const pr = h.pr ? `#${h.pr}` : 'Draft';
      const branch = `rr/${slug(notice.replacement)}/${h.file.split('/')[1] || h.id}`;
      const ci = {
        ready: [svg('ok'), `Passed in ${dur(run.total)}`],
        merged: [svg('ok'), `Passed in ${dur(run.total)}`],
        review: [svg('fail'), `Failed at cell ${run.fail} · ${dur(run.total)}`],
        running: [svg('spin', 'fx-spin'), `Running · ${dur(run.total)} so far`],
      }[h.status];
      return `<article class="fx-detail" aria-labelledby="fx-pr-title">
        <header class="fx-pr">
          <div class="fx-top">
            <p class="fx-meta"><span class="chip ${h.status}">${LABEL[h.status]}</span></p>
            <div class="fx-pager"><span>${i + 1} of ${o.length}</span>
              <button type="button" class="fx-icon" data-act="prev" aria-label="Previous fix (K)" title="Previous (K)"${i > 0 ? '' : ' disabled'}>${svg('up')}</button>
              <button type="button" class="fx-icon" data-act="next" aria-label="Next fix (J)" title="Next (J)"${i < o.length - 1 ? '' : ' disabled'}>${svg('down')}</button>
            </div>
          </div>
          <h2 id="fx-pr-title" class="fx-prtitle" tabindex="-1">Replace ${esc(notice.name)} in ${esc(h.lab).replace(/^Lab (\d+)/, 'Lab&nbsp;$1')} <span>${pr}</span></h2>
          <p class="fx-meta">${MARK}<b>Drafted by Radar</b><span>${esc(drafted(h))}</span><span aria-hidden="true">·</span><code class="fx-branch">main</code><span aria-label="from">←</span><code class="fx-branch">${esc(branch)}</code></p>
          <p class="fx-meta"><span>${esc(c.title)}</span><span aria-hidden="true">·</span><span class="fx-av" aria-hidden="true">${esc(initials(c))}</span><span>${esc(c.owner)}, owner</span><span aria-hidden="true">·</span><span>${c.learnersPerMonth.toLocaleString('en-US')} learners a month</span></p>
        </header>
        <p class="fx-desc">${describe(h, c)}</p>
        ${mergeBox(h, c, run)}
        <section><h3 class="fx-h">Files changed <span class="fx-n">1</span></h3>${diff(h)}</section>
        <section><h3 class="fx-h">Checks</h3>
          <details class="fx-ci" open>
            <summary><span class="fx-ci-${h.status}">${ci[0]}</span><span class="fx-ci-name">rr / lab-run</span><span class="fx-dim">python 3.11 · ${esc(h.file.split('/').pop())}</span><span class="fx-ci-time">${ci[1]}</span>${svg('down', 'fx-caret')}</summary>
            <div class="fx-log"><div>${run.html}</div></div>
          </details>
        </section>
      </article>`;
    }

    // Scroll only the queue, never the page, so the selected row stays in view below the sticky heading.
    function reveal(list, r) {
      const pad = 44;
      if (r.offsetTop - pad < list.scrollTop) list.scrollTop = r.offsetTop - pad;
      else if (r.offsetTop + r.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = r.offsetTop + r.offsetHeight - list.clientHeight + 8;
    }

    function render(focusSel) {
      notice = RR.notices.find(n => n.id === RR.state.noticeId) || RR.notices[0];
      RR.state.noticeId = notice.id;
      const all = hits(), by = s => all.filter(h => h.status === s);
      const sel = selected() || by('review')[0] || by('ready')[0] || all[0];
      if (sel) RR.state.hitId = sel.id;
      const old = body.querySelector('.fx-list'), top = old ? old.scrollTop : 0;
      const left = Math.round(day(notice.retires) - day(RR.today));
      const ready = by('ready').length;

      const head = `<header class="fx-head">
        <div>
          <h1 class="fx-title">Fix queue</h1>
          <p class="fx-sub"><code>${esc(notice.name)}</code><span aria-hidden="true">→</span><code>${esc(notice.replacement)}</code><span aria-hidden="true">·</span><span>retires ${fmtDate(notice.retires)}</span><span aria-hidden="true">·</span><span class="${left < 60 ? 'fx-late' : ''}">${left} days left</span></p>
        </div>
        ${all.length ? `<button type="button" class="fx-btn fx-pri" data-act="merge-all"${ready ? '' : ' disabled'}>${ready ? `Merge all ${ready} ready <kbd>⇧M</kbd>` : 'Nothing ready to merge'}</button>` : ''}
      </header>`;

      if (!all.length) {
        body.innerHTML = head + `<div class="fx-empty">
          <strong>No fixes for ${esc(notice.name)} yet</strong>
          <p>${notice.scanned ? `No lab uses ${esc(notice.name)}, so there is nothing to change.` : 'This notice hasn\'t been scanned. Scan it from Notices and Radar drafts a pull request for every lab that uses it.'}</p>
          <a class="fx-btn fx-pri" href="#notices">Go to notices</a>
        </div>`;
        return;
      }

      const prog = `<div class="fx-prog">
        <span><strong>${by('merged').length} of ${all.length}</strong> merged</span>
        <div class="fx-bar" aria-hidden="true">${['merged', 'ready', 'running', 'review'].map(s => by(s).length ? `<span class="fx-s-${s}" style="flex:${by(s).length}"></span>` : '').join('')}</div>
        <ul class="fx-legend">${['review', 'ready', 'running'].map(s => `<li><span class="fx-st fx-s-${s}"></span>${by(s).length} ${COUNT[s]}</li>`).join('')}</ul>
      </div>`;
      const groups = GROUPS.map(([s, label]) => {
        const g = by(s);
        return g.length ? `<section class="fx-group" aria-label="${label}"><h3><span class="fx-st fx-s-${s}"></span>${label}<span class="fx-n">${g.length}</span></h3>${g.map(h => row(h, sel)).join('')}</section>` : '';
      }).join('');

      body.innerHTML = head + prog + `<div class="fx-grid">
        <div class="fx-queue">
          <div class="fx-qbar"><span>${all.length} fixes</span><span class="fx-keys"><kbd>J</kbd><kbd>K</kbd><span>move</span><kbd>M</kbd><span>merge</span></span></div>
          <nav class="fx-list" aria-label="Fix queue">${groups}</nav>
        </div>
        ${detail(sel)}
      </div>`;
      const list = body.querySelector('.fx-list');
      list.scrollTop = top;
      reveal(list, body.querySelector(`[data-id="${sel.id}"]`));
      const f = focusSel && body.querySelector(focusSel);
      if (f) f.focus({ preventScroll: true });
    }

    // Re-render this view if it is still on screen, then let the shell update its counts.
    function changed(focusSel) {
      if (body.isConnected) render(focusSel);
      if (typeof RR.refresh === 'function') RR.refresh();
    }

    function move(d, focusSel) {
      const o = order(), i = o.indexOf(selected());
      const h = o[Math.max(0, Math.min(o.length - 1, i + d))];
      if (!h) return;
      RR.state.hitId = h.id;
      const onRow = document.activeElement && document.activeElement.matches('.fx-row');
      render(focusSel || (onRow ? `[data-id="${h.id}"]` : null));
    }

    function act(a) {
      const h = selected();
      if (a === 'prev' || a === 'next') return move(a === 'next' ? 1 : -1, `[data-act="${a}"]:not(:disabled)`);
      if (a === 'merge-all') {
        const ready = hits().filter(x => x.status === 'ready');
        if (!ready.length) return;
        ready.forEach(x => { x.status = 'merged'; });
        changed('#fx-pr-title');
        return toast(`Merged ${ready.length} pull requests into main`, () => { ready.forEach(x => { x.status = 'ready'; }); changed(); });
      }
      if (!h) return;
      const c = course(h.courseId);
      if (a === 'merge') {
        if (h.status !== 'ready') return toast({ review: `#${h.pr} needs a human before it can merge`, running: 'This fix is still running its lab', merged: `#${h.pr} is already merged` }[h.status]);
        // Like archiving mail: the queue moves on to the next ready fix.
        const o = order(), i = o.indexOf(h);
        const next = o.slice(i + 1).find(x => x.status === 'ready') || o.slice(0, i).reverse().find(x => x.status === 'ready') || h;
        h.status = 'merged';
        RR.state.hitId = next.id;
        changed('#fx-pr-title');
        toast(`Merged #${h.pr} into main`, () => { h.status = 'ready'; RR.state.hitId = h.id; changed(); });
      } else if (a === 'assign' && h.status === 'review') {
        h.assigned = true;
        changed('#fx-pr-title');
        toast(`Assigned #${h.pr} to ${c.owner} with Radar's notes on the failing cell`, () => { h.assigned = false; changed(); });
      }
    }

    body.addEventListener('click', e => {
      const b = e.target.closest('[data-id],[data-act]');
      if (!b || b.disabled) return;
      if (!b.dataset.id) return act(b.dataset.act);
      RR.state.hitId = b.dataset.id;
      render(`[data-id="${b.dataset.id}"]`);
      // On narrow screens the queue stacks above the detail: bring the detail into view.
      const q = body.querySelector('.fx-queue'), det = body.querySelector('.fx-detail');
      if (det.getBoundingClientRect().top >= q.getBoundingClientRect().bottom - 1) det.scrollIntoView({ block: 'start' });
    });

    function onKey(e) {
      if (!body.isConnected) return document.removeEventListener('keydown', onKey);
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || !hits().length) return;
      if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
      const k = e.key.toLowerCase();
      if (k === 'j') move(1);
      else if (k === 'k') move(-1);
      else if (k === 'm' && !e.repeat) act(e.shiftKey ? 'merge-all' : 'merge');
      else return;
      e.preventDefault();
    }
    document.addEventListener('keydown', onKey);

    render();
  };
}
