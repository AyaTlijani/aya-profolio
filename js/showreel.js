/* =========================================================
   SHOWREEL
   Projects as full-width chapters: the video or screenshots
   come first, with a short pitch and one key result.
========================================================= */
(function () {
  const CS = window.AyaCS;
  const section = document.getElementById("projects");
  if (!CS || !section) return;

  const ORDER = ["scilit", "querypilot", "dentia", "mimo", "fraud", "smartroute", "artisan"];
  const HERO = { fraud: 1 };
  const TXT = {
    en: {
      intro: "Every project below answers the same question: how do you build AI people can trust? Scroll through the chapters, and open any case study for the full story.",
      chapter: "Chapter", problem: "The problem", open: "▶ CASE STUDY", code: "GITHUB ↗",
      pause: "Pause", play: "Play", shots: "Screenshot"
    },
    fr: {
      intro: "Chaque projet ci-dessous répond à la même question : comment construire une IA digne de confiance ? Faites défiler les chapitres, et ouvrez une étude de cas pour l'histoire complète.",
      chapter: "Chapitre", problem: "Le problème", open: "▶ ÉTUDE DE CAS", code: "GITHUB ↗",
      pause: "Pause", play: "Lecture", shots: "Capture"
    }
  };

  let reel = section.querySelector(".reel");
  if (!reel) {
    reel = document.createElement("div");
    reel.className = "reel";
    const heading = section.querySelector(".section-heading");
    (heading || section.firstElementChild).after(reel);
  }
  section.classList.add("reel-on");

  const io = "IntersectionObserver" in window ? new IntersectionObserver(onSee, { threshold: 0.45 }) : null;
  const timers = new Map();

  function media(p, t, u) {
    if (p.video) {
      return `<div class="reel-media"><span class="reel-bar" aria-hidden="true"><i></i><i></i><i></i></span>
        <video src="assets/${p.video}" muted loop playsinline preload="none" poster="assets/${p.img[0] || ""}" aria-label="${CS.esc(t.name)}"></video>
        <button type="button" class="reel-toggle" data-a="toggle">${u.play}</button></div>`;
    }
    const imgs = p.img.map((m, k) => `<img src="assets/${m}" alt="${CS.esc(t.name)} · ${u.shots} ${k + 1}" loading="lazy" class="${k === 0 ? "on" : ""}">`).join("");
    const dots = p.img.length > 1 ? `<span class="reel-dots">${p.img.map((_, k) => `<button type="button" data-a="dot" data-k="${k}" aria-label="${u.shots} ${k + 1}" class="${k === 0 ? "on" : ""}"></button>`).join("")}</span>` : "";
    return `<div class="reel-media slides"><span class="reel-bar" aria-hidden="true"><i></i><i></i><i></i></span>${imgs}${dots}</div>`;
  }

  function render() {
    const l = CS.lang(), u = TXT[l], T = CS.T[l];
    timers.forEach((id) => clearInterval(id));
    timers.clear();
    const items = ORDER.map((id) => CS.P.find((p) => p.id === id)).filter(Boolean);
    reel.innerHTML = `<p class="reel-intro">${u.intro}</p>` + items.map((p, i) => {
      const t = T[p.id], sc = t.scores[HERO[p.id] || 0];
      return `<article class="chapter${i % 2 ? " flip" : ""}" data-id="${p.id}">
        ${media(p, t, u)}
        <div class="reel-text">
          <p class="reel-num">${u.chapter} ${i + 1} / ${items.length}</p>
          <h3>${CS.esc(t.name)}</h3>
          <p class="reel-sub">${CS.esc(t.sub)}</p>
          <p class="reel-boss"><b>${u.problem}</b> ${CS.esc(t.boss.replace(/^Boss ?: ?/, ""))}</p>
          <p class="reel-pitch">${CS.esc(t.desc ? t.desc[0] : t.mission[1])}</p>
          <div class="reel-score"><b>${CS.esc(sc[0])}</b><span>${CS.esc(sc[1])}</span></div>
          <div class="reel-actions"><button type="button" class="view-photos-button cs-open" data-a="open">${u.open}</button>${p.git ? `<a class="view-photos-button" href="${p.git}" target="_blank" rel="noopener">${u.code}</a>` : ""}</div>
        </div>
      </article>`;
    }).join("");
    reel.querySelectorAll(".chapter").forEach((c) => {
      if (io) io.observe(c);
      else start(c);
    });
  }

  function show(c, k) {
    const imgs = c.querySelectorAll(".slides img"), dots = c.querySelectorAll(".reel-dots button");
    imgs.forEach((im, j) => im.classList.toggle("on", j === k));
    dots.forEach((d, j) => d.classList.toggle("on", j === k));
    c.dataset.k = k;
  }

  const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function start(c) {
    const v = c.querySelector("video");
    if (v) {
      if (!still && v.paused) v.play().then(() => setLabel(c)).catch(() => setLabel(c));
      return;
    }
    const n = c.querySelectorAll(".slides img").length;
    if (n > 1 && !timers.has(c) && !still) {
      timers.set(c, setInterval(() => show(c, ((+c.dataset.k || 0) + 1) % n), 3200));
    }
  }

  function stop(c) {
    const v = c.querySelector("video");
    if (v && !v.paused) { v.pause(); setLabel(c); }
    if (timers.has(c)) { clearInterval(timers.get(c)); timers.delete(c); }
  }

  function setLabel(c) {
    const v = c.querySelector("video"), b = c.querySelector(".reel-toggle");
    if (v && b) b.textContent = v.paused ? TXT[CS.lang()].play : TXT[CS.lang()].pause;
  }

  function onSee(entries) {
    entries.forEach((e) => (e.isIntersecting ? start(e.target) : stop(e.target)));
  }

  reel.addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (!b) return;
    const c = b.closest(".chapter");
    if (b.dataset.a === "open") CS.open(c.dataset.id);
    if (b.dataset.a === "dot") {
      if (timers.has(c)) { clearInterval(timers.get(c)); timers.delete(c); }
      show(c, +b.dataset.k);
    }
    if (b.dataset.a === "toggle") {
      const v = c.querySelector("video");
      if (v.paused) v.play().catch(() => {}); else v.pause();
      setTimeout(() => setLabel(c), 50);
    }
  });

  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  render();
})();
