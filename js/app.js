/* ============ Inkwell — app ============ */
(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $("#app");
const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII"];
const SHELVES = [
  { name: "Shelf I — Time", from: 1, to: 6, deco: "🕯️" },
  { name: "Shelf II — Mood & Voice", from: 7, to: 12, deco: "🪴" },
  { name: "Shelf III — Craft & Style", from: 13, to: 18, deco: "☕" }
];

/* ---------- data helpers ---------- */
const CH = LIB.chapters.sort((a, b) => a.n - b.n);
const LESSONS = [];
CH.forEach(c => c.lessons.forEach(l => { l.ch = c; LESSONS.push(l); }));
const byId = id => LESSONS.find(l => l.id === id);
const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
const strip = h => h.replace(/<[^>]+>/g, "");

/* ---------- state ---------- */
const KEY = "inkwell.v1";
const DEF = { name: "", examDate: "2027-03-20", theme: "night", accent: "burgundy", reading: false, motion: true, uzOpen: false, fs: 18,
  done: {}, scores: {}, saved: { lessons: [], ex: [] }, notebook: "", exams: [], days: {}, last: null, certShown: false };
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = { ...DEF }; }
S.saved = Object.assign({ lessons: [], ex: [] }, S.saved);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const today = () => new Date().toISOString().slice(0, 10);
function touchDay() { S.days[today()] = (S.days[today()] || 0) + 1; save(); }
function streak() {
  let n = 0; const d = new Date();
  for (;;) { const k = d.toISOString().slice(0, 10); if (S.days[k]) { n++; d.setDate(d.getDate() - 1); } else break; }
  return n;
}

/* ---------- appearance ---------- */
function applyLook() {
  const h = document.documentElement;
  h.dataset.theme = S.theme; h.dataset.accent = S.accent;
  h.dataset.reading = S.reading ? "on" : "off";
  h.dataset.motion = S.motion ? "on" : "off";
  h.style.setProperty("--fs", S.fs + "px");
  $('meta[name="theme-color"]').content = S.theme === "day" ? "#ece1c9" : "#16110c";
}
applyLook();

/* ---------- small UI ---------- */
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
}
function modal(html, onMount) {
  const m = $("#modal"); m.innerHTML = `<div class="mbox">${html}</div>`; m.hidden = false;
  m.onclick = e => { if (e.target === m && !m.dataset.lock) closeModal(); };
  onMount && onMount(m);
}
function closeModal() { const m = $("#modal"); m.hidden = true; m.innerHTML = ""; delete m.dataset.lock; }
function confetti(n = 40) {
  if (!S.motion) return;
  const glyphs = ["📕", "📗", "📘", "📙", "✦", "❦", "✧"];
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span"); s.className = "confetti";
    s.textContent = glyphs[i % glyphs.length];
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
    s.style.animationDelay = Math.random() * .8 + "s";
    document.body.appendChild(s); setTimeout(() => s.remove(), 6000);
  }
}

/* ---------- progress maths ---------- */
const doneCount = () => LESSONS.filter(l => S.done[l.id]).length;
const chProgress = c => c.lessons.filter(l => S.done[l.id]).length / c.lessons.length;
function daysLeft() {
  const d = new Date(S.examDate + "T09:00:00"); return Math.max(0, Math.ceil((d - new Date()) / 864e5));
}
function paceText() {
  const rem = LESSONS.length - doneCount(), d = daysLeft();
  if (rem === 0) return "Every chapter read. Now polish with mock exams.";
  if (d <= 0) return `${rem} lessons left — exam day is here. You've got this.`;
  const perWeek = rem / (d / 7);
  if (perWeek <= 1) return `One lesson a week finishes the library in time.`;
  if (perWeek < 7) return `${Math.ceil(perWeek)} lessons a week finishes the library before exam day.`;
  return `${Math.ceil(rem / d)} lessons a day finishes the library before exam day.`;
}
function nextLesson() {
  if (S.last) { const i = LESSONS.findIndex(l => l.id === S.last); const after = LESSONS.slice(i).find(l => !S.done[l.id]); if (after) return after; }
  return LESSONS.find(l => !S.done[l.id]) || LESSONS[0];
}
function weak() { return LESSONS.filter(l => S.scores[l.id] && S.scores[l.id].s / S.scores[l.id].t < .75); }

/* ---------- router ---------- */
const routes = [
  [/^(shelf)?$/, home], [/^ch-(\d+)$/, chapter], [/^l-([\w-]+)$/, lesson], [/^test-(\d+)$/, chapterTest],
  [/^atlas$/, atlas], [/^exam$/, exam], [/^notes$/, notes], [/^me$/, plate]
];
let cleanup = null;
function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  const path = location.hash.replace(/^#\/?/, "");
  const hit = routes.find(([re]) => re.test(path)); if (hit) hit[1](...path.match(hit[0]).slice(1)); else home();
  const r = ["atlas", "exam", "notes", "me"].includes(path) ? path : "shelf";
  $$(".ribbon").forEach(a => a.classList.toggle("on", a.dataset.r === r));
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  app.focus({ preventScroll: true });
  readbar();
}
window.addEventListener("hashchange", route);
function view(html) { app.innerHTML = `<div class="view">${html}</div>`; }

