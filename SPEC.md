# Retirement Radar: mockup spec (shared contract for every builder)

**What it is:** a clickable, static mockup of an internal tool for a course team. When an AI model or a library is retired, the tool shows every course and lab that uses it, and the tool drafts the replacement code and opens a pull request for each. The mockup doesn't really work and all data is fake. It must look like a shipped product.

**Story the three screens tell:** a retirement notice comes in → see the blast radius (N labs across M courses, X days left) → review the drafted fixes and merge them.

## Files (one owner each, never edit another builder's file)

| File | Owner | Purpose |
|---|---|---|
| `index.html` | foundation | Shell: head, fonts, header with nav, `<main id="view">`, hash router |
| `styles.css` | foundation | Tokens and base element styles only |
| `data.js` | foundation | All fake data, as `window.RR` |
| `views/notices.js` | notices builder | `#notices` view (start view) |
| `views/impact.js` | impact builder | `#impact` view |
| `views/fixes.js` | fixes builder | `#fixes` view |

Plain HTML/CSS/JS. No build step, no frameworks, no libraries. Must work opened straight from disk (`file://`) and when served. Scripts load in this order at the end of `<body>`: `data.js`, `views/notices.js`, `views/impact.js`, `views/fixes.js`, then the inline router.

## Data contract: `window.RR` (data.js)

```js
window.RR = {
  today: '2026-12-15',               // fixed "today"; compute days-left from this, never from the clock
  state: { noticeId: 'n1', hitId: null },   // shared selection; views read and write it
  go(view) { location.hash = view },        // navigation helper: RR.go('impact')
  notices: [ {
    id: 'n1',
    kind: 'model' | 'library',
    name: 'lumen-13b-chat-v2',        // the thing being retired
    replacement: 'lumen-3-8b-instruct',
    announced: '2026-12-02',
    retires: '2027-03-03',
    source: 'Model catalog lifecycle notice',
    scanned: true,                    // false = not scanned yet, has no hits
    summary: 'one sentence on what changes'
  } ],
  courses: [ { id: 'c1', title: 'Build a RAG chatbot with LangChain', owner: 'Priya S.', learnersPerMonth: 4200 } ],
  hits: [ {
    id: 'h1', noticeId: 'n1', courseId: 'c1',
    lab: 'Lab 3: Add memory to your chatbot',
    file: 'labs/03-memory/memory_chatbot.ipynb', line: 42,
    before: 'old code line(s)', after: 'replacement line(s)',
    status: 'merged' | 'ready' | 'review' | 'running',
    pr: 1287 | null,                  // null only while running
    runSeconds: 134 | null,           // how long the patched lab took to run end to end
    note: 'short note; for review status, why a human is needed'
  } ]
}
```

Fake data that must hold (views compute every number from the arrays, never hardcode them):
- **n1** `lumen-13b-chat-v2` → `lumen-3-8b-instruct`, model, retires 2027-03-03: **47 hits across 12 courses**. Statuses: 9 merged, 31 ready, 5 review, 2 running.
- **n2** `vecstore-client 1.x` → `vecstore-client 2.0`, library, retires 2027-02-01 (`Client.connect()` removed, use `Client.from_url()`): **23 hits across 6 courses**, mostly ready.
- **n3** `lumen-embed-v1` → `lumen-embed-v2`, model, retires 2027-05-15: **11 hits across 4 courses**.
- **n4** `nbwidgets 7` drops Python 3.9, library, retires 2027-06-30: **scanned: false**, no hits.
- 14 courses total, believable AI/data course titles, fake owners as first name + initial, learnersPerMonth 300 to 9000.
- Code in `before`/`after` is short, realistic Python (1 to 4 lines), e.g. `model_id="lumen-13b-chat-v2"` → `model_id="lumen-3-8b-instruct"`, plus some harder ones that change a parameter name or prompt format. Review-status hits are the hard ones (e.g. "new model needs a different prompt template; output in step 5 no longer matches the expected answer").
- All names are invented. No real model IDs, no real people, no company logos.

## Look (v2: a shipped SaaS product, not a mockup)

The first version looked like a generic template: serif headings, bordered stat tiles, a lone blue button, lots of empty white. v2 must look like a product a team pays for (think the polish of Linear, Vercel or Sentry, without copying any of them). Direction: **control room**. Quiet black-and-white instrument panel; red appears only where something is on fire.

**App shell (index.html):** a fixed left sidebar (240px, collapses to a top bar under 760px) with an inline-SVG radar mark + "Retirement Radar" wordmark, a notice switcher showing the current notice, nav items with live counts (Notices 4, Impact 47, Fixes 36 open), and at the bottom a small muted line "Mockup · all data is made up" and a user chip with initials. A thin top bar in the content area: breadcrumb (Notices / lumen-13b-chat-v2 / Fixes), a fake search field (⌘K hint), and a "Last scan 6 min ago · 1,214 files" status with a small live dot.

**Type:** Inter Tight 600/700 for headings and big numbers, Inter 400/500 for UI, JetBrains Mono for code, IDs, file paths and PR numbers (Google Fonts, with system fallbacks). Big readout numbers use tabular figures (`font-variant-numeric: tabular-nums`). Page titles 32 to 44px, line-height 1.05, letter-spacing -0.02em. UI text 14 to 15px, nothing below 13px. Labels in sentence case.

