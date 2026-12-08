/* =========================================================
   CASE STUDIES
   Each project opens a window: mission, pipeline, results,
   tools, lessons and screenshots. English + French.
========================================================= */
(function () {
  const UI = {
    en: {
      open: "CASE STUDY", mission: "Mission", path: "How it works", play: "▶ Run", next: "Next step",
      reset: "↺ Restart", idle: "Press ▶ Run to follow a request through the system.",
      note: "Illustrative run: the examples on the screen are made up, the numbers below are measured.",
      arch: "Architecture", archNote: "Numbers match the steps above: click a step to see it in the drawing.", tools: "Tools used", learn: "What I learned", limit: "Limits, honestly", shots: "Screenshots",
      code: "See the code on GitHub ↗", close: "Close", level: "LEVEL"
    },
    fr: {
      open: "ÉTUDE DE CAS", mission: "Mission", path: "Comment ça marche", play: "▶ Lancer", next: "Étape suivante",
      reset: "↺ Recommencer", idle: "Appuyez sur ▶ Lancer pour suivre une requête à travers le système.",
      note: "Parcours illustratif : les exemples à l'écran sont inventés, les chiffres plus bas sont mesurés.",
      arch: "Architecture", archNote: "Les numéros correspondent aux étapes ci-dessus : cliquez une étape pour la voir sur le schéma.", tools: "Outils utilisés", learn: "Ce que j'ai appris", limit: "Limites, honnêtement", shots: "Captures",
      code: "Voir le code sur GitHub ↗", close: "Fermer", level: "NIVEAU"
    }
  };

  /* shared data: id, images, link */
  const P = [
    { id: "scilit", git: "https://github.com/AyaTlijani/SciLit", img: ["scilit-5.jpg", "scilit-6.jpg", "scilit-7.jpg", "scilit-8.jpg", "scilit-1.png", "scilit-2.png", "scilit-3.png", "scilit-4.png"], video: "scilit-demo.mp4" },
    { id: "mimo", git: "https://github.com/AyaTlijani/MIMO", img: ["mimo-1.jpg", "mimo-2.jpg", "mimo-3.jpg", "mimo-4.jpg", "mimo-5.jpg"], video: "mimo-demo.mp4" },
    { id: "querypilot", git: "https://github.com/AyaTlijani/querypilot", img: ["querypilot-1.png", "querypilot-2.png", "querypilot-3.png"] },
    { id: "smartroute", git: "https://github.com/AyaTlijani/SmartRoute", img: ["smartroute-1.png", "smartroute-2.png", "smartroute-3.png", "smartroute-4.png", "smartroute-5.png"] },
    { id: "artisan", git: "", img: ["artisanconnect-1.png", "artisanconnect-2.png", "artisanconnect-3.png"] },
    { id: "dentia", git: "https://github.com/Baal-B/dentiaMVP", img: ["dentia-1.jpg", "dentia-2.jpg", "dentia-3.jpg", "dentia-4.jpg"], video: "dentia-demo.mp4", card: true, tools: ["React", "FastAPI", "Supabase", "RAG", "Ollama", "n8n"] },
    { id: "fraud", git: "https://github.com/AyaTlijani/Fraudexai", img: [], card: true, tools: ["PyTorch", "SHAP", "SMOTE", "FastAPI", "WebSocket", "Angular"] }
  ];

  /* text per language. steps: [name, detail, isCheck] */
  const T = {
    fr: {
      scilit: {
        name: "SciLit", sub: "Assistant de revue de littérature vérifiée", boss: "Boss : l'IA invente ses sources",
        mission: ["Les LLM écrivent de belles revues de littérature, mais inventent des références et attribuent des idées au mauvais article.", "SciLit cherche les bons articles, les lit, planifie la revue puis l'écrit. Chaque phrase est ensuite vérifiée face au passage exact qu'elle cite : si la source ne la soutient pas, elle disparaît."],
        steps: [["Question", "Une question de recherche, en anglais, français, arabe ou dialecte tunisien."], ["Réécriture", "La question devient plusieurs requêtes, traduites si besoin."], ["Recherche hybride", "BM25 + embeddings BGE-M3, fusionnés, sur 68 510 passages de 1 109 articles."], ["Reranking", "Un cross-encoder garde les passages les plus pertinents."], ["Lecture", "Qwen2.5-7B, en local, lit chaque passage retenu."], ["Plan", "La revue est planifiée avant d'être écrite."], ["Rédaction", "Chaque phrase est écrite avec la citation du passage qui la justifie."], ["Fact-check", "MiniCheck-7B vérifie chaque phrase contre sa source.", 1], ["Revue", "La revue finale, citée, exportable en BibTeX."]],
        check: "Phrase 4 : « BERT a été entraîné sur 2 To de texte. » <b>NON APPUYÉE</b> par la source : retirée.",
        scores: [["0 / 1 202", "citations inventées sur tout le test"], ["43 % → 90 %", "phrases appuyées par leur source (prompt unique → pipeline en 3 étapes)"], ["0,35 → 0,52", "Recall@10 en arabe grâce à la réécriture multilingue"], ["0,855", "macro-F1 de SciBERT (intention de citation), au niveau des résultats publiés"]],
        tools: [["BM25 + BGE-M3", "recherche hybride"], ["bge-reranker-v2-m3", "reranking"], ["Qwen2.5-7B · Ollama", "LLM local"], ["MiniCheck-7B", "vérification phrase par phrase"], ["SciBERT", "classification fine-tunée"], ["FastAPI · SQLite", "application"], ["pytest", "37 tests automatisés"]],
        learn: ["Lire, planifier puis écrire bat un seul gros prompt : 43 % → 90 % de phrases appuyées.", "Un LLM-juge n'est pas toujours fiable : je l'ai écarté après avoir mesuré un accord faible (κ = 0,39)."],
        limit: ["Les questions de test en arabe et en tunisien ont été traduites avec un LLM, ce qui est déclaré dans le projet.", "En anglais, le gain de la recherche hybride n'est pas statistiquement significatif."]
      },
      mimo: {
        name: "MIMO", sub: "Compagnon de bureau piloté à la voix", boss: "Boss : l'IA qui envoie tout dans le cloud",
        mission: ["Un compagnon de bureau qu'on pilote à la voix, avec un personnage animé dans une pièce lofi.", "Tout tourne en local : la voix, le modèle et les outils restent sur l'ordinateur. Et il ne peut jamais toucher aux fichiers de l'utilisateur."],
        steps: [["« Hey MIMO »", "Le mot d'activation réveille l'assistant."], ["Écoute", "faster-whisper transcrit la voix, en local."], ["Réflexion", "Un LLM (Ollama) choisit l'outil à appeler."], ["Garde-fou", "Moindre privilège : URL validée, action notée dans un journal d'audit.", 1], ["Action", "Recherche web, musique, minuteurs ou mini-jeux."], ["Réponse", "Piper répond avec une voix neuronale."]],
        check: "Demande : « supprime mes fichiers ». Aucun outil ne le permet : <b>REFUSÉ</b>, et noté dans le journal.",
        scores: [["0", "accès aux fichiers de l'utilisateur"], ["12", "humeurs animées du personnage"], ["71", "tests automatisés"]],
        tools: [["Electron · React · TypeScript", "application de bureau"], ["Python · FastAPI", "moteur"], ["faster-whisper", "reconnaissance vocale"], ["Piper", "synthèse vocale"], ["Ollama", "LLM avec appel d'outils"]],
        learn: ["Un agent est plus sûr quand il ne peut faire que ce dont il a besoin.", "Un projet personnel peut être soigné comme un produit : personnage, animations, tests."],
        limit: ["Un petit modèle local est moins puissant qu'un modèle cloud : c'est le prix de la vie privée."]
      },
      querypilot: {
        name: "QueryPilot", sub: "Agent Text-to-SQL auto-correctif", boss: "Boss : l'IA écrit du SQL faux",
        mission: ["Poser une question à une base de données sans connaître le SQL. Le danger : une requête fausse, ou une requête qui modifie les données.", "QueryPilot écrit la requête, l'exécute dans un bac à sable pour la vérifier, et la corrige seul quand elle échoue."],
        steps: [["Question", "« Combien de commandes livrées en retard en 2024 ? »"], ["Contexte", "Descriptions des colonnes, vraies valeurs stockées, tables utiles seulement."], ["Brouillon SQL", "Le LLM écrit une première requête."], ["Garde-fou", "sqlglot : une seule requête, et uniquement un SELECT."], ["Exécution", "Dans une base ouverte en lecture seule, avec délai maximum."], ["Vérification", "Résultat ok, vide ou en erreur ?", 1], ["Réparation", "Diagnostic tiré de la base, puis requête corrigée (3 essais max)."], ["Réponse", "Tableau, graphique, SQL final et trace de l'agent."]],
        check: "Résultat : <b>0 LIGNE</b>. La base stocke 'delivered', pas 'Delivered' : diagnostic, puis réparation.",
        scores: [["62 % → 70 %", "execution accuracy sur le benchmark BIRD Mini-Dev (Gemini)"], ["6", "couches de sécurité : la base n'est jamais modifiée"], ["3", "réparations maximum par question"]],
        tools: [["LangGraph", "boucle de l'agent"], ["Gemini · Mistral", "LLM"], ["sqlglot", "analyse du SQL"], ["SQLite", "bac à sable en lecture seule"], ["FastAPI", "étapes diffusées en direct"], ["MCP", "outils partagés avec d'autres IA"], ["Docker", "déploiement"]],
        learn: ["Le gain venait du contexte (les vraies valeurs de la base), pas d'un modèle plus gros.", "Vérifier en exécutant attrape les erreurs et les résultats vides."],
        limit: ["Une requête qui tourne mais répond à une autre question n'est pas détectée : la prochaine étape serait un vérificateur.", "Évalué sur 100 questions de BIRD Mini-Dev."]
      },
      surgisight: {
        name: "SurgiSight", sub: "Analyse IA de vidéos chirurgicales (en cours)", boss: "Boss : des heures de vidéo à revoir à la main",
        mission: ["Les chirurgiens filment leurs opérations, mais personne n'a le temps de revoir des heures de vidéo.", "SurgiSight reconnaît automatiquement la phase de l'opération et les instruments utilisés, pour produire à terme des rapports chirurgicaux automatiques."],
        steps: [["Vidéos", "Le jeu Cholec80 : 75 Go de vidéos de chirurgie, lus en streaming."], ["Images", "Extraction de 184 000 images (4,72 Go)."], ["Préparation", "Images préparées pour le modèle."], ["ConvNeXt-Tiny", "Un modèle pré-entraîné, fine-tuné sur les images chirurgicales."], ["Prédictions", "Instruments présents à l'image, et phase de l'opération."], ["Évaluation", "Testé sur des vidéos jamais vues pendant l'entraînement.", 1], ["Rapport", "Objectif : un rapport chirurgical automatique (en cours)."]],
        check: "Vidéo de test : jamais vue à l'entraînement. <b>PAS DE TRICHE</b> : le score mesure la vraie généralisation.",
        scores: [["95,5 %", "mAP pour la détection d'instruments"], ["83,9 %", "précision sur la phase opératoire"], ["184 000", "images extraites de 75 Go de vidéo"]],
        tools: [["PyTorch · timm", "entraînement de ConvNeXt-Tiny"], ["OpenCV · FFmpeg", "lecture et découpage des vidéos"], ["remotezip", "lecture en streaming, sans tout télécharger"], ["Cholec80", "jeu de données chirurgical"], ["GPU Kaggle", "calcul"]],
        learn: ["Avec 75 Go de vidéo, il faut penser au pipeline de données avant le modèle.", "Évaluer sur des vidéos jamais vues est la seule façon honnête de mesurer."],
        limit: ["Projet en cours : la génération de rapports n'est pas encore terminée."]
      },
      smartroute: {
        name: "SmartRoute", sub: "Plateforme de gestion des livraisons", boss: "Boss : les tournées faites à la main",
        mission: ["Pour les entreprises de livraison en Tunisie : importer les commandes, affecter les livreurs et optimiser les tournées automatiquement.", "Une application complète, avec un espace administrateur et un espace livreur."],
        steps: [["Import Excel", "Les commandes du jour arrivent depuis un fichier."], ["Validation", "Chaque ligne est vérifiée ; les erreurs sont signalées.", 1], ["Affectation", "Par zones, ou par l'optimiseur de flotte."], ["Optimisation", "OR-Tools : tournées avec fenêtres horaires et capacité (VRPTW)."], ["Livraison", "Chaque livreur suit sa tournée dans son espace."], ["Suivi", "Suivi en temps réel et re-planification en cours de journée."], ["Encaissements", "Suivi de l'argent collecté à la livraison."]],
        check: "Ligne 14 : téléphone manquant. <b>LIGNE SIGNALÉE</b>, le reste de l'import continue.",
        scores: [["VRPTW", "fenêtres horaires + capacité des véhicules"], ["2", "espaces : administrateur et livreur"], ["Temps réel", "re-planification pendant la journée"]],
        tools: [["React", "interface"], ["FastAPI", "API REST"], ["OR-Tools", "optimisation des tournées"], ["SQLite", "données"], ["Tests de bout en bout", "parcours complets automatisés"]],
        learn: ["Les contraintes réelles (horaires, capacité, zones) comptent autant que l'algorithme.", "Valider les données à l'entrée évite des tournées fausses à la sortie."],
        limit: ["Pas encore de mesure chiffrée du gain par rapport à une affectation manuelle."]
      },
      artisan: {
        name: "ArtisanConnect", sub: "Plateforme e-commerce pour artisans", boss: "Boss : vendre ses créations sans boutique",
        mission: ["Une application e-commerce pour que les artisans vendent leurs créations.", "Deux versions : une application desktop (JavaFX) et une application web (Symfony/PHP)."],
        steps: [["Compte", "Inscription et connexion des utilisateurs."], ["Catalogue", "Les produits des artisans, consultables par les clients."], ["Panier", "Le client ajoute des produits à son panier."], ["Gestion", "Gestion des utilisateurs et des produits."]],
        check: "",
        scores: [["2", "applications : desktop (JavaFX) et web (Symfony)"]],
        tools: [["JavaFX", "application desktop"], ["Symfony · PHP", "application web"], ["Java", "logique desktop"]],
        learn: ["Construire le même produit sur deux plateformes oblige à bien séparer la logique de l'interface."],
        limit: ["Projet académique, sans paiement en ligne réel."]
      },
      dentia: {
        name: "DentIA", sub: "Aide à la décision pour cabinets dentaires (projet d'équipe)", boss: "Boss : l'IA répond sans preuve",
        type: "IA MÉDICALE · RAG · FULL-STACK",
        desc: ["Plateforme web pour cabinets dentaires : prise de rendez-vous en ligne pour les patients, agenda pour la secrétaire, dossiers patients et assistant clinique pour le dentiste.", "Assistant clinique RAG qui répond à partir de 22 recommandations cliniques et 4 538 résumés d'articles, en citant la source de chaque réponse ; e-mails automatiques avec n8n."],
        mission: ["Projet d'équipe de 6 personnes : une plateforme web pour cabinets dentaires, avec un espace patient, secrétaire et dentiste.", "Cette fiche se concentre sur l'assistant clinique RAG et les automatisations n8n. Tout tourne en local : aucune donnée patient ne quitte le cabinet."],
        steps: [["Question", "La question clinique du dentiste."], ["Traduction", "Traduite si besoin, puis vectorisée (bge-m3)."], ["Recherche", "Dans 22 recommandations et 4 538 résumés, découpés en 13 612 passages."], ["Seuils", "Rien d'assez proche, ou question hors domaine ? Alors refus.", 1], ["Génération", "Qwen2.5 3B, en local, écrit des affirmations numérotées par source."], ["Contrôle", "Le code écarte toute affirmation sans source valide."], ["Réponse", "Chaque affirmation affiche son document et sa page."]],
        check: "Question : « Quel temps fera-t-il demain ? » <b>PREUVES INSUFFISANTES</b> : pas de réponse inventée.",
        scores: [["22 + 4 538", "recommandations cliniques et résumés d'articles"], ["13 612", "passages indexés"], ["3", "espaces : patient, secrétaire, dentiste"]],
        tools: [["React 19 + Vite", "interface"], ["FastAPI", "backend"], ["Supabase", "PostgreSQL, authentification, sécurité par ligne"], ["Chroma + bge-m3", "base vectorielle"], ["Qwen2.5 3B · Ollama", "LLM local"], ["n8n", "confirmations, rappels la veille, mise à jour de la base"]],
        learn: ["Savoir répondre « preuves insuffisantes » vaut mieux qu'une réponse inventée.", "Le code, et non le modèle, a le dernier mot sur les sources."],
        limit: ["Questions de test écrites à partir du corpus ; une relecture par un dentiste reste à faire.", "Outil d'aide : jamais de diagnostic automatique."]
      },
      fraud: {
        name: "FraudExAI", sub: "Détection de fraude bancaire en temps réel", boss: "Boss : la fraude cachée dans la masse",
        type: "MACHINE LEARNING · FINANCE · IA EXPLICABLE",
        desc: ["4 modèles (régression logistique, autoencodeur, réseau d'attention, Transformer) combinés en un ensemble pondéré, sur des données à 0,17 % de fraudes.", "Meilleur modèle (Transformer) : F1 de 0,67, avec 87 % des fraudes détectées et seulement 70 fausses alertes sur 57 000 transactions ; explications SHAP et tableau de bord en temps réel."],
        mission: ["Seulement 0,17 % des transactions sont des fraudes : un modèle qui dit « jamais de fraude » a déjà 99,8 % d'accuracy, et ne sert à rien.", "FraudExAI combine 4 modèles pour attraper les fraudes sans bloquer les vrais clients, et explique chaque décision."],
        steps: [["Transaction", "Une transaction bancaire arrive en direct."], ["Prétraitement", "Mise à l'échelle des variables."], ["4 modèles", "Régression logistique, autoencodeur, réseau d'attention, Transformer."], ["Ensemble", "Moyenne pondérée des scores (le Transformer pèse 70 %)."], ["Seuil", "Score au-dessus de 0,40 : alerte.", 1], ["SHAP", "Les variables qui ont poussé vers la fraude."], ["Dashboard", "Alerte affichée en direct (WebSocket) dans l'interface."]],
        check: "Score de fraude 0,83 &gt; 0,40 : <b>ALERTE</b>, avec les variables qui l'expliquent.",
        scores: [["0,67", "F1 du meilleur modèle (Transformer)"], ["87 %", "des fraudes détectées (85 sur 98)"], ["70", "fausses alertes sur 57 000 transactions"]],
        tools: [["PyTorch", "Transformer, attention, autoencodeur"], ["scikit-learn", "régression logistique, métriques"], ["SMOTE", "rééquilibrage (sur l'entraînement uniquement)"], ["SHAP", "explications"], ["FastAPI · WebSocket", "scoring en temps réel"], ["Angular", "tableau de bord"]],
        learn: ["Sur des données déséquilibrées, l'accuracy ment : précision, rappel et F1 disent la vérité.", "Appliquer SMOTE seulement sur l'entraînement garde un test réaliste."],
        limit: ["L'ensemble détecte une fraude de plus que le Transformer seul, mais avec 15 fausses alertes de plus.", "Jeu de données public (Kaggle) aux variables anonymisées."]
      }
    },
    en: {
      scilit: {
        name: "SciLit", sub: "Verified literature-review assistant", boss: "Boss: AI that invents its sources",
        mission: ["LLMs write fluent literature reviews, but invent references and credit ideas to the wrong paper.", "SciLit finds the right papers, reads them, plans the review, then writes it. Every sentence is then checked against the exact passage it cites: if the source doesn't support it, it's removed."],
        steps: [["Question", "A research question, in English, French, Arabic or Tunisian dialect."], ["Rewriting", "The question becomes several queries, translated when needed."], ["Hybrid search", "BM25 + BGE-M3 embeddings, fused, over 68,510 passages from 1,109 papers."], ["Reranking", "A cross-encoder keeps the most relevant passages."], ["Reading", "Qwen2.5-7B, running locally, reads each passage."], ["Plan", "The review is planned before it's written."], ["Writing", "Each sentence is written with the passage that justifies it."], ["Fact-check", "MiniCheck-7B checks every sentence against its source.", 1], ["Review", "The final cited review, exportable to BibTeX."]],
        check: "Sentence 4: “BERT was trained on 2 TB of text.” <b>NOT SUPPORTED</b> by the source: removed.",
        scores: [["0 / 1,202", "fabricated citations across the test"], ["43% → 90%", "sentences supported by their source (single prompt → 3-stage pipeline)"], ["0.35 → 0.52", "Arabic Recall@10 with multilingual rewriting"], ["0.855", "SciBERT macro-F1 (citation intent), on par with published results"]],
        tools: [["BM25 + BGE-M3", "hybrid search"], ["bge-reranker-v2-m3", "reranking"], ["Qwen2.5-7B · Ollama", "local LLM"], ["MiniCheck-7B", "sentence-level checking"], ["SciBERT", "fine-tuned classifier"], ["FastAPI · SQLite", "app"], ["pytest", "37 automated tests"]],
        learn: ["Read, plan, then write beats one big prompt: 43% → 90% supported sentences.", "An LLM judge isn't always reliable: I dropped it after measuring weak agreement (κ = 0.39)."],
        limit: ["The Arabic and Tunisian test questions were translated with an LLM, which the project states.", "In English, the hybrid-search gain is not statistically significant."]
      },
      mimo: {
        name: "MIMO", sub: "Voice-controlled desktop companion", boss: "Boss: AI that sends everything to the cloud",
        mission: ["A desktop companion you talk to, with an animated character in a lofi room.", "Everything runs locally: voice, model and tools stay on the computer. And it can never touch the user's files."],
        steps: [["“Hey MIMO”", "The wake word wakes the assistant."], ["Listening", "faster-whisper transcribes the voice, locally."], ["Thinking", "An LLM (Ollama) picks the tool to call."], ["Guardrail", "Least privilege: URL validated, action written to an audit log.", 1], ["Action", "Web search, music, timers or mini-games."], ["Answer", "Piper replies with a neural voice."]],
        check: "Request: “delete my files”. No tool allows it: <b>REFUSED</b>, and logged.",
        scores: [["0", "access to the user's files"], ["12", "animated character moods"], ["71", "automated tests"]],
        tools: [["Electron · React · TypeScript", "desktop app"], ["Python · FastAPI", "engine"], ["faster-whisper", "speech recognition"], ["Piper", "speech synthesis"], ["Ollama", "LLM with tool calling"]],
        learn: ["An agent is safer when it can only do what it needs.", "A personal project can be crafted like a product: character, animation, tests."],
        limit: ["A small local model is less capable than a cloud model: that's the price of privacy."]
      },
      querypilot: {
        name: "QueryPilot", sub: "Self-correcting Text-to-SQL agent", boss: "Boss: AI that writes wrong SQL",
        mission: ["Ask a database a question without knowing SQL. The danger: a wrong query, or one that changes the data.", "QueryPilot writes the query, runs it in a sandbox to check it, and fixes it on its own when it fails."],
        steps: [["Question", "“How many orders were delivered late in 2024?”"], ["Context", "Column descriptions, real stored values, only the useful tables."], ["SQL draft", "The LLM writes a first query."], ["Guardrail", "sqlglot: one statement, SELECT only."], ["Execution", "In a read-only database, with a time limit."], ["Check", "Result ok, empty or error?", 1], ["Repair", "Diagnostics from the database, then a corrected query (3 tries max)."], ["Answer", "Table, chart, final SQL and the agent's trace."]],
        check: "Result: <b>0 ROWS</b>. The database stores 'delivered', not 'Delivered': diagnose, then repair.",
        scores: [["62% → 70%", "execution accuracy on the BIRD Mini-Dev benchmark (Gemini)"], ["6", "security layers: the database is never changed"], ["3", "repairs max per question"]],
        tools: [["LangGraph", "agent loop"], ["Gemini · Mistral", "LLMs"], ["sqlglot", "SQL parsing"], ["SQLite", "read-only sandbox"], ["FastAPI", "live streamed steps"], ["MCP", "tools shared with other AIs"], ["Docker", "deployment"]],
        learn: ["The gain came from context (the database's real values), not a bigger model.", "Checking by executing catches errors and empty results."],
        limit: ["A query that runs but answers another question isn't caught: a verifier would be the next step.", "Evaluated on 100 BIRD Mini-Dev questions."]
      },
      surgisight: {
        name: "SurgiSight", sub: "AI analysis of surgery videos (in progress)", boss: "Boss: hours of video to review by hand",
        mission: ["Surgeons record their operations, but nobody has time to rewatch hours of video.", "SurgiSight recognises the surgical phase and the instruments in use, to eventually produce automatic surgical reports."],
        steps: [["Videos", "The Cholec80 dataset: 75 GB of surgery video, streamed."], ["Frames", "184,000 frames extracted (4.72 GB)."], ["Preparation", "Frames prepared for the model."], ["ConvNeXt-Tiny", "A pretrained model, fine-tuned on surgical frames."], ["Predictions", "Instruments in the frame, and the surgical phase."], ["Evaluation", "Tested on videos never seen during training.", 1], ["Report", "Goal: an automatic surgical report (in progress)."]],
        check: "Test video: never seen in training. <b>NO CHEATING</b>: the score measures real generalisation.",
        scores: [["95.5%", "mAP for instrument detection"], ["83.9%", "accuracy on the surgical phase"], ["184,000", "frames extracted from 75 GB of video"]],
        tools: [["PyTorch · timm", "training ConvNeXt-Tiny"], ["OpenCV · FFmpeg", "reading and cutting the videos"], ["remotezip", "streaming, no full download"], ["Cholec80", "surgical dataset"], ["Kaggle GPUs", "compute"]],
        learn: ["With 75 GB of video, the data pipeline comes before the model.", "Evaluating on unseen videos is the only honest way to measure."],
        limit: ["In progress: report generation isn't finished yet."]
      },
      smartroute: {
        name: "SmartRoute", sub: "Delivery management platform", boss: "Boss: routes planned by hand",
        mission: ["For delivery companies in Tunisia: import orders, assign drivers and optimise routes automatically.", "A complete app, with an admin space and a driver space."],
        steps: [["Excel import", "The day's orders arrive from a file."], ["Validation", "Every row is checked; errors are flagged.", 1], ["Assignment", "By zones, or by the fleet optimiser."], ["Optimisation", "OR-Tools: routes with time windows and capacity (VRPTW)."], ["Delivery", "Each driver follows their route in their space."], ["Tracking", "Live tracking and re-planning during the day."], ["Cash", "Tracking of cash collected on delivery."]],
        check: "Row 14: missing phone number. <b>ROW FLAGGED</b>, the rest of the import continues.",
        scores: [["VRPTW", "time windows + vehicle capacity"], ["2", "spaces: admin and driver"], ["Live", "re-planning during the day"]],
        tools: [["React", "interface"], ["FastAPI", "REST API"], ["OR-Tools", "route optimisation"], ["SQLite", "data"], ["End-to-end tests", "full automated journeys"]],
        learn: ["Real constraints (time windows, capacity, zones) matter as much as the algorithm.", "Validating data on the way in prevents wrong routes on the way out."],
        limit: ["No measured gain yet versus manual assignment."]
      },
      artisan: {
        name: "ArtisanConnect", sub: "E-commerce platform for artisans", boss: "Boss: selling crafts without a shop",
        mission: ["An e-commerce app so artisans can sell their creations.", "Two versions: a desktop app (JavaFX) and a web app (Symfony/PHP)."],
        steps: [["Account", "User sign-up and login."], ["Catalogue", "Artisans' products, browsable by customers."], ["Cart", "Customers add products to their cart."], ["Admin", "User and product management."]],
        check: "",
        scores: [["2", "apps: desktop (JavaFX) and web (Symfony)"]],
        tools: [["JavaFX", "desktop app"], ["Symfony · PHP", "web app"], ["Java", "desktop logic"]],
        learn: ["Building the same product on two platforms forces a clean split between logic and interface."],
        limit: ["Academic project, without real online payment."]
      },
      dentia: {
        name: "DentIA", sub: "Decision support for dental clinics (team project)", boss: "Boss: AI that answers without proof",
        type: "MEDICAL AI · RAG · FULL-STACK",
        desc: ["Web platform for dental clinics: online booking for patients, an agenda for the secretary, patient files and a clinical assistant for the dentist.", "RAG clinical assistant answering from 22 clinical guidelines and 4,538 research abstracts, citing the source of every answer; automated emails with n8n."],
        mission: ["Team project of 6: a web platform for dental clinics, with patient, secretary and dentist spaces.", "This case study focuses on the RAG clinical assistant and the n8n automations. Everything runs locally: no patient data leaves the clinic."],
        steps: [["Question", "The dentist's clinical question."], ["Translation", "Translated if needed, then embedded (bge-m3)."], ["Search", "In 22 guidelines and 4,538 abstracts, split into 13,612 passages."], ["Thresholds", "Nothing close enough, or off-topic? Then refuse.", 1], ["Generation", "Qwen2.5 3B, locally, writes claims numbered by source."], ["Control", "The code drops any claim without a valid source."], ["Answer", "Each claim shows its document and page."]],
        check: "Question: “What's the weather tomorrow?” <b>INSUFFICIENT EVIDENCE</b>: no made-up answer.",
        scores: [["22 + 4,538", "clinical guidelines and research abstracts"], ["13,612", "indexed passages"], ["3", "spaces: patient, secretary, dentist"]],
        tools: [["React 19 + Vite", "interface"], ["FastAPI", "backend"], ["Supabase", "PostgreSQL, auth, row-level security"], ["Chroma + bge-m3", "vector store"], ["Qwen2.5 3B · Ollama", "local LLM"], ["n8n", "confirmations, day-before reminders, knowledge-base updates"]],
        learn: ["Answering “insufficient evidence” beats a made-up answer.", "The code, not the model, has the last word on sources."],
        limit: ["Test questions were written from the corpus; a review by a dentist is still to do.", "A support tool: never an automatic diagnosis."]
      },
      fraud: {
        name: "FraudExAI", sub: "Real-time credit card fraud detection", boss: "Boss: fraud hidden in the crowd",
        type: "MACHINE LEARNING · FINANCE · EXPLAINABLE AI",
        desc: ["4 models (logistic regression, autoencoder, attention network, Transformer) combined in a weighted ensemble, on data with only 0.17% fraud.", "Best model (Transformer): F1 of 0.67, catching 87% of frauds with only 70 false alarms out of 57,000 transactions; SHAP explanations and a live dashboard."],
        mission: ["Only 0.17% of transactions are fraud: a model that always says “no fraud” already gets 99.8% accuracy, and is useless.", "FraudExAI combines 4 models to catch fraud without blocking real customers, and explains every decision."],
        steps: [["Transaction", "A card transaction arrives live."], ["Preprocessing", "Feature scaling."], ["4 models", "Logistic regression, autoencoder, attention network, Transformer."], ["Ensemble", "Weighted average of the scores (the Transformer weighs 70%)."], ["Threshold", "Score above 0.40: alert.", 1], ["SHAP", "The features that pushed towards fraud."], ["Dashboard", "Alert shown live (WebSocket) in the interface."]],
        check: "Fraud score 0.83 &gt; 0.40: <b>ALERT</b>, with the features that explain it.",
        scores: [["0.67", "F1 of the best model (Transformer)"], ["87%", "of frauds caught (85 of 98)"], ["70", "false alarms out of 57,000 transactions"]],
        tools: [["PyTorch", "Transformer, attention, autoencoder"], ["scikit-learn", "logistic regression, metrics"], ["SMOTE", "rebalancing (training set only)"], ["SHAP", "explanations"], ["FastAPI · WebSocket", "live scoring"], ["Angular", "dashboard"]],
        learn: ["On imbalanced data, accuracy lies: precision, recall and F1 tell the truth.", "Applying SMOTE to the training set only keeps the test realistic."],
        limit: ["The ensemble catches one more fraud than the Transformer alone, but with 15 more false alarms.", "Public Kaggle dataset with anonymised features."]
      }
    }
  };

  const lang = () => (document.documentElement.lang || "en").slice(0, 2) === "fr" ? "fr" : "en";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- the window ---------- */
  const ov = document.createElement("div");
  ov.className = "cs-overlay";
  ov.innerHTML = `<div class="cs-win" role="dialog" aria-modal="true" aria-labelledby="cs-title">
    <div class="cs-bar"><span id="cs-file"></span><span id="cs-lvl" style="flex:none"></span><button class="cs-close" type="button" id="cs-close">×</button></div>
    <div class="cs-body" id="cs-body"></div></div>`;
  document.body.appendChild(ov);
  const body = ov.querySelector("#cs-body");
  let cur = null, step = -1, timer = null, lastFocus = null;

  function stop() { clearInterval(timer); timer = null; }

  function lcd() {
    const t = T[lang()][cur.id], u = UI[lang()];
    const list = t.steps.map((x, i) => `<li><button type="button" class="cs-st${x[2] ? " chk" : ""}${i < step ? " done" : ""}${i === step ? " on" : ""}" data-i="${i}">${esc(x[0])}</button></li>`).join("");
    let screen = u.idle;
    if (step >= 0) {
      const x = t.steps[step];
      screen = `<b>${step + 1}/${t.steps.length}</b> ${esc(x[0])}${lang() === "fr" ? " :" : ":"} ${esc(x[1])}` + (x[2] && t.check ? `<br>${t.check}` : "");
    }
    const pl = body.querySelector("#cs-plate");
    if (pl) { pl.classList.toggle("hov", step >= 0); pl.querySelectorAll(".part").forEach((g) => g.classList.toggle("hi", step >= 0 && g.dataset.n === String(step + 1))); }
    body.querySelector("#cs-steps").innerHTML = list;
    body.querySelector("#cs-screen").innerHTML = screen;
  }

  function render() {
    const t = T[lang()][cur.id], u = UI[lang()], i = P.indexOf(cur);
    ov.querySelector("#cs-file").textContent = cur.id + ".exe";
    ov.querySelector("#cs-lvl").textContent = `${u.level} ${i + 1} / ${P.length}`;
    ov.querySelector("#cs-close").setAttribute("aria-label", u.close);
    const li = (a) => a.map((x) => `<li>${esc(x)}</li>`).join("");
    const media = (cur.video ? [`<div><video src="assets/${cur.video}" controls muted playsinline preload="metadata"></video></div>`] : [])
      .concat(cur.img.map((m, k) => `<div><img src="assets/${m}" alt="${esc(t.name)} ${k + 1}" loading="lazy"></div>`));
    const nextP = P[(i + 1) % P.length], prevP = P[(i - 1 + P.length) % P.length];
    body.innerHTML = `
      <div class="cs-head"><div><h3 id="cs-title">${esc(t.name)}</h3><p class="cs-sub">${esc(t.sub)}</p></div><p class="cs-boss">${esc(t.boss)}</p></div>
      <div class="cs-grid">
        <div class="cs-mission"><p class="cs-k">${u.mission}</p>${t.mission.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        <div><p class="cs-k">${u.path}</p>
          <div class="cs-lcd"><ol class="cs-steps" id="cs-steps"></ol><p class="cs-screen" id="cs-screen"></p></div>
          <p class="cs-note">${u.note}</p>
          <div class="cs-ctrl"><button class="cs-btn go" type="button" data-a="play">${u.play}</button><button class="cs-btn" type="button" data-a="next">${u.next}</button><button class="cs-btn" type="button" data-a="reset">${u.reset}</button></div>
        </div>
      </div>
      ${window.AyaPlates && window.AyaPlates.has(cur.id) ? `<div class="cs-arch"><p class="cs-k">${u.arch}</p><div class="cs-plate" id="cs-plate">${window.AyaPlates.draw(cur.id, t, lang())}</div><p class="cs-note">${u.archNote}</p></div>` : ""}
      <div class="cs-scores">${t.scores.map((s) => `<div class="cs-score"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("")}</div>
      <p class="cs-k">${u.tools}</p>
      <ul class="cs-inv">${t.tools.map((x) => `<li><b>${esc(x[0])}</b>${esc(x[1])}</li>`).join("")}</ul>
      <div class="cs-lessons"><div><p class="cs-k">${u.learn}</p><ul>${li(t.learn)}</ul></div></div>
      ${media.length ? `<div class="cs-galbar"><p class="cs-k" style="margin:0">${u.shots}</p><span><button class="cs-btn" type="button" data-a="prev" aria-label="◀">◀</button> <button class="cs-btn" type="button" data-a="fwd" aria-label="▶">▶</button></span></div><div class="cs-gal" id="cs-gal" tabindex="0">${media.join("")}</div>` : ""}
      <div class="cs-links">${cur.git ? `<a class="cs-btn go" href="${cur.git}" target="_blank" rel="noopener">${u.code}</a>` : ""}<span class="cs-nav"><button class="cs-btn" type="button" data-a="go" data-id="${prevP.id}">◀ ${T[lang()][prevP.id].name}</button><button class="cs-btn" type="button" data-a="go" data-id="${nextP.id}">${T[lang()][nextP.id].name} ▶</button></span></div>`;
    lcd();
  }

  function open(id) {
    cur = P.find((p) => p.id === id);
    if (!cur) return;
    stop(); step = -1;
    lastFocus = document.activeElement;
    render();
    ov.classList.add("open");
    ov.scrollTop = 0; body.scrollTop = 0;
    document.body.style.overflow = "hidden";
    ov.querySelector("#cs-close").focus();
  }

  function close() {
    stop();
    ov.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  function advance() {
    const n = T[lang()][cur.id].steps.length;
    if (step < n - 1) { step++; lcd(); } else stop();
  }

  ov.addEventListener("click", (e) => {
    if (e.target === ov || e.target.id === "cs-close") return close();
    const st = e.target.closest(".cs-st");
    if (st) { stop(); step = +st.dataset.i; return lcd(); }
    const b = e.target.closest("[data-a]");
    if (!b) return;
    const a = b.dataset.a, gal = body.querySelector("#cs-gal");
    if (a === "play") { stop(); step = -1; advance(); timer = setInterval(advance, 1300); }
    if (a === "next") { stop(); advance(); }
    if (a === "reset") { stop(); step = -1; lcd(); }
    if (a === "prev" && gal) gal.scrollBy({ left: -gal.clientWidth * 0.8, behavior: "smooth" });
    if (a === "fwd" && gal) gal.scrollBy({ left: gal.clientWidth * 0.8, behavior: "smooth" });
    if (a === "go") { open(b.dataset.id); }
  });

  document.addEventListener("keydown", (e) => {
    if (!ov.classList.contains("open")) return;
    if (e.key === "Escape") close();
    const gal = body.querySelector("#cs-gal");
    if (gal && document.activeElement === gal && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      gal.scrollBy({ left: (e.key === "ArrowLeft" ? -1 : 1) * gal.clientWidth * 0.8, behavior: "smooth" });
    }
  });

  /* ---------- new project cards (DentIA, FraudExAI) ---------- */
  const section = document.getElementById("projects");
  function cardHTML(p, n) {
    const t = T[lang()][p.id];
    const thumb = p.img.length ? `<button type="button" class="project-thumb cs-thumb" data-cs="${p.id}" aria-label="${esc(t.name)}"><span class="project-thumb-bar" aria-hidden="true"><i></i><i></i><i></i></span><img src="assets/${p.img[0]}" alt="${esc(t.name)}" loading="lazy" decoding="async"><span class="project-thumb-chip" aria-hidden="true">${String(p.img.length + (p.video ? 1 : 0)).padStart(2, "0")} ↗</span></button>` : "";
    return thumb + `<div class="project-content">
      <div class="project-topline"><span class="project-number">${String(n).padStart(2, "0")}</span><span class="project-type">${esc(t.type)}</span></div>
      <h3>${esc(t.name)}</h3>
      <p class="project-sub">${esc(t.sub)}</p>
      ${t.desc.map((d) => `<p class="project-description">${esc(d)}</p>`).join("")}
      <div class="project-tools">${p.tools.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
      <div class="project-actions"><a class="view-photos-button" href="${p.git}" target="_blank" rel="noopener"><span>✦</span> GITHUB <b>↗</b></a></div>
    </div>`;
  }

  function buildCards() {
    if (!section) return;
    const existing = section.querySelectorAll(".project-card:not(.cs-new)");
    const last = existing[existing.length - 1];
    let n = existing.length;
    P.filter((p) => p.card).forEach((p) => {
      n++;
      let el = section.querySelector(`.cs-new[data-cs="${p.id}"]`);
      if (!el) {
        el = document.createElement("article");
        el.className = "project-card lavender-project cs-new" + (p.img.length ? " has-thumb" : "");
        el.dataset.cs = p.id;
        (section.querySelector(".cs-new:last-of-type") || last).after(el);
      }
      el.innerHTML = cardHTML(p, n);
    });
  }

  /* ---------- "case study" buttons on every card ---------- */
  function idOf(card) {
    if (card.dataset.cs) return card.dataset.cs;
    const g = card.querySelector("[data-gallery]");
    if (g) return g.dataset.gallery;
    const h = (card.querySelector("h3") || {}).textContent || "";
    const hit = P.find((p) => h.toLowerCase().includes(p.id.slice(0, 6)));
    return hit ? hit.id : null;
  }

  function addButtons() {
    if (!section) return;
    section.querySelectorAll(".project-card").forEach((card) => {
      const id = idOf(card);
      if (!id || !P.some((p) => p.id === id)) return;
      let actions = card.querySelector(".project-actions");
      if (!actions) {
        actions = document.createElement("div");
        actions.className = "project-actions";
        (card.querySelector(".project-content") || card).appendChild(actions);
      }
      let b = actions.querySelector(".cs-open");
      if (!b) {
        b = document.createElement("button");
        b.type = "button";
        b.className = "view-photos-button cs-open";
        b.dataset.cs = id;
        const shots = actions.querySelector(".view-photos-button[data-gallery]");
        if (shots) shots.after(b); else actions.prepend(b);
      }
      b.innerHTML = `<span>▶</span> ${UI[lang()].open} <b>↗</b>`;
    });
  }

  if (section) {
    section.addEventListener("click", (e) => {
      const b = e.target.closest(".cs-open, .cs-thumb");
      if (b) open(b.dataset.cs);
    });
  }

  function refresh() {
    buildCards();
    addButtons();
    if (ov.classList.contains("open") && cur) render();
  }

  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  refresh();
  window.AyaCS = { P, T, UI, lang, open, esc };
})();