/* ---------- HOME ---------- */
function home() {
  const line = LIB.lines[Math.floor(Date.now() / 864e5) % LIB.lines.length];
  const dc = doneCount(), pct = Math.round(dc / LESSONS.length * 100);
  const nx = nextLesson(); const w = weak().slice(0, 8);
  const nm = S.name ? esc(S.name) : "a bibliophile";
  view(`
  <section class="hero">
    <div>
      <span class="exlibris">Ex Libris · ${nm}</span>
      <h1>Eighteen chapters.<br><em>One for every year.</em></h1>
      <p class="lede">A grammar library for a reader turning eighteen — every tense, then everything from B1 to C1, written in the language of books. Read a chapter, test yourself, take the mock exam. By spring, the CEFR is just another book you've finished.</p>
      <div class="cta-row">
        <a class="btn primary" href="#l-${nx.id}">${dc ? "Continue reading" : "Open the first book"} → <i style="opacity:.8">${esc(nx.t)}</i></a>
        <a class="btn ghost" href="#atlas">Tense Atlas</a>
      </div>
    </div>
    <aside class="libcard" aria-label="Your library card">
      <div class="lc-head"><h3>Library Card</h3><span>№ 18</span></div>
      <div class="lc-grid">
        <div><div class="k">Lessons read</div><div class="v">${dc}<small> / ${LESSONS.length}</small></div></div>
        <div><div class="k">Library read</div><div class="v">${pct}<small>%</small></div></div>
        <div><div class="k">Days to exam</div><div class="v">${daysLeft()}</div></div>
        <div><div class="k">Reading streak</div><div class="v">${streak()}<small> day${streak() === 1 ? "" : "s"}</small></div></div>
      </div>
      <p class="lc-note">${paceText()}</p>
      <span class="stamp">CEFR · Spring</span>
    </aside>
  </section>

  <section class="lotd">
    <div class="qmark">“</div>
    <div>
      <div class="eyebrow" style="margin-bottom:.6rem">Line of the day — read like a grammarian</div>
      <blockquote>${esc(line.q)}</blockquote>
      <cite>— ${esc(line.a)}</cite>
      <p class="gnote">${line.g}</p>
    </div>
  </section>

  <section>
    <div class="sec-head">
      <h2>The <em>shelves</em></h2>
      <div class="legend"><span><i style="background:var(--gold2)"></i>gold thread = pages read</span><span>Hover or tap a spine · pull it out to open</span></div>
    </div>
    ${SHELVES.map(sh => `
      <div class="shelf">
        <div class="shelf-label">${sh.name}</div>
        <div class="books">
          ${CH.filter(c => c.n >= sh.from && c.n <= sh.to).map(c => {
            const p = chProgress(c);
            return `<a class="spine ${p === 1 ? "done" : ""}" href="#ch-${c.n}" data-ch="${c.n}" style="--sc:${c.color};--p:${p}">
              <span class="bands"></span><span class="bands b2"></span><span class="fill"></span>
              <span class="num">${ROMAN[c.n]}</span><span class="stitle">${esc(c.title)}</span><span class="lvl">${c.lv}</span></a>`;
          }).join("")}
          <span class="deco" aria-hidden="true">${sh.deco}</span>
        </div>
        <div class="board"></div>
      </div>`).join("")}
  </section>

  ${w.length ? `<section style="margin-top:1rem">
    <div class="sec-head"><h2>Return <em>to these</em></h2><span class="dim" style="font-size:.85rem">Practice scores under 75% — worth a second read.</span></div>
    <div class="revisit">${w.map(l => `<a class="chip" href="#l-${l.id}">${esc(l.t)} · <b>${S.scores[l.id].s}/${S.scores[l.id].t}</b></a>`).join("")}</div>
  </section>` : ""}
  `);
  bindSpines();
}

function bindSpines() {
  let tip = $(".tooltip"); if (!tip) { tip = document.createElement("div"); tip.className = "tooltip"; document.body.appendChild(tip); }
  $$(".spine").forEach(sp => {
    const c = CH.find(x => x.n == sp.dataset.ch);
    sp.addEventListener("mouseenter", () => {
      const d = c.lessons.filter(l => S.done[l.id]).length;
      tip.innerHTML = `<b>${ROMAN[c.n]}. ${esc(c.title)}</b>${esc(c.sub)}<br><span style="opacity:.7">${c.lessons.length} lessons · ${d} read · ${c.lv}</span>`;
      tip.classList.add("show");
    });
    sp.addEventListener("mousemove", e => { tip.style.left = Math.min(e.clientX + 16, innerWidth - 260) + "px"; tip.style.top = e.clientY + 16 + "px"; });
    sp.addEventListener("mouseleave", () => tip.classList.remove("show"));
    sp.addEventListener("click", e => { e.preventDefault(); tip.classList.remove("show"); openBook(c); });
  });
}
function openBook(c) {
  if (!S.motion) { location.hash = `#ch-${c.n}`; return; }
  const o = $("#opener");
  o.style.setProperty("--sc", c.color);
  $(".ob-num", o).textContent = "CHAPTER " + ROMAN[c.n];
  $(".ob-title", o).textContent = c.title;
  o.classList.remove("go"); void o.offsetWidth; o.classList.add("go");
  setTimeout(() => { location.hash = `#ch-${c.n}`; }, 620);
  setTimeout(() => o.classList.remove("go"), 1150);
}

/* ---------- CHAPTER ---------- */
function chapter(n) {
  const c = CH.find(x => x.n == n); if (!c) return home();
  const p = chProgress(c); const prev = CH.find(x => x.n == c.n - 1), next = CH.find(x => x.n == +c.n + 1);
  view(`
  <div class="crumbs"><a href="#shelf">Shelves</a> / <span>Chapter ${ROMAN[c.n]}</span></div>
  <article class="paper chapter" style="--sc:${c.color}">
    <div class="ch-left">
      <div><div class="roman">${ROMAN[c.n]}</div><h1>${esc(c.title)}</h1><p>${esc(c.sub)}</p></div>
      <div class="meter"><div class="track"><i style="width:${p * 100}%"></i></div><div class="lab">${Math.round(p * 100)}% read · Level ${c.lv}</div></div>
    </div>
    <div class="ch-right">
      <div class="eyebrow" style="color:var(--accent)">Contents</div>
      <ol class="toc">${c.lessons.map(l => {
        const sc = S.scores[l.id];
        return `<li><a href="#l-${l.id}"><span><span class="tt">${esc(l.t)}</span><span class="ts">${esc(l.sum)}</span></span><span class="tm ${S.done[l.id] ? "ok" : ""}">${S.done[l.id] ? "✓ read" : l.lv}${sc ? ` · ${sc.s}/${sc.t}` : ""}</span></a></li>`;
      }).join("")}</ol>
      <div class="ch-actions">
        <a class="btn primary" href="#l-${(c.lessons.find(l => !S.done[l.id]) || c.lessons[0]).id}">Start reading</a>
        <a class="btn ghost" href="#test-${c.n}">Chapter test (${c.lessons.reduce((a, l) => a + l.q.length, 0)} questions)</a>
      </div>
      <div class="pager" style="margin-top:2rem">
        ${prev ? `<a href="#ch-${prev.n}"><small>← Previous book</small><span>${esc(prev.title)}</span></a>` : "<span></span>"}
        ${next ? `<a class="next" href="#ch-${next.n}"><small>Next book →</small><span>${esc(next.title)}</span></a>` : ""}
      </div>
    </div>
  </article>`);
}

