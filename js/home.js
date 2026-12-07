/* Front page: project cards and journey stops open windows with the full story. */
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s) => document.querySelector(s);
  const CS = window.AyaCS, PL = window.AyaPlates;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lang = () => (document.documentElement.lang || "fr").slice(0, 2) === "en" ? "en" : "fr";
  const tr = (k) => { const t = window.siteTranslations || {}; return (t[lang()] && t[lang()][k]) || (t.en && t.en[k]) || ""; };
  const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* order, tags and the one number shown on each card (all from the project's own data) */
  const ORDER = ["scilit", "querypilot", "mimo", "dentia", "fraud", "smartroute", "artisan"];
  const TAGS = { scilit: ["RAG", "LLMs", "PyTorch"], querypilot: ["LangGraph", "SQL", "MCP"], mimo: ["Electron", "Ollama", "Whisper"], dentia: ["RAG", "FastAPI", "n8n"], fraud: ["PyTorch", "SHAP", "SMOTE"], smartroute: ["OR-Tools", "FastAPI", "React"], artisan: ["JavaFX", "Symfony", "PHP"] };
  const STAT = { scilit: 0, querypilot: 0, mimo: 0, dentia: 1, fraud: 1, smartroute: 0, artisan: 0 };

  let vio;
  function cards() {
    if (!CS) return;
    const T = CS.T[lang()];
    $("#grid").innerHTML = ORDER.map((id) => {
      const p = CS.P.find((x) => x.id === id), t = T[id]; if (!p || !t) return "";
      const s = t.scores[STAT[id]] || t.scores[0];
      const thumb = p.video
        ? `<video src="assets/${p.video}" muted loop playsinline preload="metadata" poster="assets/${p.img[0] || ""}" aria-hidden="true"></video>`
        : p.img[0] ? `<img src="assets/${p.img[0]}" alt="" loading="lazy">` : (PL ? PL.draw(id, t, lang()) : "");
      return `<button type="button" class="card" data-cs="${id}" aria-label="${esc(t.name)}: ${esc(tr("h.open"))}">
        <span class="thumb">${thumb}<span class="hov">${esc(tr("h.open"))} →</span></span>
        <span class="cbody"><h3>${esc(t.name)}<span>↗</span></h3><span class="sub">${esc(t.sub)}</span>
        <span class="tags">${TAGS[id].map((x) => `<span>${esc(x)}</span>`).join("")}</span>
        <span class="stat"><b>${esc(s[0])}</b>${esc(s[1])}</span></span></button>`;
    }).join("");
    // demo videos play by themselves (muted) when they are on screen
    if (vio) vio.disconnect();
    vio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !still) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: 0.4 });
    document.querySelectorAll("#grid video").forEach((v) => vio.observe(v));
  }
  document.addEventListener("click", (e) => { const c = e.target.closest(".card[data-cs]"); if (c && CS) CS.open(c.dataset.cs); });

  /* windows */
  const openWin = (w) => { w.classList.add("open"); document.body.style.overflow = "hidden"; const x = w.querySelector("[data-close]"); if (x) x.focus(); };
  const closeWin = (w) => { w.classList.remove("open"); if (!document.querySelector(".win.open")) document.body.style.overflow = ""; if (w.id === "xwin") w.querySelectorAll("video").forEach((v) => v.pause()); };
  document.querySelectorAll(".win").forEach((w) => w.addEventListener("click", (e) => { if (e.target === w || e.target.closest("[data-close]")) closeWin(w); }));
  addEventListener("keydown", (e) => { if (e.key === "Escape") document.querySelectorAll(".win.open").forEach(closeWin); });

  /* journey: one window per experience, built from the hidden templates */
  let curX = null;
  function showX(id) {
    curX = id;
    const tpl = document.getElementById("tx-" + id), body = $("#xbody");
    body.innerHTML = tpl.innerHTML;
    const tt = window.siteTranslations && window.siteTranslations[lang()];
    if (tt) body.querySelectorAll("[data-i18n]").forEach((el) => { const v = tt[el.dataset.i18n]; if (v !== undefined) el.innerHTML = v; });
    body.querySelectorAll("[data-plate]").forEach((el) => { el.innerHTML = PL ? PL.draw(el.dataset.plate, {}, lang()) : ""; });
    $("#xfile").textContent = id + ".log";
    body.scrollTop = 0;
  }
  document.querySelectorAll("[data-x]").forEach((b) => b.addEventListener("click", () => { showX(b.dataset.x); openWin($("#xwin")); }));

  /* CV and game */
  document.querySelectorAll("[data-cv]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openWin($("#cvwin")); }));
  document.addEventListener("click", (e) => { const z = e.target.closest("[data-zoom]"); if (!z) return; $("#xbody").innerHTML = `<img src="${z.dataset.zoom}" alt="" style="width:100%;border-radius:12px">`; $("#xfile").textContent = ""; openWin($("#xwin")); });

  /* nav gets a background once you scroll */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("solid", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  cards();
  document.addEventListener("site:language", () => { cards(); if (curX && $("#xwin").classList.contains("open")) showX(curX); });
});

