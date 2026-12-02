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
  done: {}, undone: {}, scores: {}, saved: { lessons: [], ex: [] }, notebook: "", exams: [], days: {}, last: null, certShown: false, at: {} };
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = { ...DEF }; }
S.saved = Object.assign({ lessons: [], ex: [] }, S.saved); S.undone = S.undone || {}; S.at = S.at || {};
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const save = () => { saveLocal(); Sync.mark(); };
const stamp = k => { S.at[k] = Date.now(); };
const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const today = () => dkey(new Date());
function touchDay() { S.days[today()] = (S.days[today()] || 0) + 1; save(); }
function streak() {
  let n = 0; const d = new Date();
  if (!S.days[dkey(d)]) d.setDate(d.getDate() - 1);          /* not read yet today: the streak from yesterday still counts */
  for (;;) { const k = dkey(d); if (S.days[k]) { n++; d.setDate(d.getDate() - 1); } else break; }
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
function route(soft) {
  soft = soft === true;
  if (cleanup) { cleanup(); cleanup = null; }
  const path = location.hash.replace(/^#\/?/, "");
  const hit = routes.find(([re]) => re.test(path)); if (hit) hit[1](...path.match(hit[0]).slice(1)); else home();
  const r = ["atlas", "exam", "notes", "me"].includes(path) ? path : "shelf";
  $$(".ribbon").forEach(a => a.classList.toggle("on", a.dataset.r === r));
  if (typeof paintSync === "function") try { paintSync(); } catch (e) {}
  if (!soft) { window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" }); app.focus({ preventScroll: true }); }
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
      <p class="syncline" data-sync>${syncLabel()}</p>
      <span class="stamp">CEFR · Spring</span>
    </aside>
  </section>

  ${!CIDok() ? `<section class="connect">
    <div><b>Let Clive follow your reading.</b> Sign in once with your c-ID (through Telegram, @clivedubot). Your progress saves to your c-ID, and you can ask Clive questions from any lesson.</div>
    <button class="btn primary small" data-cidin>Sign in with c-ID</button>
  </section>` : ""}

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
  $$("[data-cidin]").forEach(b => b.onclick = cidSignIn);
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

      <div class="block"><div class="block-h"><h3>Ask Clive</h3></div><div id="ask"></div></div>

      <div class="pager">
        ${prev ? `<a href="#l-${prev.id}"><small>← Previous</small><span>${esc(prev.t)}</span></a>` : "<span></span>"}
        ${next ? `<a class="next" href="#l-${next.id}"><small>Next →</small><span>${esc(next.t)}</span></a>` : `<a class="next" href="#exam"><small>The end →</small><span>Take the mock exam</span></a>`}
      </div>
    </article>
  </div>`);

  $("#bm").onclick = e => {
    const a = S.saved.lessons; const k = a.indexOf(id);
    k < 0 ? a.push(id) : a.splice(k, 1); stamp("saved"); save();
    e.currentTarget.classList.toggle("on", k < 0); toast(k < 0 ? "Bookmarked 🔖" : "Bookmark removed");
  };
  $("#mk").onclick = e => { setDone(l, !S.done[id]); e.currentTarget.classList.toggle("on", !!S.done[id]); };
  $$(".save").forEach(b => b.onclick = () => {
    const k = +b.dataset.k, a = S.saved.ex, j = a.findIndex(x => x.id === id && x.k === k);
    if (j < 0) { a.push({ id, k }); b.textContent = "★"; b.classList.add("on"); toast("Saved to your margin notes ✦"); }
    else { a.splice(j, 1); b.textContent = "☆"; b.classList.remove("on"); }
    stamp("saved"); save();
  });
  askBox($("#ask"), l);
  quiz($("#quiz"), l.q.map(q => ({ q, l })), (s, t) => {
    S.scores[id] = { s, t, at: Date.now() }; save();
    if (s / t >= .75 && !S.done[id]) { setDone(l, true); $("#mk").classList.add("on"); }
  });
}
function setDone(l, v) {
  if (v) { S.done[l.id] = Date.now(); delete S.undone[l.id]; } else { delete S.done[l.id]; S.undone[l.id] = Date.now(); }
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
        $("#retry", el).onclick = () => { quiz(el, shuffle(items.slice()), onDone); };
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
  $("#go").onclick = () => { runExam(30, 30); }; $("#quick").onclick = () => { runExam(10, 10); };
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
    S.exams.push({ d: today(), pct, band, n: N, at: Date.now() }); touchDay(); save();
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
      ${S.saved.ex.length ? `<ul class="note-list">${S.saved.ex.map((e, i) => { const l = byId(e.id); return `<li><div>${l && l.ex[e.k] ? l.ex[e.k] : esc(strip(e.html || ""))}<div class="src"><a href="#l-${e.id}">${l ? esc(l.t) : ""}</a></div></div><button data-ex="${i}" title="Remove">✕</button></li>`; }).join("")}</ul>` : `<p class="empty">Tap ☆ beside any example to save it.</p>`}
    </article>
    <article class="paper" style="grid-column:1/-1">
      <div class="block-h"><h3>Questions for Clive</h3></div>
      <p style="font-size:.88rem;color:var(--ink2);margin-bottom:1rem">Stuck on something? Ask here. Clive gets it in Telegram, and his answer arrives in your @clivedubot chat and on this page.</p>
      <div id="askn"></div>
    </article>
    <article class="paper">
      <div class="block-h"><h3>My grammar notebook</h3></div>
      <p style="font-size:.85rem;color:var(--ink2);margin-bottom:.8rem">Write rules in your own words, new words, sentences from the books you're reading. Saved automatically.</p>
      <textarea class="notebook" id="nb" maxlength="20000" placeholder="e.g. 'despite' + noun, 'although' + sentence…">${esc(S.notebook)}</textarea>
    </article>
  </div>`);
  $("#nb").addEventListener("input", e => { S.notebook = e.target.value; stamp("notebook"); save(); });
  $$("[data-rm]").forEach(b => b.onclick = () => { S.saved.lessons = S.saved.lessons.filter(x => x !== b.dataset.rm); stamp("saved"); save(); notes(); });
  $$("[data-ex]").forEach(b => b.onclick = () => { S.saved.ex.splice(+b.dataset.ex, 1); stamp("saved"); save(); notes(); });
  askBox($("#askn"), null);
}

/* ---------- BOOKPLATE (settings) ---------- */
function plate() {
  const sw = { burgundy: "#8e2f2f", emerald: "#2e6b4f", sapphire: "#2e4a8a", plum: "#6b2e6b", gold: "#9c7426" };
  view(`<div class="plate"><article class="paper">
    <div class="plate-art"><div class="ex">EX · LIBRIS</div><div class="orn">❦</div><div class="nm">${esc(S.name || "—")}</div><div style="font-size:.75rem;color:var(--ink2)">${doneCount()} of ${LESSONS.length} lessons read · ${S.exams.length} mock exam${S.exams.length === 1 ? "" : "s"}</div></div>
    <div id="cidp"></div>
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
  $("#nm").oninput = e => { const v = e.target.value.replace(/\s+/g, " ").trim(); if (!v) return; S.name = v.slice(0, 30); stamp("prefs"); save(); $(".plate-art .nm").textContent = S.name; };
  $("#nm").onblur = e => { e.target.value = S.name; };
  $("#ed").onchange = e => { S.examDate = e.target.value || DEF.examDate; stamp("prefs"); save(); toast("Exam date saved"); };
  cidPanel($("#cidp"));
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
    $("#ok", m).onclick = () => { try { S = Object.assign({}, DEF, JSON.parse(decodeURIComponent(escape(atob($("#code", m).value.trim()))))); S.undone = S.undone || {}; S.at = S.at || {}; save(); applyLook(); closeModal(); toast("Progress restored ✦"); plate(); } catch (e) { toast("That code didn't work"); } };
  });
  $("#rst").onclick = () => modal(`<h2>Start over?</h2><p>This clears every read lesson, score and note on this device.</p><div class="cta-row"><button class="btn primary" id="y" style="background:var(--bad)">Clear everything</button><button class="btn ghost" id="n">Keep my library</button></div>`, m => {
    $("#y", m).onclick = () => { S = { ...DEF, saved: { lessons: [], ex: [] }, days: {}, done: {}, undone: {}, scores: {}, exams: [], at: {} }; saveLocal(); Sync.push(true); applyLook(); closeModal(); location.hash = "#shelf"; welcome(); };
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
async function welcome() {
  if (S.name) return;
  if (CIDok()) await Promise.race([Sync.ready, new Promise(r => setTimeout(r, 5000))]);
  if (S.name) return softRefresh();
  if (CIDok() && CID.user && CID.user.name) { S.name = String(CID.user.name).slice(0, 30); saveLocal(); softRefresh(); return; }   /* no stamp: a name saved in her c-ID wins */
  $("#modal").dataset.lock = "1";
  modal(`<div style="text-align:center"><div class="eyebrow" style="color:var(--accent)">Ex Libris</div>
    <h2 style="margin:.4rem 0">This library belongs to…</h2>
    <p style="color:var(--ink2)">Eighteen chapters of English grammar — every tense, B1 to C1 — bound for one reader. Write your name on the bookplate.</p>
    <input class="name-in" id="wn" maxlength="30" placeholder="your name" autocomplete="given-name">
    <div class="row" style="text-align:left"><label>When is your CEFR exam? (a guess is fine)</label><input class="field" type="date" id="wd" value="${S.examDate}"></div>
    <div class="cta-row" style="justify-content:center"><button class="btn primary" id="wcid">Sign in with c-ID ✦</button><button class="btn ghost" id="wgo">Later — just open it</button></div>
    <p style="font-size:.78rem;color:var(--ink2);margin-top:1rem">c-ID signs you in through Telegram (@clivedubot). Your progress is kept safe and Clive can see how you're doing and answer your questions.</p></div>`, m => {
    const keep = () => { const v = $("#wn", m).value.trim(); if (!v) { $("#wn", m).focus(); toast("Just your name — for the bookplate"); return false; }
      S.name = v; S.examDate = $("#wd", m).value || DEF.examDate; stamp("prefs"); save(); return v; };
    const go = () => { const v = keep(); if (!v) return; closeModal(); route(); toast(`Welcome to your library, ${v} ❦`); };
    $("#wgo", m).onclick = go;
    $("#wn", m).addEventListener("keydown", e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); go(); } });
    $("#wcid", m).onclick = () => { if (keep()) cidSignIn(); };
    if (window.CID && CID.user && CID.user.name) $("#wn", m).value = CID.user.name;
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
  line.innerHTML = `<span id="a"></span> <span class="wrong" id="w"></span> <span class="fix" id="fx">${esc(f[2])}</span>${/^[?.!,]/.test(full[2]) ? "" : " "}<span id="c"></span>`;
  const type = (el, txt, ms) => new Promise(r => { let i = 0; const iv = setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) { clearInterval(iv); r(); } }, ms); });
  (async () => {
    await type($("#a"), full[0], 45); await type($("#w"), full[1], 45); await type($("#c"), full[2], 35);
    await new Promise(r => setTimeout(r, 350)); $("#w").classList.add("struck");
    await new Promise(r => setTimeout(r, 400)); $("#fx").classList.add("show");
    await new Promise(r => setTimeout(r, 1100)); o.classList.add("done"); done();
  })();
  o.addEventListener("click", () => { o.classList.add("done"); done(); }, { once: true });
}