/* ---------- LESSON ---------- */
function lesson(id) {
  const l = byId(id); if (!l) return home();
  S.last = id; touchDay(); save();
  const i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1];
  const bm = S.saved.lessons.includes(id);
  view(`
  <div class="lesson">
    <div class="crumbs"><a href="#shelf">Shelves</a> / <a href="#ch-${l.ch.n}">${ROMAN[l.ch.n]}. ${esc(l.ch.title)}</a> / <span>${esc(l.t)}</span></div>
    <article class="paper">
      <div class="top">
        <span class="badge">${l.lv}</span>
        <div class="lesson-tools">
          <button class="iconbtn ${bm ? "on" : ""}" id="bm" title="Bookmark this lesson" aria-label="Bookmark">🔖</button>
          <button class="iconbtn ${S.done[id] ? "on" : ""}" id="mk" title="Mark as read" aria-label="Mark as read">✓</button>
        </div>
      </div>
      <h1>${esc(l.t)}</h1>
      <p class="sum">${esc(l.sum)}</p>
      <div class="prose dropcap">${l.body}</div>

      <div class="block"><div class="block-h"><h3>The formula</h3></div>
        <div class="formula">${l.form.map(f => `<div><span>${esc(f[0])}</span><span>${f[1]}</span></div>`).join("")}</div></div>

      <div class="block"><div class="block-h"><h3>From the margins</h3></div>
        <ul class="ex">${l.ex.map((e, k) => { const on = S.saved.ex.some(x => x.id === id && x.k === k);
          return `<li>${e}<button class="save ${on ? "on" : ""}" data-k="${k}" title="Save to Notes" aria-label="Save example">${on ? "★" : "☆"}</button></li>`; }).join("")}</ul></div>

      <div class="block"><div class="block-h"><h3>Slips of the pen</h3></div>
        <div class="slips">${l.slip.map(s => `<div class="slip"><span class="w">${s[0]}</span><span class="arrow">→</span><span class="r">${s[1]}</span></div>`).join("")}</div></div>

      <details class="uz" ${S.uzOpen ? "open" : ""}><summary>O'zbekcha izoh</summary><p>${esc(l.uz)}</p></details>

      <div class="block"><div class="block-h"><h3>Test yourself</h3></div><div id="quiz"></div></div>

      <div class="pager">
        ${prev ? `<a href="#l-${prev.id}"><small>← Previous</small><span>${esc(prev.t)}</span></a>` : "<span></span>"}
        ${next ? `<a class="next" href="#l-${next.id}"><small>Next →</small><span>${esc(next.t)}</span></a>` : `<a class="next" href="#exam"><small>The end →</small><span>Take the mock exam</span></a>`}
      </div>
    </article>
  </div>`);

  $("#bm").onclick = e => {
    const a = S.saved.lessons; const k = a.indexOf(id);
    k < 0 ? a.push(id) : a.splice(k, 1); save();
    e.currentTarget.classList.toggle("on", k < 0); toast(k < 0 ? "Bookmarked 🔖" : "Bookmark removed");
  };
  $("#mk").onclick = e => { setDone(l, !S.done[id]); e.currentTarget.classList.toggle("on", !!S.done[id]); };
  $$(".save").forEach(b => b.onclick = () => {
    const k = +b.dataset.k, a = S.saved.ex, j = a.findIndex(x => x.id === id && x.k === k);
    if (j < 0) { a.push({ id, k, html: l.ex[k] }); b.textContent = "★"; b.classList.add("on"); toast("Saved to your margin notes ✦"); }
    else { a.splice(j, 1); b.textContent = "☆"; b.classList.remove("on"); }
    save();
  });
  quiz($("#quiz"), l.q.map(q => ({ q, l })), (s, t) => {
    S.scores[id] = { s, t }; save();
    if (s / t >= .75 && !S.done[id]) { setDone(l, true); $("#mk").classList.add("on"); }
  });
}
function setDone(l, v) {
  if (v) S.done[l.id] = true; else delete S.done[l.id];
  save();
  if (v) {
    toast(`“${l.t}” — read ✓`);
    if (l.ch.lessons.every(x => S.done[x.id])) setTimeout(() => { toast(`Chapter ${ROMAN[l.ch.n]} finished — a gold thread for the spine ✦`); confetti(18); }, 900);
    if (doneCount() === LESSONS.length && !S.certShown) setTimeout(certificate, 1600);
  }
}