/* Mini pixel Aya: a scripted guide. Each part of the page has a planned
   reaction (a line, a small move, or nothing), shown once, in reading order.
   Clicking her repeats the line for what is on screen. */
window.addEventListener("load", () => {
  const box = document.querySelector("#mascot");
  const body = document.querySelector("#mascot-body");
  const bubble = document.querySelector("#mascot-bubble");
  const closer = document.querySelector("#mascot-close");
  if (!box || !body || !bubble || !closer) return;

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const q = (s) => document.querySelector(s);
  const plan = [
    { el: q("#home"), line: "mascot.s.hello", move: "wave", side: "left" },
    { el: q("#work"), line: "mascot.s.scilit", move: "dance", side: "right" },
    { el: q("#journey"), line: "mascot.s.uel", move: "sparkle" },
    { el: q("#about"), line: "mascot.s.about", move: "hop", side: "left" },
    { el: q("#skills"), line: "mascot.s.skills", move: "dance", side: "left" },
    { el: q("#contact"), line: "mascot.s.contact", move: "sparkle", link: "cv" }
  ].filter((step) => step.el);

  let bubbleTimer = null, bubbleLink = null, lastTalk = 0, current = plan[0], running = false;
  const queue = [];
  function t(key) {
    const table = window.siteTranslations || {};
    const lang = document.documentElement.lang === "fr" ? "fr" : "en";
    return (table[lang] && table[lang][key]) || "";
  }
  const onScreen = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 80 && r.top < window.innerHeight - 80; };
  function say(text, link) {
    if (!text) return;
    bubble.textContent = text; bubbleLink = link || null;
    bubble.classList.toggle("is-link", Boolean(link)); bubble.classList.add("show");
    lastTalk = Date.now(); clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => { bubble.classList.remove("show"); bubbleLink = null; }, link ? 5500 : 4000);
  }
  bubble.addEventListener("click", () => {
    if (bubbleLink === "cv") { const b = document.querySelector("[data-cv]"); if (b) b.click(); }
    else if (bubbleLink) window.open(bubbleLink, "_blank", "noopener");
  });
  function burst(symbol, count) {
    for (let i = 0; i < count; i += 1) {
      const bit = document.createElement("span");
      bit.className = "mascot-bit"; bit.textContent = symbol;
      bit.style.left = `${30 + Math.random() * 40}%`; bit.style.animationDelay = `${i * 0.18}s`;
      box.appendChild(bit); setTimeout(() => bit.remove(), 2200 + i * 180);
    }
  }
  function play(move) {
    if (!move || calm) return;
    const map = { wave: ["wave", 1400], hop: ["hop", 700], dance: ["dance", 1800], sparkle: ["kiss", 1200] };
    const [cls, ms] = map[move];
    body.classList.add(cls); setTimeout(() => body.classList.remove(cls), ms);
    if (move === "dance") burst("♪", 4);
    if (move === "sparkle") burst("✦", 4);
  }
  function goTo(side) {
    if (!side || calm) return;
    const x = side === "right" ? Math.max(14, window.innerWidth - 190) : 14;
    const now = box.getBoundingClientRect().left;
    if (Math.abs(now - x) < 20) return;
    box.classList.toggle("facing-left", x < now); box.classList.add("walking"); box.style.left = `${x}px`;
    setTimeout(() => { box.classList.remove("walking"); box.classList.toggle("on-right", side === "right"); }, 2300);
  }
  function perform(step) { current = step; goTo(step.side); play(step.move); if (step.line) say(t(step.line), step.link); }
  function next() {
    if (!queue.length) { running = false; return; }
    running = true;
    const step = queue.shift();
    if (!onScreen(step.el)) { next(); return; }
    const gap = step.line ? Math.max(0, 3200 - (Date.now() - lastTalk)) : 0;
    setTimeout(() => { if (onScreen(step.el)) perform(step); setTimeout(next, step.line ? 2600 : 900); }, gap);
  }
  const done = new Set();
  const watcher = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).map((e) => plan.find((s) => s.el === e.target))
      .filter((s) => s && !done.has(s)).sort((a, b) => plan.indexOf(a) - plan.indexOf(b))
      .forEach((s) => { done.add(s); queue.push(s); });
    if (!running) next();
  }, { threshold: 0.2 });
  plan.forEach((s) => watcher.observe(s.el));
  body.addEventListener("click", () => {
    const visible = plan.filter((s) => s.line && onScreen(s.el));
    const step = visible[0] || current;
    if (step && step.line) { play(step.move || "hop"); say(t(step.line), step.link); }
    else { play("hop"); say(t("mascot.s.pitch"), "cv"); }
  });
  closer.addEventListener("click", () => box.remove());
  window.addEventListener("resize", () => { if (box.classList.contains("on-right")) box.style.left = `${Math.max(14, window.innerWidth - 190)}px`; });
});
