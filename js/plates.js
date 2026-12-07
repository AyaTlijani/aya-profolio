/* Technical plates: one drawing per project, built only from what each project's own text says.
   Step names come from the case-study data (window.AyaCS.T), so they stay accurate in EN and FR. */
(function () {
  const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let L = "en", uid = 0;
  const t = (en, fr) => (L === "fr" ? fr : en);

  /* ---------- drawing vocabulary ---------- */
  function lines(x, y, arr, cls, anchor, gap) {
    return arr.map((s, i) => `<text class="${cls}" x="${x}" y="${y + i * (gap || 14)}"${anchor ? ` text-anchor="${anchor}"` : ""}>${esc(s)}</text>`).join("");
  }
  function num(x, y, n) { return `<g class="cal"><circle cx="${x}" cy="${y}" r="9"/><text x="${x}" y="${y + 3.5}" text-anchor="middle">${n}</text></g>`; }
  function box(x, y, w, h, label, o = {}) {
    const lab = String(label).split("\n"), cy = y + h / 2 - (lab.length - 1) * 8 + 5;
    let s = `<g class="part" data-n="${o.n || ""}">`;
    if (o.model) s += `<rect class="b2" x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="3"/>`;
    s += `<rect class="${o.fill ? "bf" : "b"}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;
    s += lines(x + w / 2, cy, lab, "l", "middle", 16);
    if (o.tool) s += lines(x + (o.toolEnd ? w : 0), y - 10 - (o.model ? 4 : 0) - (String(o.tool).split("\n").length - 1) * 12, String(o.tool).split("\n"), "tl", o.toolEnd ? "end" : null, 12);
    if (o.notes) s += lines(x, y + h + 18 + (o.model ? 4 : 0), o.notes, "a", null, 13);
    if (o.n) s += num(x, y, o.n);
    return s + "</g>";
  }
  function gate(cx, cy, r, label, o = {}) {
    let s = `<g class="part" data-n="${o.n || ""}"><path class="b" d="M${cx} ${cy - r} L${cx + r} ${cy} L${cx} ${cy + r} L${cx - r} ${cy} Z"/>`;
    s += lines(cx, cy + 4, [label], "l s", "middle");
    if (o.tool) s += lines(cx, cy - r - 10, [o.tool], "tl", "middle");
    if (o.n) s += num(cx - r * 0.55, cy - r * 0.55, o.n);
    return s + "</g>";
  }
  function cyl(x, y, w, h, label, sub, o = {}) {
    const e = 9;
    let s = `<g class="part" data-n="${o.n || ""}"><path class="b hatch" d="M${x} ${y + e} a${w / 2} ${e} 0 0 1 ${w} 0 v${h} a${w / 2} ${e} 0 0 1 ${-w} 0 z"/>`;
    s += `<path class="ln" d="M${x} ${y + e} a${w / 2} ${e} 0 0 0 ${w} 0"/>`;
    s += `<rect class="lblbg" x="${x + 8}" y="${y + e + h / 2 - 12}" width="${w - 16}" height="${sub ? 34 : 20}" rx="2"/>`;
    s += lines(x + w / 2, y + e + h / 2 + 2, [label], "l s", "middle");
    if (sub) s += lines(x + w / 2, y + e + h / 2 + 17, [sub], "a", "middle");
    if (o.tool) s += lines(x, y - 6, [o.tool], "tl");
    if (o.n) s += num(x, y + e, o.n);
    return s + "</g>";
  }
  const P = (d, c) => `<path class="${c || "f"}" d="${d}"/>`;
  function svg(w, h, body, label) {
    const id = "m" + (++uid);
    return `<svg class="plate-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
<defs><marker id="${id}a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L9 5 L0 9" class="ah"/></marker>
<marker id="${id}v" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L9 5 L0 9" class="ahv"/></marker>
<marker id="${id}p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L9 5 L0 9" class="ahp"/></marker>
<pattern id="${id}h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" class="hl"/></pattern></defs>
${body.replace(/MARK_A/g, `url(#${id}a)`).replace(/MARK_V/g, `url(#${id}v)`).replace(/MARK_P/g, `url(#${id}p)`).replace(/class="b hatch"/g, `class="b" style="fill:url(#${id}h)"`)}</svg>`;
  }
  const flow = (d) => `<path class="fv" d="${d}" marker-end="MARK_V"/>`;
  const thin = (d) => `<path class="f" d="${d}" marker-end="MARK_A"/>`;
  const rej = (d) => `<path class="fp" d="${d}" marker-end="MARK_P"/>`;
  const frame = (x, y, w, h, label) => `<rect class="frm" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>${lines(x + 12, y + 18, [label], "tl")}`;

  /* ---------- the plates ---------- */
  const D = {};

  D.querypilot = (T) => {
    const s = T.steps.map((x) => x[0]);
    let b = frame(316, 30, 656, 372, t("LANGGRAPH · AGENT LOOP", "LANGGRAPH · BOUCLE D’AGENT"));
    b += box(20, 170, 104, 60, s[0], { n: 1, notes: [t("natural language", "langage naturel")] });
    b += box(160, 170, 112, 60, s[1], { n: 2, notes: [t("column descriptions", "description des colonnes"), t("real stored values", "valeurs réelles stockées"), t("useful tables only", "tables utiles uniquement")] });
    b += box(330, 170, 120, 60, s[2], { n: 3, model: true, tool: "GEMINI · MISTRAL" });
    b += box(492, 170, 124, 60, s[3], { n: 4, tool: "SQLGLOT", notes: [t("one statement", "une seule requête"), t("SELECT only", "SELECT uniquement")] });
    b += cyl(656, 160, 118, 62, s[4], null, { n: 5, tool: "SQLITE" }) + lines(656, 258, [t("read-only", "lecture seule"), t("time limit", "délai maximal")], "a", null, 13);
    b += gate(866, 200, 48, s[5], { n: 6 });
    b += box(656, 316, 118, 56, s[6], { n: 7, notes: [t("database diagnostics", "diagnostic de la base")] });
    b += box(1008, 170, 96, 60, s[7], { n: 8, tool: "FASTAPI", notes: [t("table · chart", "tableau · graphique"), t("final SQL · trace", "SQL final · trace")] });
    b += flow("M124 200 H156") + flow("M272 200 H322") + flow("M458 200 H488") + flow("M616 200 H652") + flow("M774 200 H814") + flow("M914 200 H1004");
    b += lines(924, 192, [t("ok", "ok")], "a");
    b += thin("M866 248 V344 H778") + lines(876, 274, [t("empty or", "vide ou"), t("error", "erreur")], "a");
    b += thin("M656 344 H390 V238");
    b += `<g class="cal k"><circle cx="520" cy="344" r="13"/><text x="520" y="348" text-anchor="middle">≤3</text></g>` + lines(540, 368, [t("3 tries max", "3 essais max")], "a");
    b += lines(20, 430, ["MCP"], "tl") + lines(52, 430, [t("the same tools are shared with other AIs", "les mêmes outils sont partagés avec d’autres IA")], "a") + lines(420, 430, ["DOCKER"], "tl") + lines(474, 430, [t("deployment", "déploiement")], "a");
    return svg(1120, 446, b, "QueryPilot architecture");
  };

  D.scilit = (T) => {
    const s = T.steps.map((x) => x[0]);
    let b = "";
    b += box(20, 150, 104, 92, s[0], { n: 1, notes: ["EN · FR · AR", t("Tunisian dialect", "dialecte tunisien")] });
    b += box(160, 150, 112, 92, s[1], { n: 2, notes: [t("several queries,", "plusieurs requêtes,"), t("translated if needed", "traduites si besoin")] });
    b += lines(326, 108, [s[2]], "l s") + num(312, 104, 3);
    b += box(312, 130, 116, 44, "BM25", { notes: [] }) + box(312, 196, 116, 44, "BGE-M3", {});
    b += lines(312, 258, [t("keywords + embeddings", "mots-clés + embeddings")], "a");
    b += cyl(300, 300, 140, 58, t("68,510 passages", "68 510 passages"), t("from 1,109 papers", "de 1 109 articles"));
    b += P("M370 300 V266", "f dash");
    b += `<g class="part"><circle class="b" cx="482" cy="186" r="20"/>${lines(482, 192, ["+"], "l", "middle")}${lines(482, 224, [t("fused", "fusion")], "a", "middle")}</g>`;
    b += `<g class="part" data-n="4"><path class="b" d="M530 140 L672 160 L672 212 L530 232 Z"/>${lines(596, 191, [s[3]], "l", "middle")}${lines(530, 124, ["BGE-RERANKER-V2-M3"], "tl")}${lines(530, 256, [t("cross-encoder keeps", "le cross-encoder garde"), t("the most relevant", "les plus pertinents")], "a", null, 13)}${num(530, 140, 4)}</g>`;
    // the local model reads, plans and writes
    b += `<g class="part"><rect class="b2" x="706" y="114" width="196" height="148" rx="3"/><rect class="b" x="710" y="118" width="188" height="140" rx="2"/>${lines(710, 102, ["QWEN2.5-7B · OLLAMA · " + t("LOCAL", "LOCAL")], "tl")}</g>`;
    b += box(726, 134, 156, 28, s[4], { n: 5 }) + box(726, 172, 156, 28, s[5], { n: 6 }) + box(726, 210, 156, 28, s[6], { n: 7 });
    b += lines(710, 286, [t("each sentence is written", "chaque phrase est écrite"), t("with the passage behind it", "avec son passage source")], "a", null, 13);
    b += gate(990, 186, 42, s[7], { n: 8, tool: "MINICHECK-7B" });
    b += box(944, 306, 92, 46, s[8], { n: 9, notes: [t("cited · BibTeX export", "citée · export BibTeX")] });
    b += flow("M124 196 H156") + flow("M272 172 C292 172 292 152 308 152") + flow("M272 220 C292 220 292 218 308 218");
    b += flow("M428 152 C448 152 448 186 458 186") + flow("M428 218 C448 218 448 186 458 186") + flow("M502 186 H526") + flow("M672 186 H702") + flow("M902 186 H944") + flow("M990 228 V302");
    b += rej("M1032 186 H1086 V250") + lines(1104, 268, [t("✕ not supported:", "✕ non étayée :"), t("sentence removed", "phrase supprimée")], "ap", "end", 13);
    b += thin("M804 162 V168") + thin("M804 200 V206");
    return svg(1120, 400, b, "SciLit architecture");
  };

  D.mimo = (T) => {
    const s = T.steps.map((x) => x[0]);
    let b = frame(14, 30, 900, 346, t("THIS COMPUTER · EVERYTHING RUNS LOCALLY", "CET ORDINATEUR · TOUT TOURNE EN LOCAL"));
    b += `<g class="part">${P("M48 176 a12 12 0 0 1 24 0 v20 a12 12 0 0 1 -24 0 z", "b")}${P("M42 196 a18 18 0 0 0 36 0 M60 214 v12 M50 226 h20", "ln")}${lines(60, 252, [t("voice", "voix")], "a", "middle")}</g>`;
    b += box(104, 166, 112, 56, s[0], { n: 1, notes: [t("wake word", "mot d’éveil")] });
    b += box(250, 166, 112, 56, s[1], { n: 2, model: true, tool: "FASTER-WHISPER", notes: [t("speech → text", "voix → texte")] });
    b += box(398, 166, 112, 56, s[2], { n: 3, model: true, tool: "OLLAMA", notes: [t("picks the tool", "choisit l’outil"), t("(tool calling)", "(tool calling)")] });
    b += box(546, 166, 112, 56, s[3], { n: 4, notes: [t("least privilege", "moindre privilège"), t("URL validated", "URL validée")] });
    b += `<g class="part">${P("M560 292 h40 l10 10 v40 h-50 z", "b")}${P("M600 292 v10 h10", "ln")}${lines(585, 362, [t("audit log", "journal d’audit")], "a", "middle")}</g>` + thin("M590 248 V288");
    b += lines(708, 92, [s[4]], "l s") + num(694, 88, 5);
    const tools = [t("web search", "recherche web"), t("music", "musique"), t("timers", "minuteurs"), t("mini-games", "mini-jeux")];
    tools.forEach((x, i) => { const y = 110 + i * 40; b += `<g class="part"><rect class="b" x="694" y="${y}" width="104" height="28" rx="14"/>${lines(746, y + 18, [x], "a", "middle")}</g>` + thin(`M658 194 C676 194 676 ${y + 14} 690 ${y + 14}`); });
    b += box(820, 166, 80, 56, s[5], { n: 6, model: true, tool: "PIPER", toolEnd: true, notes: [t("neural voice", "voix neuronale")] });
    b += flow("M84 194 H100") + flow("M216 194 H246") + flow("M362 194 H394") + flow("M510 194 H542") + thin("M798 194 H816");
    b += lines(28, 330, [t("INTERFACE · ELECTRON · REACT · TYPESCRIPT", "INTERFACE · ELECTRON · REACT · TYPESCRIPT")], "tl") + lines(28, 348, [t("ENGINE · PYTHON · FASTAPI", "MOTEUR · PYTHON · FASTAPI")], "tl");
    b += `<g class="part">${P("M960 176 h36 l8 10 h48 v56 h-92 z", "b")}${lines(1006, 270, [t("the user’s files", "les fichiers"), t("", "de l’utilisateur")].filter(Boolean), "a", "middle")}</g>`;
    b += rej("M914 214 H954") + `<path class="fp" d="M926 204 l14 20 M940 204 l-14 20"/>` + lines(1006, 300, [t("0 access", "0 accès")], "ap", "middle");
    return svg(1120, 392, b, "MIMO architecture");
  };

  D.research = () => {
    let b = lines(20, 34, [t("RCPSP · RESOURCE-CONSTRAINED PROJECT SCHEDULING", "RCPSP · ORDONNANCEMENT DE PROJET À RESSOURCES LIMITÉES")], "tl");
    const N = [[44, 196], [116, 124], [116, 268], [196, 100], [196, 196], [196, 292], [276, 148], [276, 252], [340, 200]];
    const E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 6], [4, 6], [4, 7], [5, 7], [6, 8], [7, 8]];
    b += E.map(([a, c]) => { const [x1, y1] = N[a], [x2, y2] = N[c], dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), k = 15 / d; return `<path class="f" d="M${x1 + dx * k} ${y1 + dy * k} L${x2 - dx * k} ${y2 - dy * k}" marker-end="MARK_A"/>`; }).join("");
    b += N.map(([x, y]) => `<g class="part"><circle class="b" cx="${x}" cy="${y}" r="13"/></g>`).join("");
    b += lines(20, 340, [t("activities · precedence constraints", "activités · contraintes de précédence"), t("limited resources", "ressources limitées"), "PSPLIB · " + t("up to 120 activities", "jusqu’à 120 activités")], "a", null, 14);
    b += box(430, 140, 330, 120, t("Graph neural network policy", "Politique à base de GNN"), { model: true, tool: "PYTORCH · GNN", notes: [t("reads the project graph, outputs the schedule", "lit le graphe du projet, produit l’ordonnancement")] });
    b += lines(595, 222, [t("trained with PPO and self-labeling", "entraînée par PPO et self-labeling")], "tl", "middle");
    b += flow("M364 200 H420") + flow("M768 200 H822");
    b += lines(830, 92, [t("SCHEDULE", "ORDONNANCEMENT")], "tl");
    const G = [[830, 70], [866, 92], [896, 56], [952, 86], [990, 70]];
    G.forEach(([x, w], i) => { b += `<rect class="${i === 3 ? "res" : "cell"}" x="${x}" y="${112 + i * 30}" width="${w}" height="20"/>`; });
    b += P("M826 272 H1100", "ln") + lines(1100, 292, [t("time →", "temps →")], "a", "end");
    b += P("M826 104 V272", "ln");
    b += `<g class="part"><rect class="b" x="430" y="330" width="410" height="58" rx="2"/>${lines(444, 352, [t("Compared against classical scheduling heuristics", "Comparée aux heuristiques d’ordonnancement classiques")], "l s")}${lines(444, 372, [t("reproducible experiments · statistical testing", "expériences reproductibles · tests statistiques")], "a")}</g><g class="part">${lines(20, 404, [t("ALSO INVESTIGATED · LFT-anchored learning", "ÉGALEMENT ÉTUDIÉ · apprentissage ancré LFT")], "tl")}</g>`;
    return svg(1120, 420, b, "Research: GNN-based reinforcement learning for project scheduling");
  };

  D.dentia = (T) => {
    const s = T.steps.map((x) => x[0]);
    let b = frame(14, 30, 1092, 300, t("CLINICAL ASSISTANT · RUNS LOCALLY: NO PATIENT DATA LEAVES THE CLINIC", "ASSISTANT CLINIQUE · EN LOCAL : AUCUNE DONNÉE PATIENT NE QUITTE LE CABINET"));
    b += box(32, 150, 100, 56, s[0], { n: 1, notes: [t("the dentist’s", "question clinique"), t("clinical question", "du dentiste")] });
    b += box(166, 150, 116, 56, s[1], { n: 2, model: true, tool: "BGE-M3", notes: [t("translated if needed,", "traduite si besoin,"), t("then embedded", "puis vectorisée")] });
    b += box(318, 150, 100, 56, s[2], { n: 3, tool: "CHROMA" });
    b += cyl(278, 236, 180, 50, t("13,612 passages", "13 612 passages"), t("22 guidelines + 4,538 abstracts", "22 guides + 4 538 résumés"));
    b += thin("M368 232 V210");
    b += gate(492, 178, 38, s[3], { n: 4 });
    b += rej("M492 140 V84") + lines(492, 74, [t("nothing close enough or off-topic → INSUFFICIENT EVIDENCE", "rien d’assez proche ou hors sujet → PREUVES INSUFFISANTES")], "ap", "middle");
    b += box(570, 150, 132, 56, s[4], { n: 5, model: true, tool: "QWEN2.5 3B · OLLAMA", notes: [t("claims numbered", "affirmations numérotées"), t("by source", "par source")] });
    b += box(742, 150, 120, 56, s[5], { n: 6, notes: [t("done by the code,", "fait par le code,"), t("not the model", "pas par le modèle")] });
    b += rej("M802 146 V96") + lines(802, 88, [t("claim without a valid source → dropped", "affirmation sans source valide → supprimée")], "ap", "middle");
    b += box(902, 150, 120, 56, s[6], { n: 7, notes: [t("each claim shows", "chaque affirmation"), t("its document + page", "cite document + page")] });
    b += flow("M132 178 H162") + flow("M282 178 H314") + flow("M418 178 H454") + flow("M530 178 H566") + flow("M702 178 H738") + flow("M862 178 H898");
    b += lines(14, 360, [t("AROUND IT · the clinic platform (team project of 6)", "AUTOUR · la plateforme du cabinet (projet d’équipe de 6)")], "tl");
    const plat = [["REACT 19 + VITE", t("interface", "interface")], ["FASTAPI", t("backend", "backend")], ["SUPABASE", t("PostgreSQL · auth · row-level security", "PostgreSQL · auth · sécurité par ligne")], ["N8N", t("confirmations · reminders · knowledge-base updates", "confirmations · rappels · mises à jour de la base")]];
    let x = 14; plat.forEach(([k, v]) => { b += lines(x, 384, [k], "tl") + lines(x, 400, [v], "a"); x += k === "SUPABASE" ? 300 : k === "FASTAPI" ? 150 : 170; });
    return svg(1120, 414, b, "DentIA clinical assistant architecture");
  };

  D.fraud = (T) => {
    const s = T.steps.map((x) => x[0]);
    let b = "";
    b += box(20, 170, 110, 56, s[0], { n: 1, notes: [t("arrives live", "arrive en direct")] });
    b += box(166, 170, 120, 56, s[1], { n: 2, notes: [t("feature scaling", "mise à l’échelle")] });
    b += lines(344, 58, [s[2]], "l s") + num(330, 54, 3);
    const M = [[t("Logistic regression", "Régression logistique"), "SCIKIT-LEARN"], [t("Autoencoder", "Autoencodeur"), "PYTORCH"], [t("Attention network", "Réseau à attention"), "PYTORCH"], ["Transformer", "PYTORCH"]];
    M.forEach(([n, k], i) => { const y = 76 + i * 64; b += box(330, y, 160, 40, n, { model: i === 3 }) + lines(330, y + 54, [k], "a"); b += flow(`M286 198 C306 198 306 ${y + 20} 326 ${y + 20}`); b += (i === 3 ? flow : thin)(`M490 ${y + 20} C516 ${y + 20} 516 198 538 198`); });
    b += lines(498, 292, [t("weighs 70%", "pèse 70 %")], "tl");
    b += box(542, 170, 120, 56, s[3], { n: 4, notes: [t("weighted average", "moyenne pondérée"), t("of the scores", "des scores")] });
    b += gate(744, 198, 40, s[4], { n: 5 });
    b += lines(744, 150, [t("score > 0.40", "score > 0,40")], "tl", "middle");
    b += thin("M744 238 V300") + lines(754, 296, [t("≤ 0.40: no alert", "≤ 0,40 : pas d’alerte")], "a");
    b += box(830, 170, 100, 56, s[5], { n: 6, notes: [t("features that pushed", "variables qui ont"), t("towards fraud", "poussé vers la fraude")] });
    b += box(966, 170, 130, 56, s[6], { n: 7, tool: "ANGULAR", toolEnd: true, notes: [t("live alert", "alerte en direct"), "FASTAPI · WEBSOCKET"] });
    b += flow("M130 198 H162") + flow("M286 198 H300") + flow("M662 198 H700") + flow("M784 198 H826") + flow("M930 198 H962");
    b += `<g class="part"><rect class="frm" x="20" y="300" width="250" height="56" rx="4"/>${lines(32, 322, [t("TRAINING ONLY", "ENTRAÎNEMENT UNIQUEMENT")], "tl")}${lines(32, 342, [t("SMOTE rebalancing, on the training set", "SMOTE : rééquilibrage, sur l’entraînement")], "a")}</g>`;
    return svg(1120, 372, b, "FraudExAI architecture");
  };

  D.smartroute = (T) => {
    const s = T.steps.map((x) => x[0]);
    let b = "";
    b += box(20, 160, 110, 56, s[0], { n: 1, notes: [t("the day’s orders", "commandes du jour")] });
    b += gate(206, 188, 40, s[1], { n: 2 });
    b += rej("M206 148 V96") + lines(206, 86, [t("row with an error → flagged; the rest continues", "ligne en erreur → signalée ; le reste continue")], "ap", "middle");
    b += box(286, 160, 124, 56, s[2], { n: 3, notes: [t("by zones, or by", "par zones, ou par"), t("the fleet optimiser", "l’optimiseur de flotte")] });
    b += box(450, 160, 140, 56, s[3], { n: 4, model: true, tool: "OR-TOOLS · VRPTW", notes: [t("time windows", "fenêtres horaires"), t("+ vehicle capacity", "+ capacité des véhicules")] });
    // a small route drawing: depot and stops
    const R = [[660, 170], [700, 130], [748, 150], [740, 200], [690, 222]];
    b += `<path class="fv" d="M${R.map((p) => p.join(" ")).join(" L")} Z"/>` + R.map(([x, y], i) => i ? `<circle class="b" cx="${x}" cy="${y}" r="6"/>` : `<rect class="bf" x="${x - 7}" y="${y - 7}" width="14" height="14"/>`).join("") + lines(704, 252, [t("route (illustration)", "tournée (illustration)")], "a", "middle");
    b += box(790, 160, 104, 56, s[4], { n: 5, notes: [t("driver space", "espace livreur")] });
    b += box(930, 110, 150, 40, s[5], { n: 6 }) + lines(930, 166, [t("live · re-planning", "en direct · replanification"), t("during the day", "pendant la journée")], "a", null, 13);
    b += box(930, 214, 150, 40, s[6], { n: 7 }) + lines(930, 270, [t("cash collected", "espèces encaissées"), t("on delivery", "à la livraison")], "a", null, 13);
    b += flow("M130 188 H162") + flow("M246 188 H282") + flow("M410 188 H446") + flow("M590 188 H640") + flow("M760 188 H786") + thin("M894 188 C912 188 912 130 926 130") + thin("M894 188 C912 188 912 234 926 234");
    b += lines(20, 316, ["REACT · FASTAPI · SQLITE"], "tl") + lines(260, 316, [t("2 spaces: admin and driver", "2 espaces : admin et livreur")], "a");
    return svg(1120, 332, b, "SmartRoute architecture");
  };

  D.artisan = (T) => {
    const s = T.steps.map((x) => x[0]);
    let b = "";
    b += box(60, 140, 200, 90, t("Desktop app", "Application bureau"), { model: true, tool: "JAVAFX", notes: [t("Java desktop logic", "logique en Java")] });
    b += box(860, 140, 200, 90, t("Web app", "Application web"), { model: true, tool: "SYMFONY · PHP", toolEnd: true });
    b += `<rect class="frm" x="456" y="70" width="208" height="236" rx="4"/>` + lines(468, 88, [t("THE APP · TWO VERSIONS", "L’APPLICATION · DEUX VERSIONS")], "tl");
    s.forEach((x, i) => { const y = 102 + i * 50; b += box(480, y, 160, 36, x, { n: i + 1 }); });
    b += thin("M268 185 H452") + thin("M852 185 H668");
    b += lines(560, 330, [t("the same product, built twice: logic kept apart from the interface", "le même produit, construit deux fois : logique séparée de l’interface")], "a", "middle");
    return svg(1120, 350, b, "ArtisanConnect architecture");
  };

  window.AyaPlates = {
    draw(id, T, lang) { L = lang; return D[id] ? D[id](T || {}) : ""; },
    has: (id) => !!D[id]
  };
})();