/* ---------- QUIZ (immediate feedback) ---------- */
function quiz(el, items, onDone) {
  let answered = 0, right = 0;
  el.innerHTML = `<div class="quiz">${items.map(({ q }, i) => `
    <div class="qcard" data-i="${i}">
      <div class="qn">QUESTION ${i + 1} OF ${items.length}</div>
      <div class="qq">${q[0].replace(/___/g, "<b>_____</b>")}</div>
      <div class="opts">${q[1].map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}</div>
      <div class="why">${esc(q[3])}</div>
    </div>`).join("")}<div id="qs"></div></div>`;
  $$(".qcard", el).forEach(card => {
    const { q } = items[card.dataset.i];
    $$(".opt", card).forEach(b => b.onclick = () => {
      const j = +b.dataset.j, ok = j === q[2];
      $$(".opt", card).forEach(x => x.disabled = true);
      b.classList.add(ok ? "right" : "wrong");
      if (!ok) $$(".opt", card)[q[2]].classList.add("right");
      $(".why", card).classList.add("show");
      answered++; if (ok) right++;
      if (answered === items.length) {
        const pct = right / items.length;
        $("#qs", el).innerHTML = `<div class="qscore"><div class="big">${right} / ${items.length}</div>
          <div>${pct === 1 ? "Flawless. Every word in its place." : pct >= .75 ? "Lovely work — this chapter is yours." : pct >= .5 ? "Nearly there. Read the formula again, then retry." : "Worth a slow second reading — no rush."}</div>
          <button class="btn ghost small" style="margin-top:.8rem;color:var(--paper);border-color:rgba(255,255,255,.3)" id="retry">Try again</button></div>`;
        $("#retry", el).onclick = () => quiz(el, shuffle(items.slice()), onDone);
        if (pct === 1) confetti(14);
        onDone && onDone(right, items.length);
      }
    });
  });
}
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function chapterTest(n) {
  const c = CH.find(x => x.n == n); if (!c) return home();
  const items = shuffle(c.lessons.flatMap(l => l.q.map(q => ({ q, l }))));
  view(`<div class="lesson"><div class="crumbs"><a href="#shelf">Shelves</a> / <a href="#ch-${c.n}">${ROMAN[c.n]}. ${esc(c.title)}</a> / <span>Chapter test</span></div>
    <article class="paper"><span class="badge">${c.lv}</span><h1>Chapter ${ROMAN[c.n]} test</h1><p class="sum">Every question from “${esc(c.title)}”, shuffled.</p><div class="block" id="quiz"></div>
    <div class="pager"><a href="#ch-${c.n}"><small>← Back</small><span>${esc(c.title)}</span></a>${CH[c.n] ? `<a class="next" href="#ch-${c.n + 1}"><small>Next book →</small><span>${esc(CH[c.n].title)}</span></a>` : ""}</div></article></div>`);
  touchDay();
  quiz($("#quiz"), items, (s, t) => toast(`Chapter test: ${s}/${t}`));
}