/* ---------- c-ID: progress to Clive, offline first ----------
   Everything is saved on this device first. When there's internet, changes go to her c-ID
   (clivedu.me/api, app "dream") and @clivedubot tells Clive. With no internet nothing is lost:
   changes and questions wait in localStorage and go out by themselves once she's back online. */
const CIDok = () => !!(window.CID && CID.token);
const OUTBOX = "inkwell.outbox", INBOX = "inkwell.inbox", SYNCK = "inkwell.sync";
const lget = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "null") || d; } catch (e) { return d; } };
const lset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
function cidSignIn() {
  if (!window.CID) return toast("c-ID couldn't load. Check your internet and reload the page.");
  if (navigator.onLine === false) return toast("You're offline. Sign in when you have internet — your reading is saved here meanwhile.");
  CID.signIn();
}
function ago(t) { if (!t) return ""; const m = Math.round((Date.now() - t) / 60e3); return m < 1 ? "just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " d ago"; }

/* merge two copies of the library (this device + her c-ID) without losing anything */
function mergeState(a, b) {
  if (!b) return a;
  const o = Object.assign({}, a);
  const lastDone = (x, id) => Math.max(+((x.done || {})[id]) || 0, 0), lastUndo = (x, id) => +((x.undone || {})[id]) || 0;
  const ids = new Set([...Object.keys(a.done || {}), ...Object.keys(b.done || {}), ...Object.keys(a.undone || {}), ...Object.keys(b.undone || {})]);
  o.done = {}; o.undone = {};
  ids.forEach(id => {
    const d = Math.max(lastDone(a, id), lastDone(b, id)), u = Math.max(lastUndo(a, id), lastUndo(b, id));
    if (d && d >= u) o.done[id] = d; else if (u) o.undone[id] = u;
  });
  o.scores = Object.assign({}, b.scores || {});
  Object.entries(a.scores || {}).forEach(([k, v]) => { const w = o.scores[k]; if (!w || (v.at || 0) >= (w.at || 0)) o.scores[k] = v; });
  const ek = e => [e.d, e.pct, e.n, e.at || 0].join("|"), seen = new Set(), ex = [];
  [...(b.exams || []), ...(a.exams || [])].forEach(e => { if (!seen.has(ek(e))) { seen.add(ek(e)); ex.push(e); } });
  o.exams = ex.sort((x, y) => (x.at || 0) - (y.at || 0) || x.d.localeCompare(y.d)).slice(-200);
  o.days = Object.assign({}, b.days || {}); Object.entries(a.days || {}).forEach(([k, v]) => { o.days[k] = Math.max(v, o.days[k] || 0); });
  const at = Object.assign({}, b.at || {}); Object.entries(a.at || {}).forEach(([k, v]) => { at[k] = Math.max(v, at[k] || 0); });
  const pick = (k, fields) => { if (((b.at || {})[k] || 0) > ((a.at || {})[k] || 0)) fields.forEach(f => { if (b[f] !== undefined) o[f] = b[f]; }); };
  pick("prefs", ["name", "examDate"]); pick("saved", ["saved"]); pick("notebook", ["notebook"]);
  o.at = at; if (!a.last && b.last) o.last = b.last;
  return o;
}
const SYNCED = ["name", "examDate", "done", "undone", "scores", "exams", "days", "saved", "notebook", "last", "at"];
const shareable = () => { const x = {}; SYNCED.forEach(k => { x[k] = S[k]; }); return x; };
function report() {
  const last = S.last && byId(S.last);
  return { name: S.name, total: LESSONS.length,
    done: LESSONS.filter(l => S.done[l.id]).map(l => [l.id, l.t]),
    chapters: CH.map(c => [c.n, c.title, c.lessons.filter(l => S.done[l.id]).length, c.lessons.length]),
    exams: S.exams.slice(-200).map(e => ({ d: e.d, pct: e.pct, band: e.band, n: e.n })),
    weak: weak().map(l => l.t), streak: streak(), last: last ? last.t : "", exam: `${daysLeft()} days (${S.examDate})`, at: Date.now() };
}

let readyDone; 
const Sync = {
  m: lget(SYNCK, { t: 0, dirty: false, last: 0, err: "" }), timer: null, busy: false, wait: 0,
  ready: new Promise(r => { readyDone = r; }),
  keep() { lset(SYNCK, this.m); paintSync(); },
  mark() { this.m.dirty = true; this.keep(); clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), 2500); },
  later() { clearTimeout(this.timer); this.wait = Math.min(this.wait ? this.wait * 2 : 8000, 120000); this.timer = setTimeout(() => this.push(), this.wait); },
  async pull() {
    if (!CIDok() || navigator.onLine === false) return;
    try {
      const j = await CID.req("/cid/app?app=dream");
      if (j && j.data && j.data.state) {
        const before = JSON.stringify(shareable());
        S = Object.assign(S, mergeState(S, j.data.state)); saveLocal();
        this.m.t = j.t;
        if (JSON.stringify(shareable()) !== before) { softRefresh(); }
        if (JSON.stringify(shareable()) !== JSON.stringify(j.data.state)) this.m.dirty = true;
      } else { this.m.t = 0; this.m.dirty = true; }
      this.m.err = ""; if (!this.m.dirty) this.m.last = Date.now();
      this.keep();
    } catch (e) { this.m.err = "offline"; this.keep(); }
  },
  async push(force, unload) {
    if (!CIDok()) return;
    if (!force && !this.m.dirty) return;
    if (navigator.onLine === false) { this.m.err = "offline"; this.keep(); return; }
    if (this.busy && !unload) { this.mark(); return; }
    this.busy = true;
    const body = JSON.stringify({ data: { v: 1, state: shareable(), report: report() } });
    try {
      for (let i = 0; i < 3; i++) {
        try {
          const j = await CID.req("/cid/app?app=dream" + (force || !this.m.t ? "" : "&base=" + this.m.t), { method: "POST", body, keepalive: !!unload && body.length < 60000 });
          this.m.t = j.t; this.m.dirty = false; this.m.last = Date.now(); this.m.err = ""; this.wait = 0; break;
        } catch (e) {
          if (e && e.status === 409 && e.data) { S = Object.assign(S, mergeState(S, e.data.state || {})); saveLocal(); this.m.t = e.t; softRefresh(); continue; }
          throw e;
        }
      }
    } catch (e) {
      this.m.err = e && e.status === 401 ? "signin" : e && e.status ? (e.error || "error") : "offline";
      if (e && e.status !== 401) this.later();
    } finally { this.busy = false; this.keep(); }
    Ask.flush();
  }
};

