/* AYA.EXE: the world map, the territories and the little things that move. */
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s) => document.querySelector(s);
  const CS = window.AyaCS;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lang = () => (CS ? CS.lang() : "en");
  const tr = (k) => { const t = window.siteTranslations || {}; return (t[lang()] && t[lang()][k]) || (t.en && t.en[k]) || ""; };
  const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = (i) => String(i + 1).padStart(2, "0");

  const ORDER = ["scilit", "querypilot", "dentia", "mimo", "fraud", "smartroute", "artisan"];
  const LAYOUT = { scilit: "pano", querypilot: "split flip", dentia: "split", mimo: "pano", fraud: "split flip", smartroute: "split", artisan: "split flip" };
  const NAMES = {
    en: { scilit: "The Archive of Knowledge", querypilot: "The Intelligence Core", dentia: "The Care Station", mimo: "The Companion Lab", fraud: "The Detection Observatory", smartroute: "The Navigation Hub", artisan: "The Creative Marketplace" },
    fr: { scilit: "L’Archive du savoir", querypilot: "Le Cœur de l’intelligence", dentia: "La Station de soins", mimo: "Le Labo compagnon", fraud: "L’Observatoire de détection", smartroute: "Le Hub de navigation", artisan: "Le Marché créatif" }
  };
  const UI = {
    en: { terr: "Territory", problem: "The problem:", code: "See the code ↗", how: "How it works", follow: "Follow one request through the system", dashed: "the dashed stop is the check", step: "Step", prev: "◀ Previous", next: "Next ▶", pause: "❚❚ Pause", play: "▶ Play", note: "Illustrative run: the examples on the screen are made up, the numbers are measured.", learn: "What I learned", limit: "Limits, honestly", built: "Built with", obs: "The Observatory", map: "The world map", end: "Final destination", kit: "The explorer's kit", train: "Training grounds", meet: "Meet the explorer", demo: "demo" },
    fr: { terr: "Territoire", problem: "Le problème :", code: "Voir le code ↗", how: "Comment ça marche", follow: "Suivez une requête à travers le système", dashed: "l’étape en pointillés est la vérification", step: "Étape", prev: "◀ Précédent", next: "Suivant ▶", pause: "❚❚ Pause", play: "▶ Lecture", note: "Parcours illustratif : les exemples à l’écran sont inventés, les chiffres sont mesurés.", learn: "Ce que j’ai appris", limit: "Limites, honnêtement", built: "Construit avec", obs: "L’Observatoire", map: "La carte du monde", end: "Destination finale", kit: "L’équipement", train: "Le terrain d’entraînement", meet: "L’exploratrice", demo: "démo" }
  };
  const u = () => UI[lang()];
  const webp = (f) => "assets/world/" + f.replace(/\.(png|jpg)$/, ".webp");

  /* ---------- world map + territories ---------- */
  const shot = (src, alt) => `<figure class="shot" data-zoom="${src}"><img src="${src}" alt="${esc(alt)}" loading="lazy"></figure>`;
  const media = (p, t) => p.video
    ? `<div class="vid"><video src="assets/${p.video}" muted loop playsinline controls preload="none" poster="${p.img[0] ? webp(p.img[0]) : ""}" aria-label="${esc(t.name)} ${u().demo}"></video></div>`
    : (p.img[0] ? shot(webp(p.img[0]), t.name) : "");
  const head = (t, i, p) => `<p class="num">${u().terr} ${pad(i)} — ${NAMES[lang()][p.id]}</p><h2 class="title">${esc(t.name)}</h2><p class="sub">${esc(t.sub)}</p>`;
  const story = (t, p) => `<div class="story"><p class="problem">${u().problem} ${esc(t.boss.replace(/^(Boss|Boss final|Le boss)\s?: ?/i, ""))}</p>${t.mission.map((m) => `<p>${esc(m)}</p>`).join("")}${p.git ? `<p style="margin-top:22px"><a class="btn go" href="${p.git}" target="_blank" rel="noopener">${u().code}</a></p>` : ""}</div>`;
  const rest = (p, t) => { const r = p.video ? p.img : p.img.slice(1); return r.length ? `<div class="strip">${r.map((m, k) => shot(webp(m), `${t.name} ${k + 2}`)).join("")}</div>` : ""; };
  const score = (t) => `<div class="score">${t.scores.map((s) => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("")}</div>`;
  const built = (t) => `<p class="built"><strong>${u().built}</strong>${t.tools.map((x) => `<span><b>${esc(x[0])}</b> ${esc(x[1])}</span>`).join("")}</p>`;
  const lessons = (t) => (t.learn || t.limit) ? `<div class="lessons">${t.learn ? `<div><h4>${u().learn}</h4><ul>${t.learn.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}${t.limit ? `<div class="lim"><h4>${u().limit}</h4><ul>${t.limit.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}</div>` : "";
  function how(t, p) {
    const n = t.steps.length;
    return `<div class="howh"><h3>${u().how}</h3><p>${u().follow}${t.steps.some((s) => s[2]) ? " · " + u().dashed : ""}.</p></div>
    <div class="route" data-id="${p.id}" style="--n:${n};grid-template-columns:repeat(${n},minmax(0,1fr))"><span class="flowline" aria-hidden="true"></span><span class="fill" aria-hidden="true"></span><span class="token" aria-hidden="true"></span>${t.steps.map((s, k) => `<button type="button" class="stop${s[2] ? " chk" : ""}" data-i="${k}"><i></i><b>${esc(s[0])}</b></button>`).join("")}</div>
    <div class="stepcard" aria-live="polite"></div>`;
  }

  let R = [], vio, rio, rro;
  function render() {
    if (!CS) return;
    const T = CS.T[lang()], P = ORDER.map((id) => CS.P.find((p) => p.id === id)).filter(Boolean);
    $("#isles").innerHTML = P.map((p, i) => `<a class="isle" href="#t-${p.id}"><div class="orb" style="background-image:url(assets/world/t-${p.id}.webp)"></div><b>${esc(T[p.id].name)}</b><small>${pad(i)} · ${NAMES[lang()][p.id]}</small></a>`).join("");
    $("#territories").innerHTML = P.map((p, i) => {
      const t = T[p.id], L = LAYOUT[p.id], m = media(p, t);
      const art = `<div class="art" style="background-image:url(assets/world/t-${p.id}.webp)" role="img" aria-label="${NAMES[lang()][p.id]}"></div>`;
      const top = L === "pano"
        ? `${art}<div class="wrap"><div class="head">${head(t, i, p)}</div><div class="cols">${story(t, p)}<div>${m}</div></div>`
        : `<div class="wrap"><div class="top"><div>${head(t, i, p)}<div style="margin-top:28px">${story(t, p)}</div></div>${art}</div>${m ? `<div class="wide">${m}</div>` : ""}`;
      return `<section class="terr ${L}" id="t-${p.id}" data-where="${NAMES[lang()][p.id]}">${top}${rest(p, t)}${score(t)}${how(t, p)}${lessons(t)}${built(t)}</div></section>`;
    }).join("");
    wire();
  }

  function go(X, i, user) {
    X.i = i;
    X.stops.forEach((s, j) => { s.classList.toggle("on", j === i); s.classList.toggle("done", j < i); s.classList.remove("ping"); });
    const st = X.stops[i], s = X.t.steps[i], n = X.t.steps.length;
    void st.offsetWidth; st.classList.add("ping");
    const f = X.r.querySelector(".fill"), first = X.stops[0];
    if (innerWidth > 820) { const x0 = first.offsetLeft + first.offsetWidth / 2, x = st.offsetLeft + st.offsetWidth / 2; X.tok.style.left = x + "px"; f.style.left = x0 + "px"; f.style.width = (x - x0) + "px"; f.style.height = ""; }
    else { X.r.style.setProperty("--ty", (st.offsetTop + 8) + "px"); f.style.height = st.offsetTop + "px"; }
    X.card.innerHTML = `<div class="n">${pad(i)}<small>${u().step} ${i + 1} / ${n}</small></div><div><h4>${esc(s[0])}</h4><p>${esc(s[1])}</p>${s[2] && X.t.check ? `<p class="chk">${X.t.check}</p><p class="note">${u().note}</p>` : ""}<div class="ctl"><button type="button" data-a="prev">${u().prev}</button><button type="button" data-a="toggle">${X.timer ? u().pause : u().play}</button><button type="button" data-a="next">${u().next}</button></div></div><ol class="trace" aria-hidden="true">${X.t.steps.map((x, j) => j <= i ? `<li class="${j < i ? "ok" : "cur"}">${esc(x[0])}</li>` : "").join("")}</ol>`;
    X.card.classList.remove("swap"); void X.card.offsetWidth; X.card.classList.add("swap");
    if (user) stop(X);
  }
  function stop(X) { if (X.timer) { clearInterval(X.timer); X.timer = null; } X.user = true; const b = X.card.querySelector('[data-a="toggle"]'); if (b) b.textContent = u().play; }
  function start(X) { if (X.timer || still) return; X.timer = setInterval(() => go(X, (X.i + 1) % X.t.steps.length), 4200); const b = X.card.querySelector('[data-a="toggle"]'); if (b) b.textContent = u().pause; }

  function wire() {
    R.forEach((X) => X.timer && clearInterval(X.timer));
    if (rio) rio.disconnect();
    const T = CS.T[lang()];
    R = [...document.querySelectorAll(".route")].map((r) => ({ r, t: T[r.dataset.id], i: 0, timer: null, user: false, stops: [...r.querySelectorAll(".stop")], tok: r.querySelector(".token"), card: r.nextElementSibling }));
    R.forEach((X) => {
      go(X, 0);
      X.r.addEventListener("click", (e) => { const b = e.target.closest(".stop"); if (b) go(X, +b.dataset.i, true); });
      X.card.addEventListener("click", (e) => {
        const a = (e.target.closest("[data-a]") || {}).dataset; if (!a) return;
        const n = X.t.steps.length;
        if (a.a === "prev") go(X, (X.i - 1 + n) % n, true);
        if (a.a === "next") go(X, (X.i + 1) % n, true);
        if (a.a === "toggle") { if (X.timer) stop(X); else { X.user = false; start(X); } }
      });
    });
    rio = new IntersectionObserver((es) => es.forEach((e) => { const X = R.find((x) => x.r === e.target); if (!X) return; if (e.isIntersecting && !X.user) start(X); else if (!e.isIntersecting && X.timer) { clearInterval(X.timer); X.timer = null; } }), { threshold: 0.5 });
    R.forEach((X) => rio.observe(X.r));
    if (!rro) { rro = new ResizeObserver(() => R.forEach((X) => go(X, X.i))); rro.observe(document.body); }
    if (vio) vio.disconnect();
    vio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !still) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: 0.5 });
    document.querySelectorAll("video").forEach((v) => vio.observe(v));
    arts = [...document.querySelectorAll(".art")]; terrs = [...document.querySelectorAll(".terr")];
  }

  /* ---------- the research graph ---------- */
  const gnn = $("#gnn");
  if (gnn) {
    const N = [[150, 40], [60, 110], [240, 100], [110, 190], [200, 200], [150, 270], [40, 230], [262, 240]], E = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5], [1, 6], [6, 3], [2, 7], [7, 4]];
    let g = E.map(([a, b]) => `<line class="e" x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}"/>`).join("");
    g += [[0, 1, 3, 5, "a"], [0, 2, 4, 5, "b"], [6, 3, 4, 7, "c"]].map((p) => `<polyline class="p ${p[4]}" fill="none" points="${p.slice(0, 4).map((i) => N[i].join(",")).join(" ")}"/>`).join("");
    g += N.map((n, i) => `<circle class="n${i === 0 || i === 5 ? " h" : ""}" cx="${n[0]}" cy="${n[1]}" r="10" style="animation-delay:${-i * 0.4}s"/>`).join("");
    gnn.innerHTML = g;
    const nodes = [...gnn.querySelectorAll(".n")], lines = [...gnn.querySelectorAll(".e")];
    const nb = (k) => E.map((e, j) => e[0] === k ? [e[1], j] : e[1] === k ? [e[0], j] : null).filter(Boolean);
    let src = 0;
    function wave() {
      nodes.forEach((n) => n.classList.remove("hot")); lines.forEach((l) => l.classList.remove("lit"));
      nodes[src].classList.add("hot");
      setTimeout(() => nb(src).forEach(([k, j]) => { lines[j].classList.add("lit"); setTimeout(() => nodes[k].classList.add("hot"), 350); }), 450);
      const n = nb(src); src = n[Math.floor(Math.random() * n.length)][0];
    }
    if (!still) { wave(); setInterval(() => { if (document.visibilityState === "visible") wave(); }, 2200); }
  }

  /* ---------- typed tagline ---------- */
  const ty = $("#typed"); let typer;
  function type() {
    const line = tr("aex.tagline"); if (!ty || !line) return;
    clearInterval(typer); ty.setAttribute("aria-label", line);
    if (still) { ty.textContent = line; return; }
    let k = 0; typer = setInterval(() => { ty.textContent = line.slice(0, ++k); if (k >= line.length) clearInterval(typer); }, 42);
  }

  /* ---------- screenshots zoom ---------- */
  const zoom = $("#zoom");
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-zoom]");
    if (f) { $("#zimg").src = f.dataset.zoom; zoom.classList.add("open"); }
    else if (e.target.closest("#zoom")) zoom.classList.remove("open");
  });

  /* ---------- CV picker ---------- */
  const cv = $("#cv-choice");
  const openCv = () => { cv.classList.add("open"); cv.setAttribute("aria-hidden", "false"); $("#cv-choice-close").focus(); };
  const closeCv = () => { cv.classList.remove("open"); cv.setAttribute("aria-hidden", "true"); };
  document.querySelectorAll("[data-cv]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openCv(); }));
  $("#cv-choice-close").addEventListener("click", closeCv);
  cv.addEventListener("click", (e) => { if (e.target === cv) closeCv(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") { zoom.classList.remove("open"); closeCv(); } });

  /* ---------- scroll: progress, parallax, where am I ---------- */
  const wl = $("#wl"), prog = $("#prog"), where = $("#where"), trail = $("#trail"), lit = $("#lit");
  let arts = [], terrs = [], ticking = false;
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = Math.min(100, (y / max) * 100) + "%";
    if (!still) {
      if (y < innerHeight * 1.4) wl.style.transform = `translateY(${y * 0.12}px)`;
      arts.forEach((a) => { const r = a.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { const k = (innerHeight - r.top) / (innerHeight + r.height); a.style.backgroundPositionY = `${30 + k * 30}%`; } });
    }
    const ar = $(".arch"); if (ar && !still) { const r = ar.getBoundingClientRect(); ar.style.setProperty("--ay", ((r.top + r.height / 2 - innerHeight / 2) * -0.06).toFixed(1) + "px"); }
    if (trail) { const r = trail.getBoundingClientRect(); const k = Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height)); lit.style.height = k * (r.height - 20) + "px"; }
    const past = (s, f = 0.4) => { const el = $(s); return el && el.getBoundingClientRect().top < innerHeight * f; };
    let cur = u().obs, tab = "#home";
    if (past("#about")) cur = u().meet;
    if (past("#experience")) { cur = tr("aex.ch1"); tab = "#experience"; }
    if (past("#map")) { cur = u().map; tab = "#map"; }
    terrs.forEach((t) => { if (t.getBoundingClientRect().top < innerHeight * 0.4) { cur = t.dataset.where; tab = "#map"; } });
    if (past("#skills")) { cur = u().kit; tab = "#skills"; }
    if (past("#education")) { cur = u().train; tab = "#education"; }
    if (past("#contact", 0.5)) { cur = u().end; tab = "#contact"; }
    where.textContent = cur;
    document.querySelectorAll(".links a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === tab));
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  function skillLinks() {
    if (!CS) return;
    const T = CS.T[lang()];
    document.querySelectorAll("#skills .chips span").forEach((el) => {
      const name = (el.dataset.k = el.dataset.k || el.textContent.trim());
      el.textContent = name; el.classList.remove("used"); el.removeAttribute("tabindex");
      if (name.length < 3) return;
      const rx = new RegExp("(^|[^A-Za-z])" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s*") + "([^A-Za-z]|$)", "i");
      const hits = ORDER.filter((id) => { const t = T[id]; return t && rx.test([t.sub, ...(t.mission || []), ...(t.tools || []).map((x) => x.join(" ")), ...(t.steps || []).map((x) => x[1])].join(" ")); });
      if (!hits.length) return;
      el.classList.add("used"); el.tabIndex = 0; el.dataset.go = hits[0];
      el.insertAdjacentHTML("beforeend", `<span class="tip">${tr("aex.usedIn")}: ${hits.map((id) => esc(T[id].name)).join(" · ")}</span>`);
    });
  }
  document.addEventListener("click", (e) => { const k = e.target.closest("#skills .used"); if (k) document.getElementById("t-" + k.dataset.go).scrollIntoView({ behavior: "smooth" }); });
  render(); type(); skillLinks(); onScroll();
  document.addEventListener("site:language", () => { render(); type(); skillLinks(); onScroll(); });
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
    { el: q("#about"), line: "mascot.s.about", move: "hop" },
    { el: q("#x-uel"), line: "mascot.s.uel", move: "sparkle" },
    { el: q("#x-amsys"), line: "mascot.s.amsys", move: "hop" },
    { el: q("#x-esprim"), move: "hop" },
    { el: q("#map"), move: "dance" },
    { el: q("#t-scilit"), line: "mascot.s.scilit", move: "sparkle", side: "right" },
    { el: q("#t-querypilot"), line: "mascot.s.querypilot", move: "hop" },
    { el: q("#t-mimo"), line: "mascot.s.mimo", move: "dance", link: "assets/mimo-demo.mp4" },
    { el: q("#skills"), line: "mascot.s.skills", move: "dance", side: "left" },
    { el: q("#education"), line: "mascot.s.education", move: "hop" },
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