/* ---------- TENSE ATLAS ---------- */
function timelineSVG(marks) {
  const W = 300, H = 70, mid = 38, X = v => 20 + (v + 1) / 2 * (W - 40);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="timeline"><line x1="12" y1="${mid}" x2="${W - 8}" y2="${mid}" stroke="#5b4a36" stroke-width="1.5"/>
    <path d="M${W - 14} ${mid - 5} L${W - 6} ${mid} L${W - 14} ${mid + 5}" fill="none" stroke="#5b4a36" stroke-width="1.5"/>
    <line x1="${X(0)}" y1="12" x2="${X(0)}" y2="${H - 8}" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="${X(0)}" y="9" text-anchor="middle" font-size="9" fill="var(--accent)" font-family="Fraunces" letter-spacing="1.5">NOW</text>
    <text x="16" y="${H - 2}" font-size="8" fill="#5b4a36" font-family="Fraunces">past</text><text x="${W - 34}" y="${H - 2}" font-size="8" fill="#5b4a36" font-family="Fraunces">future</text>`;
  marks.forEach(m => {
    if (m.t === "x") s += `<g stroke="#8e2f2f" stroke-width="2.5" stroke-linecap="round"><line x1="${X(m.at) - 6}" y1="${mid - 6}" x2="${X(m.at) + 6}" y2="${mid + 6}"/><line x1="${X(m.at) + 6}" y1="${mid - 6}" x2="${X(m.at) - 6}" y2="${mid + 6}"/></g>`;
    if (m.t === "bar") { const n = Math.max(2, Math.round((X(m.to) - X(m.from)) / 8)), w = (X(m.to) - X(m.from)) / n;
      s += `<path d="M${X(m.from)} ${mid} ${Array.from({ length: n }, (_, k) => `Q${X(m.from) + (k + .5) * w} ${mid + (k % 2 ? 7 : -7)} ${X(m.from) + (k + 1) * w} ${mid}`).join(" ")}" fill="none" stroke="#c9a35a" stroke-width="3" stroke-linecap="round"/>`; }
    if (m.t === "dots") for (let v = m.from; v <= m.to + .001; v += .2) s += `<circle cx="${X(v)}" cy="${mid}" r="3.5" fill="#c9a35a"/>`;
    if (m.t === "ref") s += `<line x1="${X(m.at)}" y1="${mid - 13}" x2="${X(m.at)}" y2="${mid + 13}" stroke="#2e4a7a" stroke-width="2.5"/><circle cx="${X(m.at)}" cy="${mid - 15}" r="2.5" fill="#2e4a7a"/>`;
    if (m.t === "arc") s += `<path d="M${X(m.from)} ${mid - 4} Q${(X(m.from) + X(m.to)) / 2} ${mid - 26} ${X(m.to)} ${mid - 4}" fill="none" stroke="#2e6b4f" stroke-width="2" stroke-dasharray="4 3"/>`;
  });
  return s + "</svg>";
}
function atlas() {
  const groups = ["Past", "Present", "Future"];
  view(`
  <div class="sec-head"><div><div class="eyebrow">The Tense Atlas</div><h2>Twelve tenses, <em>one map</em></h2></div>
  <div class="legend"><span><i style="background:#8e2f2f"></i>single event</span><span><i style="background:#c9a35a"></i>ongoing / repeated</span><span><i style="background:#2e4a7a"></i>reference point</span><span><i style="background:#2e6b4f"></i>link to now</span></div></div>
  <div class="atlas-cols">${groups.map(g => `<div class="atlas-col"><h3>${g}</h3>${LIB.tenses.filter(t => t.group === g).map(t => `
    <a class="tcard" href="#ch-${t.ch}"><h4>${t.name}</h4><div class="tf">${t.form}</div>${timelineSVG(t.marks)}<div class="tu">${t.use}</div><div class="te">“${t.ex}”</div></a>`).join("")}</div>`).join("")}</div>

  <section class="paper detective">
    <div class="eyebrow" style="color:var(--accent)">Tense Detective</div>
    <h2 style="font-size:2rem;margin-top:.3rem">Which tense is hiding in this sentence?</h2>
    <div id="det"></div>
  </section>`);
  let score = 0, rounds = 0;
  const pool = LIB.tenses.flatMap(t => [{ t, s: t.ex }]).concat(LESSONS.filter(l => /present|past|future/.test(l.id) && !/in-past/.test(l.id)).flatMap(l => l.ex.slice(0, 2).map(s => ({ t: LIB.tenses.find(x => x.name.toLowerCase() === l.t.toLowerCase()), s: strip(s) }))).filter(x => x.t));
  const round = () => {
    const it = pool[Math.floor(Math.random() * pool.length)];
    const opts = shuffle([it.t, ...shuffle(LIB.tenses.filter(x => x !== it.t)).slice(0, 3)]);
    $("#det").innerHTML = `<p class="det-sent">“${esc(it.s)}”</p><div class="det-opts">${opts.map(o => `<button class="opt" data-n="${esc(o.name)}">${o.name}</button>`).join("")}</div>
      <p class="dim" style="margin-top:1rem;color:var(--ink2);font-size:.85rem">Score: <b>${score}</b> / ${rounds}</p>`;
    $$("#det .opt").forEach(b => b.onclick = () => {
      rounds++; const ok = b.dataset.n === it.t.name; if (ok) score++;
      $$("#det .opt").forEach(x => { x.disabled = true; if (x.dataset.n === it.t.name) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      setTimeout(round, ok ? 900 : 1700);
    });
  };
  round();
}

/* ---------- MOCK EXAM ---------- */
function exam() {
  const best = S.exams.length ? Math.max(...S.exams.map(e => e.pct)) : null;
  view(`<div class="exam-wrap"><article class="paper">
    <div class="eyebrow" style="color:var(--accent)">Mock exam · grammar section</div>
    <h1 style="font-size:clamp(2.2rem,6vw,3.6rem);margin:.4rem 0">The Reading Room</h1>
    <p class="sum" style="font-style:italic;color:var(--ink2)">30 questions drawn from all eighteen chapters. 30 minutes. No feedback until the end — just like the real thing.</p>
    <div class="prose"><ul><li>You'll get an estimated <b>CEFR band</b> (B1 / B2 / C1) for grammar.</li><li>Your weakest chapters are shown with links straight back to them.</li><li>Take it once now, and again every few weeks to watch the band rise.</li></ul></div>
    ${S.exams.length ? `<p style="margin-top:1rem">Best so far: <b>${best}%</b></p><div class="history">${S.exams.slice(-8).map(e => `<span>${e.d.slice(5)} · ${e.pct}% · ${e.band}</span>`).join("")}</div>` : ""}
    <div class="cta-row"><button class="btn primary" id="go">Begin the exam</button><button class="btn ghost" id="quick">Quick 10</button></div>
  </article></div>`);
  $("#go").onclick = () => runExam(30, 30); $("#quick").onclick = () => runExam(10, 10);
}
function runExam(N, mins) {
  // balanced: one question per lesson first, shuffled
  const picks = shuffle(LESSONS.map(l => ({ l, q: l.q[Math.floor(Math.random() * l.q.length)] }))).slice(0, N);
  const ans = new Array(N).fill(null); let cur = 0, end = Date.now() + mins * 60e3;
  view(`<div class="exam-wrap"><div class="exam-top"><span>The Reading Room</span><span class="timer" id="tm"></span></div>
    <div class="progress-dots" id="pd">${picks.map(() => "<i></i>").join("")}</div><article class="paper" id="eq"></article></div>`);
  const tick = () => {
    const left = Math.max(0, end - Date.now()), m = Math.floor(left / 6e4), s = Math.floor(left % 6e4 / 1e3);
    const t = $("#tm"); if (!t) return; t.textContent = `${m}:${String(s).padStart(2, "0")}`; t.classList.toggle("low", left < 6e4);
    if (left <= 0) finish();
  };
  const iv = setInterval(tick, 500); tick();
  cleanup = () => clearInterval(iv);
  const draw = () => {
    const { q, l } = picks[cur];
    $$("#pd i").forEach((d, i) => { d.className = i === cur ? "c" : ans[i] !== null ? "a" : ""; });
    $("#eq").innerHTML = `<div class="qn" style="font-family:var(--display);letter-spacing:.2em;font-size:.7rem;color:var(--ink2)">QUESTION ${cur + 1} OF ${N} · ${l.lv}</div>
      <p class="qq" style="font-size:1.3rem;margin:.6rem 0 1.2rem">${q[0].replace(/___/g, "<b>_____</b>")}</p>
      <div class="opts">${q[1].map((o, j) => `<button class="opt" data-j="${j}" style="${ans[cur] === j ? "border-color:var(--accent);background:var(--paper2);box-shadow:inset 3px 0 0 var(--accent)" : ""}">${esc(o)}</button>`).join("")}</div>
      <div class="pager" style="margin-top:1.6rem"><button class="btn ghost small" id="pv" ${cur ? "" : "disabled style='opacity:.3'"}>← Back</button>
      ${cur < N - 1 ? `<button class="btn primary small" id="nx">Next →</button>` : `<button class="btn primary small" id="fin">Hand in</button>`}</div>`;
    $$("#eq .opt").forEach(b => b.onclick = () => { ans[cur] = +b.dataset.j; if (cur < N - 1) { cur++; draw(); } else draw(); });
    $("#pv") && ($("#pv").onclick = () => { if (cur) { cur--; draw(); } });
    $("#nx") && ($("#nx").onclick = () => { cur++; draw(); });
    $("#fin") && ($("#fin").onclick = () => {
      const blank = ans.filter(a => a === null).length;
      blank ? modal(`<h2>Hand in now?</h2><p>${blank} question${blank > 1 ? "s are" : " is"} still blank.</p><div class="cta-row"><button class="btn primary" id="y">Hand in</button><button class="btn ghost" id="n">Keep going</button></div>`,
        m => { $("#y", m).onclick = () => { closeModal(); finish(); }; $("#n", m).onclick = closeModal; }) : finish();
    });
  };
  let finished = false;
  function finish() {
    if (finished) return; finished = true; clearInterval(iv);
    const right = picks.filter((p, i) => ans[i] === p.q[2]).length, pct = Math.round(right / N * 100);
    const band = pct >= 85 ? "C1" : pct >= 65 ? "B2" : pct >= 40 ? "B1" : "A2";
    S.exams.push({ d: today(), pct, band, n: N }); touchDay(); save();
    const byCh = {};
    picks.forEach((p, i) => { const k = p.l.ch.n; byCh[k] = byCh[k] || { r: 0, t: 0, c: p.l.ch }; byCh[k].t++; if (ans[i] === p.q[2]) byCh[k].r++; });
    const wrong = picks.map((p, i) => ({ ...p, a: ans[i] })).filter(p => p.a !== p.q[2]);
    view(`<div class="exam-wrap"><article class="paper">
      <div class="eyebrow" style="color:var(--accent)">Result</div>
      <div style="display:flex;align-items:flex-end;gap:1.4rem;flex-wrap:wrap;margin:.6rem 0 1rem"><div class="band">${band}</div>
      <div><div style="font-family:var(--display);font-size:2rem">${right} / ${N} · ${pct}%</div><div style="color:var(--ink2)">${band === "C1" ? "Remarkable. Grammar at this level is an author's toolkit." : band === "B2" ? "Strong B2 — polish the weak chapters to reach C1." : band === "B1" ? "A solid B1 base. The B2 chapters are your next shelf." : "Every reader starts somewhere. Begin with Shelf I."}</div></div></div>
      <p style="font-size:.78rem;color:var(--ink2)">An estimate from grammar questions only — the real CEFR also tests reading, listening, writing and speaking.</p>
      <div class="block"><div class="block-h"><h3>By chapter</h3></div><div class="breakdown">${Object.values(byCh).sort((a, b) => a.r / a.t - b.r / b.t).map(o =>
        `<div class="bd"><a href="#ch-${o.c.n}" style="text-decoration:none">${ROMAN[o.c.n]}. ${esc(o.c.title)}</a><div class="track"><i style="width:${o.r / o.t * 100}%"></i></div><span>${o.r}/${o.t}</span></div>`).join("")}</div></div>
      ${wrong.length ? `<div class="block"><div class="block-h"><h3>Slips to study</h3></div>${wrong.map(w => `<div class="review-item">${w.q[0].replace(/___/g, "_____")}<br>
        ${w.a !== null ? `<span class="yours">${esc(w.q[1][w.a])}</span> → ` : "<i>blank</i> → "}<span class="corr">${esc(w.q[1][w.q[2]])}</span> <span style="color:var(--ink2)">— ${esc(w.q[3])}</span> <a href="#l-${w.l.id}" style="color:var(--accent)">Read: ${esc(w.l.t)} →</a></div>`).join("")}</div>` : ""}
      <div class="cta-row"><a class="btn primary" href="#exam">Back to the Reading Room</a><a class="btn ghost" href="#shelf">Shelves</a></div>
    </article></div>`);
    if (pct >= 65) confetti(30);
  }
  draw();
}

/* ---------- NOTES ---------- */
function notes() {
  const ls = S.saved.lessons.map(byId).filter(Boolean);
  view(`<div class="sec-head"><div><div class="eyebrow">Notes</div><h2>Margins & <em>bookmarks</em></h2></div></div>
  <div class="notes-grid">
    <article class="paper">
      <div class="block-h"><h3>Bookmarked lessons</h3></div>
      ${ls.length ? `<ul class="note-list">${ls.map(l => `<li><a href="#l-${l.id}"><b style="font-family:var(--display)">${esc(l.t)}</b><div class="src">${ROMAN[l.ch.n]}. ${esc(l.ch.title)}</div></a><button data-rm="${l.id}" title="Remove">✕</button></li>`).join("")}</ul>` : `<p class="empty">Tap 🔖 on any lesson to keep it here.</p>`}
      <div class="block-h" style="margin-top:2rem"><h3>Saved sentences</h3></div>
      ${S.saved.ex.length ? `<ul class="note-list">${S.saved.ex.map((e, i) => { const l = byId(e.id); return `<li><div>${e.html}<div class="src"><a href="#l-${e.id}">${l ? esc(l.t) : ""}</a></div></div><button data-ex="${i}" title="Remove">✕</button></li>`; }).join("")}</ul>` : `<p class="empty">Tap ☆ beside any example to save it.</p>`}
    </article>
    <article class="paper">
      <div class="block-h"><h3>My grammar notebook</h3></div>
      <p style="font-size:.85rem;color:var(--ink2);margin-bottom:.8rem">Write rules in your own words, new words, sentences from the books you're reading. Saved automatically.</p>
      <textarea class="notebook" id="nb" placeholder="e.g. 'despite' + noun, 'although' + sentence…">${esc(S.notebook)}</textarea>
    </article>
  </div>`);
  $("#nb").addEventListener("input", e => { S.notebook = e.target.value; save(); });
  $$("[data-rm]").forEach(b => b.onclick = () => { S.saved.lessons = S.saved.lessons.filter(x => x !== b.dataset.rm); save(); notes(); });
  $$("[data-ex]").forEach(b => b.onclick = () => { S.saved.ex.splice(+b.dataset.ex, 1); save(); notes(); });
}

/* ---------- BOOKPLATE (settings) ---------- */
function plate() {
  const sw = { burgundy: "#8e2f2f", emerald: "#2e6b4f", sapphire: "#2e4a8a", plum: "#6b2e6b", gold: "#9c7426" };
  view(`<div class="plate"><article class="paper">
    <div class="plate-art"><div class="ex">EX · LIBRIS</div><div class="orn">❦</div><div class="nm">${esc(S.name || "—")}</div><div style="font-size:.75rem;color:var(--ink2)">${doneCount()} of ${LESSONS.length} lessons read · ${S.exams.length} mock exam${S.exams.length === 1 ? "" : "s"}</div></div>
    <div class="set"><label>Name on the bookplate<small>Shown on your shelves and certificate</small></label><input class="field" id="nm" value="${esc(S.name)}" maxlength="30"></div>
    <div class="set"><label>CEFR exam date<small>For the countdown and reading pace</small></label><input class="field" type="date" id="ed" value="${S.examDate}"></div>
    <div class="set"><label>Light<small>Candlelight for night reading, daylight for mornings</small></label><div class="seg"><button data-th="night" class="${S.theme === "night" ? "on" : ""}">🕯 Candle</button><button data-th="day" class="${S.theme === "day" ? "on" : ""}">☀ Day</button></div></div>
    <div class="set"><label>Ink colour</label><div class="swatches">${Object.entries(sw).map(([k, v]) => `<button class="sw ${S.accent === k ? "on" : ""}" data-ac="${k}" style="background:${v}" aria-label="${k}"></button>`).join("")}</div></div>
    <div class="set"><label>Text size<small>${S.fs}px</small></label><input type="range" min="15" max="22" value="${S.fs}" id="fs"></div>
    <div class="set"><label>Reading mode<small>Larger lines, no floating dust, quieter navigation</small></label><button class="switch ${S.reading ? "on" : ""}" id="rd" aria-label="Reading mode"></button></div>
    <div class="set"><label>Animations<small>Turn off for calmer pages</small></label><button class="switch ${S.motion ? "on" : ""}" id="mo" aria-label="Animations"></button></div>
    <div class="set"><label>Uzbek notes open<small>Show “O'zbekcha izoh” expanded on every lesson</small></label><button class="switch ${S.uzOpen ? "on" : ""}" id="uz" aria-label="Uzbek notes"></button></div>
    <div class="block"><div class="block-h"><h3>Your progress</h3></div>
      <p style="font-size:.88rem;color:var(--ink2)">Progress is saved in this browser. Copy your code to move it to another phone or laptop.</p>
      <div class="cta-row" style="margin-top:1rem"><button class="btn ghost small" id="share">Share my progress</button><button class="btn ghost small" id="exp">Copy progress code</button><button class="btn ghost small" id="imp">Paste a code</button><button class="btn ghost small" id="rst" style="color:var(--bad)">Start over</button></div>
      ${doneCount() === LESSONS.length ? `<div class="cta-row"><button class="btn primary small" id="cert">View certificate</button></div>` : ""}
    </div>
  </article></div>`);
  $("#nm").oninput = e => { S.name = e.target.value.trim(); save(); $(".plate-art .nm").textContent = S.name || "—"; };
  $("#ed").onchange = e => { S.examDate = e.target.value || DEF.examDate; save(); toast("Exam date saved"); };
  $$("[data-th]").forEach(b => b.onclick = () => { S.theme = b.dataset.th; save(); applyLook(); plate(); });
  $$("[data-ac]").forEach(b => b.onclick = () => { S.accent = b.dataset.ac; save(); applyLook(); plate(); });
  $("#fs").oninput = e => { S.fs = +e.target.value; save(); applyLook(); e.target.closest(".set").querySelector("small").textContent = S.fs + "px"; };
  const sw2 = (id, k) => $("#" + id).onclick = e => { S[k] = !S[k]; save(); applyLook(); e.currentTarget.classList.toggle("on", S[k]); };
  sw2("rd", "reading"); sw2("mo", "motion"); sw2("uz", "uzOpen");
  $("#share").onclick = async () => {
    const txt = `📚 Inkwell — ${S.name || "my"} grammar library\n${doneCount()}/${LESSONS.length} lessons read (${Math.round(doneCount() / LESSONS.length * 100)}%)\n${CH.filter(c => chProgress(c) === 1).length}/18 chapters complete${S.exams.length ? `\nBest mock exam: ${Math.max(...S.exams.map(e => e.pct))}%` : ""}\n${location.origin}`;
    try { if (navigator.share) await navigator.share({ text: txt }); else { await navigator.clipboard.writeText(txt); toast("Copied — paste it anywhere"); } } catch (e) {}
  };
  $("#exp").onclick = async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); try { await navigator.clipboard.writeText(code); toast("Progress code copied"); } catch (e) { modal(`<h2>Your code</h2><textarea class="field" style="max-width:none;height:160px">${code}</textarea>`); } };
  $("#imp").onclick = () => modal(`<h2>Paste your code</h2><textarea class="field" id="code" style="max-width:none;height:140px"></textarea><div class="cta-row"><button class="btn primary" id="ok">Restore</button></div>`, m => {
    $("#ok", m).onclick = () => { try { S = Object.assign({}, DEF, JSON.parse(decodeURIComponent(escape(atob($("#code", m).value.trim()))))); save(); applyLook(); closeModal(); toast("Progress restored ✦"); plate(); } catch (e) { toast("That code didn't work"); } };
  });
  $("#rst").onclick = () => modal(`<h2>Start over?</h2><p>This clears every read lesson, score and note on this device.</p><div class="cta-row"><button class="btn primary" id="y" style="background:var(--bad)">Clear everything</button><button class="btn ghost" id="n">Keep my library</button></div>`, m => {
    $("#y", m).onclick = () => { S = { ...DEF, saved: { lessons: [], ex: [] }, days: {}, done: {}, scores: {}, exams: [] }; save(); applyLook(); closeModal(); location.hash = "#shelf"; welcome(); };
    $("#n", m).onclick = closeModal;
  });
  $("#cert") && ($("#cert").onclick = certificate);
}

/* ---------- certificate ---------- */
function certificate() {
  S.certShown = true; save(); confetti(60);
  modal(`<div class="cert"><div class="eyebrow" style="color:var(--accent)">Inkwell · Certificate of Reading</div>
    <p style="margin-top:1rem">This is to certify that</p><div class="nm">${esc(S.name || "our reader")}</div>
    <p>has read all <b>eighteen chapters</b> and <b>${LESSONS.length} lessons</b> of this grammar library — every tense, from B1 to C1.</p>
    <p class="hand" style="font-size:1.5rem;color:var(--accent)">Eighteen chapters at eighteen. The next book is the exam — and you already know how this one ends.</p>
    <p style="font-size:.8rem;color:var(--ink2);margin-top:1rem">${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · bound by Clive</p></div>
    <div class="cta-row" style="justify-content:center"><button class="btn primary" onclick="window.print()">Print</button><button class="btn ghost" id="cl">Close</button></div>`,
    m => $("#cl", m).onclick = closeModal);
}

/* ---------- welcome (ex libris) ---------- */
function welcome() {
  if (S.name) return;
  $("#modal").dataset.lock = "1";
  modal(`<div style="text-align:center"><div class="eyebrow" style="color:var(--accent)">Ex Libris</div>
    <h2 style="margin:.4rem 0">This library belongs to…</h2>
    <p style="color:var(--ink2)">Eighteen chapters of English grammar — every tense, B1 to C1 — bound for one reader. Write your name on the bookplate.</p>
    <input class="name-in" id="wn" maxlength="30" placeholder="your name" autocomplete="given-name">
    <div class="row" style="text-align:left"><label>When is your CEFR exam? (a guess is fine)</label><input class="field" type="date" id="wd" value="${S.examDate}"></div>
    <div class="cta-row" style="justify-content:center"><button class="btn primary" id="wgo">Open the library ❦</button></div></div>`, m => {
    const go = () => { const v = $("#wn", m).value.trim(); if (!v) { $("#wn", m).focus(); toast("Just your name — for the bookplate"); return; }
      S.name = v; S.examDate = $("#wd", m).value || DEF.examDate; save(); closeModal(); route(); toast(`Welcome to your library, ${v} ❦`); };
    $("#wgo", m).onclick = go; $("#wn", m).onkeydown = e => e.key === "Enter" && go();
    setTimeout(() => $("#wn", m).focus(), 400);
  });
}

/* ---------- reading progress bar ---------- */
function readbar() {
  const h = document.documentElement, p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
  $("#readbar").style.width = (location.hash.startsWith("#l-") ? p * 100 : 0) + "%";
}
addEventListener("scroll", readbar, { passive: true });

/* ---------- lamp follows pointer ---------- */
addEventListener("pointermove", e => {
  if (!S.motion) return;
  document.documentElement.style.setProperty("--lx", 55 + (e.clientX / innerWidth) * 30 + "%");
  document.documentElement.style.setProperty("--ly", 5 + (e.clientY / innerHeight) * 25 + "%");
}, { passive: true });

/* ---------- dust & drifting letters ---------- */
(function dust() {
  const c = $("#dust"), x = c.getContext("2d"); let W, H, P = [], L = [];
  const dpr = Math.min(2, devicePixelRatio || 1);
  const size = () => { W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr; c.style.width = innerWidth + "px"; c.style.height = innerHeight + "px"; };
  size(); addEventListener("resize", size);
  const N = innerWidth < 640 ? 40 : 80;
  for (let i = 0; i < N; i++) P.push({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.6 + .3) * dpr, vx: (Math.random() - .5) * .15, vy: -Math.random() * .25 - .05, a: Math.random() * .6 + .2, t: Math.random() * 6 });
  const words = ["had", "been", "would", "whom", "despite", "never", "unless", "-ing", "the", "a", "wish", "were", "if", "whose", "since", "yet"];
  let last = 0;
  function frame(ts) {
    requestAnimationFrame(frame);
    if (!S.motion || S.reading || document.hidden) { x.clearRect(0, 0, W, H); return; }
    x.clearRect(0, 0, W, H);
    const day = S.theme === "day";
    P.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.t += .02;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      const tw = (Math.sin(p.t) + 1) / 2;
      x.beginPath(); x.arc(p.x + Math.sin(p.t) * 3, p.y, p.r, 0, 7);
      x.fillStyle = day ? `rgba(120,85,40,${p.a * tw * .5})` : `rgba(240,200,130,${p.a * tw})`; x.fill();
    });
    if (ts - last > 2600 && L.length < 6) { last = ts; L.push({ w: words[Math.floor(Math.random() * words.length)], x: Math.random() * W, y: H + 20, s: (14 + Math.random() * 18) * dpr, life: 0, vy: -(0.25 + Math.random() * .3) * dpr, rot: (Math.random() - .5) * .4 }); }
    L = L.filter(l => l.life < 1);
    L.forEach(l => {
      l.y += l.vy; l.life += .0022;
      const a = Math.sin(l.life * Math.PI) * (day ? .18 : .22);
      x.save(); x.translate(l.x, l.y); x.rotate(l.rot + Math.sin(l.life * 6) * .05);
      x.font = `italic ${l.s}px Fraunces, Georgia, serif`; x.fillStyle = day ? `rgba(90,60,30,${a})` : `rgba(232,201,131,${a})`;
      x.fillText(l.w, 0, 0); x.restore();
    });
  }
  requestAnimationFrame(frame);
})();

/* ---------- opening: a sentence corrects itself ---------- */
function opening(done) {
  const o = $("#opening");
  if (sessionStorage.getItem("inkwell.opened") || !S.motion || matchMedia("(prefers-reduced-motion: reduce)").matches) { o.classList.add("done"); return done(); }
  sessionStorage.setItem("inkwell.opened", "1");
  const f = LIB.fixes[Math.floor(Math.random() * LIB.fixes.length)];
  const line = $("#opLine");
  const full = [f[0], f[1], f[3]];
  line.innerHTML = `<span id="a"></span> <span class="wrong" id="w"></span> <span class="fix" id="fx">${esc(f[2])}</span> <span id="c"></span>`;
  const type = (el, txt, ms) => new Promise(r => { let i = 0; const iv = setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) { clearInterval(iv); r(); } }, ms); });
  (async () => {
    await type($("#a"), full[0], 45); await type($("#w"), full[1], 45); await type($("#c"), full[2], 35);
    await new Promise(r => setTimeout(r, 350)); $("#w").classList.add("struck");
    await new Promise(r => setTimeout(r, 400)); $("#fx").classList.add("show");
    await new Promise(r => setTimeout(r, 1100)); o.classList.add("done"); done();
  })();
  o.addEventListener("click", () => { o.classList.add("done"); done(); }, { once: true });
}

/* ---------- boot ---------- */
let booted = false;
route();
opening(() => { if (booted) return; booted = true; welcome(); });
})();