/* questions: an outbox that survives bad connections. Each question has its own id, so a retry never sends it twice. */
const Ask = {
  out: lget(OUTBOX, []), inbox: lget(INBOX, { items: [], replies: [], t: 0 }), busy: false,
  keep() { lset(OUTBOX, this.out); lset(INBOX, this.inbox); },
  add(text, lesson) {
    const id = (Date.now().toString(36) + Math.random().toString(36).slice(2, 10)).slice(0, 20);
    this.out.push({ id, text, lesson: lesson ? lesson.t : "", lid: lesson ? lesson.id : "", t: Date.now(), st: "wait" });
    this.keep(); this.flush();
  },
  async flush() {
    if (this.busy || !CIDok() || navigator.onLine === false) return paintAsks();
    this.busy = true;
    try {
      for (const q of this.out.filter(x => x.st === "wait")) {
        try { await CID.req("/cid/ask", { method: "POST", body: JSON.stringify({ id: q.id, text: q.text, lesson: q.lesson }) }); q.st = "sent"; q.sentAt = Date.now(); this.keep(); }
        catch (e) { if (e && e.status && e.status !== 429 && e.status !== 401 && e.status < 500) { q.st = "fail"; q.err = e.error || "Not sent"; this.keep(); } else break; }
      }
      const j = await CID.req("/cid/ask").catch(() => null);
      if (j) { this.inbox = { items: j.items || [], replies: j.replies || [], t: Date.now() }; this.keep(); }
    } finally { this.busy = false; paintAsks(); }
  },
  thread() {
    const mine = new Map();
    (this.inbox.items || []).forEach(q => mine.set(q.id, { id: q.id, text: q.text, lesson: q.lesson, t: q.t, st: "sent", me: true }));
    this.out.forEach(q => { if (!mine.has(q.id) || q.st !== "sent") mine.set(q.id, Object.assign({ me: true }, q)); });
    const all = [...mine.values(), ...(this.inbox.replies || []).map(r => ({ t: r.t, text: r.text, me: false }))];
    return all.sort((a, b) => a.t - b.t);
  }
};