```css
:root{color-scheme:light dark;
  --bg:light-dark(#ffffff,#16191c);      --ink:light-dark(#0b0d0e,#f2f4f5);
  --muted:light-dark(#5d666e,#9aa3ab);   --line:light-dark(#e4e8eb,#2a2f34);
  --panel:light-dark(#f3f5f6,#1d2125);   --steel:light-dark(#d5dbe0,#3a4148);
  --side:light-dark(#eef1f3,#111417);    /* sidebar */
  --red:light-dark(#e8251a,#ff4a3d);     /* alarm: needs a human, deadline under 60 days */
  --code-del:light-dark(#fdecea,#3b1512); --code-add:light-dark(#eef1f3,#23282d);
  --radius:10px;
}
:root[data-theme=light]{color-scheme:light} :root[data-theme=dark]{color-scheme:dark}
```

Status system, everywhere, no other colours: **review** = solid `--red`; **ready** = solid `--ink` (black chip, white text); **merged** = `--steel` fill, muted text; **running** = `--ink` outline with a slow pulse (off under prefers-reduced-motion). Primary buttons are solid `--ink` with `--bg` text; secondary buttons are outlined `--line`. Red buttons never; red is a signal, not an action.

Surfaces: white page; panels are `--panel` fills with no borders, or plain hairline dividers (`--line`). No card borders + shadows combos, no drop shadows except one subtle shadow on popovers/toasts. Radius 10px on panels, 8px on buttons/inputs, 6px on chips.

**Banned (this is what made v1 look like slop):** bordered stat tiles in a row of four; serif fonts; eyebrow labels above titles ("Blast radius"); emoji; gradients; accent bars on cards; all-caps letter-spaced labels; a headline with a coloured word; centred hero text; the word "Claude" anywhere in the UI (no "Written by Claude", no Claude chip, no "Claude drafted"; fixes are "Drafted by Radar" with the radar mark as the avatar); lorem-ish filler sentences.

**Craft details that make it read as real:** realistic timestamps ("drafted 2h ago"), PR numbers and branch names in mono, avatar chips with initials for course owners, keyboard hints (J/K to move in the fixes queue, M to merge, shown as small kbd chips), hover and focus states on every row, a toast system for actions with Undo, empty and loading states where relevant, numbers right-aligned in tables.

Rules every view follows:
- Render into the element it is given. Inject its own `<style>` once (id `style-<view>`), classes prefixed (`nt-`, `im-`, `fx-`). Use only the CSS variables above; shared element styles (buttons, inputs, kbd, chips `.chip.review/.ready/.merged/.running`, `.toast`) come from styles.css.
- Must work at 400px wide and at 1440px with no sideways page scroll. Code blocks and wide tables sit in their own `overflow-x:auto` wrapper. `min-width:0` on grid and flex children.
- Buttons 40 to 44px tall, visible focus ring (2px `--ink` outline, 2px offset). Fake actions give visible feedback in the page (state change + toast with Undo), never alert().
- The working thing is the picture: open mid-use, with real-looking data, not an empty state.
- Don't use innerHTML with user-typed text; use textContent for that.

## View registration (exact)

```js
{ // views/impact.js
  window.RR_VIEWS = window.RR_VIEWS || {};
  RR_VIEWS.impact = function (el) { /* build into el */ };
}
```

The router calls `RR_VIEWS[name](el)` with a fresh, empty `<main id="view">` on load and on every `hashchange`. Valid views: `notices` (default when the hash is empty or unknown), `impact`, `fixes`.

## Per-view brief

**notices** (start view). Title "Retirement notices". Lay it out as a dense, scannable list like an issue tracker, not cards. A feed of the 4 notices sorted by retire date: name → replacement, kind, retire date with days left (red when under 60 days), labs/courses affected (computed), a small status breakdown bar (merged/ready/review/running as % widths), and "Not scanned yet" with a Scan button for n4. Clicking a scanned notice sets `RR.state.noticeId` and goes to `#impact`. Top: a "Paste a retirement notice" text box + Scan button that runs a fake scan (progress text counting files scanned, e.g. "Scanning 1,214 lab files… 612") for ~2s, then goes to `#impact` for n1.

**impact** (blast radius for `RR.state.noticeId`). Control-room layout: at desktop, a dominant readout column at ~40% width (huge days-left countdown in red when under 60 days, the retirement date, then labs / courses / learners a month as large tabular numbers with small labels, no boxes) and the course strips stacked beside it at ~60%. Headline above both is the finding: e.g. "Retiring lumen-13b-chat-v2 breaks 47 labs across 12 courses". Key figures: labs, courses, learners a month in affected courses, days left. The picture: one row per affected course (title, owner, learners/month), with one small square per lab hit coloured by status, sorted by most learners; clicking a square sets `RR.state.hitId` and goes to `#fixes`. Below: a table of hits (course, lab, file:line, the `before` code, status). A notice selector to switch notices.

**fixes** (fix queue for `RR.state.noticeId`). Left: the list of hits grouped by status (Needs a human first, Ready to merge, Running, Merged), each with course, lab, PR number. Right: the selected hit (`RR.state.hitId`, else the first review one): PR title "Replace lumen-13b-chat-v2 in Lab 3: Add memory…", a description drafted by Radar (2 to 3 sentences), a red/blue diff of before/after with file:line, a proof block ("Ran the patched lab end to end in 2m 14s, all 9 cells passed" for ready; a failing cell with the mismatch for review), and actions: Merge (ready) or Assign to owner (review). Merge flips the hit to merged in memory and updates counts. A "Merge all 31 ready" button at the top. On narrow screens the list stacks above the detail.