function syncLabel() {
  if (!CIDok()) return `<span class="dot off"></span>Saved on this device only · <a href="#me">connect c-ID</a>`;
  const m = Sync.m, waiting = Ask.out.filter(q => q.st === "wait").length;
  if (navigator.onLine === false || m.err === "offline") return `<span class="dot wait"></span>No internet · saved here, sends by itself later${waiting ? ` · ${waiting} question${waiting > 1 ? "s" : ""} waiting` : ""}`;
  if (m.err === "signin") return `<span class="dot off"></span>Sign in with c-ID again to keep syncing`;
  if (m.dirty || !m.last) return `<span class="dot wait"></span>Syncing…`;
  return `<span class="dot ok"></span>Synced to your c-ID ${ago(m.last)} · Clive can see it`;
}
function paintSync() { $$("[data-sync]").forEach(el => { el.innerHTML = syncLabel(); }); }
function softRefresh() {
  const f = document.activeElement; if (f && /TEXTAREA|INPUT|SELECT/.test(f.tagName)) { paintSync(); return; }
  const h = location.hash.replace(/^#/, "");
  if (h === "" || h === "shelf" || /^ch-/.test(h) || h === "notes" || h === "me") route(true);
}

/* "Ask Clive" box: inside each lesson (lesson set) and on the Notes page (lesson null) */
function askBox(el, lesson) {
  if (!el) return;
  el.dataset.ask = lesson ? lesson.id : "*";
  el.innerHTML = `<div class="askbox">
    <textarea class="field" rows="3" maxlength="2000" placeholder="${lesson ? `Something unclear in “${esc(lesson.t)}”? Write your question…` : "Write your question for Clive…"}"></textarea>
    <div class="askrow"><span class="dim small" data-sync>${syncLabel()}</span><button class="btn primary small">Send to Clive ✉</button></div>
    <div class="thread"></div></div>`;
  const ta = $("textarea", el);
  $("button", el).onclick = () => {
    const t = ta.value.trim(); if (!t) { ta.focus(); return; }
    Ask.add(t, lesson); ta.value = "";
    toast(!CIDok() ? "Saved. Sign in with c-ID to send it." : navigator.onLine === false ? "Saved — it sends by itself when you're online ✉" : "Sending to Clive ✉");
  };
  paintAsks();
}
function paintAsks() {
  paintSync();
  $$("[data-ask]").forEach(el => {
    const lid = el.dataset.ask, th = $(".thread", el); if (!th) return;
    let items = Ask.thread();
    if (lid !== "*") items = items.filter(x => x.me ? (x.lid === lid || (byId(lid) && x.lesson === byId(lid).t)) : false);
    const label = q => q.me ? (q.st === "sent" ? "✓ sent" : q.st === "fail" ? "✗ " + esc(q.err || "not sent") : CIDok() ? "⏳ waiting for internet" : "⏳ sign in with c-ID to send") : "Clive";
    th.innerHTML = items.length ? items.slice(-30).map(q => `<div class="msg ${q.me ? "me" : "him"}"><div>${esc(q.text).replace(/\n/g, "<br>")}</div><small>${q.lesson && lid === "*" ? esc(q.lesson) + " · " : ""}${new Date(q.t).toLocaleDateString("en-GB", { day: "numeric", month: "short" })} · ${label(q)}</small></div>`).join("")
      + (lid !== "*" ? `<p class="dim small" style="margin-top:.4rem">Clive's answers arrive in Telegram (@clivedubot) and on the <a href="#notes">Notes</a> page.</p>` : "")
      : `<p class="dim small">${lid === "*" ? "No questions yet. Clive's answers will appear here and in your @clivedubot chat." : ""}</p>`;
  });
}

/* the c-ID card on the Bookplate page */
function cidPanel(el) {
  if (!el) return;
  if (!CIDok()) {
    el.innerHTML = `<div class="cidbox"><div><b>c-ID</b><p>Sign in once with Telegram through @clivedubot. Your reading saves to your c-ID (safe if you change phones) and Clive can follow your progress and answer your questions.</p></div>
      <button class="btn primary small" id="cin">Sign in with c-ID</button></div>`;
    $("#cin", el).onclick = cidSignIn; return;
  }
  const u = CID.user || {}, av = CID.avatar ? CID.avatar(u) : "";
  el.innerHTML = `<div class="cidbox on">${av ? `<img src="${esc(av)}" alt="">` : `<span class="cidav">${esc((u.name || "?")[0])}</span>`}
    <div><b>${esc(u.name || "Signed in")}</b><small>c-ID ${esc(CID.number ? CID.number(u) : "")}</small><p data-sync>${syncLabel()}</p></div>
    <div class="cidbtns"><button class="btn ghost small" id="csync">Sync now</button><button class="btn ghost small" id="cout">Sign out</button></div></div>`;
  $("#csync", el).onclick = async () => { await Sync.pull(); await Sync.push(true); Ask.flush(); toast(Sync.m.err ? "No internet — it'll sync later" : "Synced ✦"); };
  $("#cout", el).onclick = () => modal(`<h2>Sign out of c-ID?</h2><p>Your reading stays on this device, but it stops reaching Clive until you sign in again.</p><div class="cta-row"><button class="btn primary" id="y">Sign out</button><button class="btn ghost" id="n">Stay signed in</button></div>`, m => {
    $("#y", m).onclick = () => { CID.signOut(); Sync.m = { t: 0, dirty: false, last: 0, err: "" }; Sync.keep(); closeModal(); route(true); };
    $("#n", m).onclick = closeModal;
  });
}

function startSync() {
  if (!window.CID) { paintSync(); readyDone(); return; }
  CID.init({ app: "dream", name: "English for Dream" }).then(async u => {
    CID.bar({ position: "left:12px;bottom:12px", mobile: "left:auto;right:10px;top:10px;bottom:auto" });
    if (CID.error) toast(CID.error);
    if (CID.fresh && u) {
      toast(`Signed in with c-ID ✦ Clive can now follow your reading`);
      if (!S.name && u.name) { S.name = String(u.name).slice(0, 30); stamp("prefs"); saveLocal(); }
      closeModal();
    }
    if (CIDok()) { await Sync.pull(); readyDone(); await Sync.push(); Ask.flush(); }
    readyDone();
    if (S.name && $("#wn")) { closeModal(); toast(`Welcome back, ${S.name} ❦`); }
    softRefresh();
  });
  addEventListener("online", () => { Sync.wait = 0; Sync.m.err = ""; Sync.pull().then(() => Sync.push()); Ask.flush(); });
  addEventListener("offline", () => { Sync.m.err = "offline"; Sync.keep(); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") Sync.push(false, true);
    else if (CIDok()) { Sync.pull().then(() => Sync.push()); Ask.flush(); }
  });
  addEventListener("pagehide", () => Sync.push(false, true));
  setInterval(() => { if (CIDok() && (Sync.m.dirty || Ask.out.some(q => q.st === "wait"))) { Sync.push(); Ask.flush(); } }, 60000);
}

/* works offline after the first visit */
if ("serviceWorker" in navigator && location.protocol === "https:") addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

/* ---------- boot ---------- */
let booted = false;
route();
startSync();
opening(() => { if (booted) return; booted = true; welcome(); });

})();
