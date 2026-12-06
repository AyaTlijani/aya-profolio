document.addEventListener("DOMContentLoaded", () => {

  const translations = {

    /* ========================================================= */
    /* ========================= ENGLISH ======================= */
    /* ========================================================= */

    en: {

      /* NAV */

      /* AYA.EXE world */
      "aex.player": "Player 1 · The explorer",
      "aex.ingame": "In the world",
      "aex.irl": "In real life",
      "aex.homebase": "Home base",
      "aex.guild": "Training",
      "aex.guildv": "ESPRIM · Engineering degree, Data Science & AI",
      "aex.quest": "Current quest",
      "aex.fieldsk": "Fields",
      "aex.fieldsv": "Data Science · AI · Machine Learning · Software Development",
      "aex.pR": "Research",
      "aex.pE": "AI engineering",
      "aex.pD": "Data science",
      "aex.pipe1": "Images & videos",
      "aex.pipe2": "Preprocessing",
      "aex.pipe3": "Deep learning model",
      "aex.pipe4": "Inference",
      "aex.gnnNote": "Illustration: information passing between connected nodes, the idea behind a GNN.",
      "aex.usedIn": "Used in",
      "aex.write": "Write to me",
      "aex.find": "Find me",
      "aex.facts": "Good to know",
      "aex.hover": "Skills with a dot were used in a territory: hover to see where.",
      "aex.where": "Currently exploring",
      "aex.tagline": "Building intelligent systems. Exploring how machines learn.",
      "aex.start": "Start your adventure →",
      "aex.ch1": "Chapter I · Expeditions",
      "aex.ch2": "Chapter II · The world map",
      "aex.mapTitle": "Seven territories",
      "aex.mapText": "Each island is one project. Visit them in order, or fly straight to the one you want.",
      "aex.ch3": "Chapter III · The explorer's kit",
      "aex.ch4": "Chapter IV · Training grounds",
      "aex.next": "Final destination · What's next?",
      "aex.builtWith": "Built with",
      "aex.started": "Where it started",
      "aex.gct.role": "Introductory Internship",
      "aex.gct.desc": "IT support, exploration of network infrastructure, and participation in the development of an e-commerce platform with PrestaShop.",
      "aex.gct.date": "JUL 2025 — AUG 2025",
      "aex.lookingFor": "Looking for",
      "aex.pfe": "End-of-studies internship (PFE) from February 2027",
      "aex.basedIn": "Based in",
      "aex.speaks": "Languages",
      "aex.speaksList": "Arabic (native) · English (C1) · French (B2) · Spanish (basic)",
      "aex.cvs": "Download a CV",
      "aex.idea": "Every great idea starts somewhere.",
      "aex.back": "Back to The Observatory ↑",
      "nav.home": "home",
      "nav.about": "about",
      "nav.experience": "experience",
      "nav.projects": "projects",
      "nav.skills": "skills",
      "nav.education": "education",
      "nav.contact": "contact",
      "nav.openMenu": "Open menu",
      "nav.closeMenu": "Close menu",

      /* INTERFACE */

      "ui.backToTop": "Back to top",
      "ui.theme": "Switch light / dark mode",
      "ui.reopen": "reopen",
      "ui.minimize": "Minimize window",
      "ui.maximize": "Maximize window",
      "ui.closeWindow": "Close window",
      "terminal.hint": "type <b>help</b> + enter",
      "terminal.inputLabel": "Terminal command",
      "projects.openGallery": "Open screenshots",

      /* HERO */

      "hero.eyebrow": "DATA SCIENCE & AI ENGINEERING",

      "hero.description":
        "Computer Science engineering student in Data Science & AI. My quest: building AI you can trust: systems that cite their sources, check their own work, or say “I don't know”.",

      "hero.explore":
        "explore my work ↘",

      "hero.downloadCV":
        "download CV",

      "hero.scroll":
        "↓ scroll to enter",

      "hero.online":
        "online",

      /* TERMINAL */

      "terminal.welcome":
        "Welcome to Aya's little corner of the internet ♡",

      "terminal.system":
        "SYSTEM",

      "terminal.online":
        "ONLINE",

      "terminal.available":
        "AVAILABLE",

      "terminal.field":
        "field",

      "terminal.location":
        "location",

      /* SECTIONS */

      "sections.about":
        "ABOUT",

      "sections.experience":
        "EXPERIENCE",

      "sections.projects":
        "PROJECTS",

      "sections.skills":
        "SKILLS",

      "sections.education":
        "EDUCATION",

      "sections.contact":
        "CONTACT",

      /* ABOUT */

      "about.title":
        "A little bit about me.",

      "about.hello":
        "Hi! I'm Aya ✦",

      "about.paragraph1":
        "Aya is an engineering student in Computer Science, specializing in Data Science and Artificial Intelligence, with experience in data analysis, machine learning, research and software development.",

      "about.paragraph2":
        "Her work moves between research, applied AI and practical engineering — from graph-based optimization to educational data and deep learning projects.",

      "about.ds":
        "Data Science",

      "about.ai":
        "Artificial Intelligence",

      "about.ml":
        "Machine Learning",

      "about.dev":
        "Software Development",

      "about.location":
        "MONASTIR / TUNISIA",

      /* EXPERIENCE */

      "experience.title":
        "Where I've been building.",

      "experience.uel.lab":
        "/ Research Laboratory",

      "experience.uel.role":
        "Junior Research Assistant · Remote",

      "experience.uel.description":
        "<b>GNN-Based Reinforcement Learning for Project Scheduling</b>",

      "experience.uel.bullet1":
        "Developed graph neural network policies using PPO and self-labeling to solve the Resource-Constrained Project Scheduling Problem (RCPSP), benchmarking against classical scheduling heuristics.",

      "experience.uel.bullet2":
        "Investigated LFT-anchored learning and conducted reproducible experiments across PSPLIB instances with up to 120 activities, statistical testing, and comparative evaluation.",

      "experience.amsys.role":
        "AI Engineering Intern",

      "experience.amsys.bullet1":
        "Built a computer vision pipeline for automatic image and video analysis, from data preprocessing to inference.",

      "experience.amsys.bullet2":
        "Trained, tested and evaluated deep learning models for image classification.",

      "experience.esprim.role":
        "Data Science Intern",

      "experience.esprim.description":
        "<b>Learning Analytics &amp; Competency Assessment</b>",

      "experience.esprim.bullet1":
        "Developed an NLP pipeline using text classification and weak supervision to assess student competencies from AI interaction logs.",

      "experience.esprim.bullet2":
        "Built an interactive dashboard for competency assessment, evidence-based scoring, student profiling, and learning progression analysis.",

      "experience.gct.role":
        "Introductory Internship",

      "experience.gct.description":
        "IT support, exploration of network infrastructure, and participation in the development of an e-commerce platform with PrestaShop.",

      /* PROJECTS */

      "projects.title":
        "Things I've made.",

      "projects.techStack":
        "TECH STACK",

      "projects.viewScreenshots":
        "VIEW SCREENSHOTS",

      "projects.viewScreenshot":
        "VIEW SCREENSHOT",

      "projects.scilit.type":
        "NLP · RAG · LLM",

      "projects.scilit.sub":
        "RAG System for Verified Literature Reviews.",

      "projects.scilit.description1":
        "End-to-end RAG system over 1,109 NLP papers (68,510 passages): hybrid retrieval (BM25 + BGE-M3, reranking) and a local LLM that writes literature reviews where every sentence is checked against its source — 0 fabricated citations out of 1,202.",

      "projects.scilit.description2":
        "A 3-stage generation (read, plan, write) raised the share of sentences supported by their source from 43% to 90%.",

      "projects.scilit.description3":
        "Multilingual query rewriting (French, Arabic, Tunisian dialect): Arabic Recall@10 from 0.35 to 0.52. Fine-tuned SciBERT (0.855 macro-F1, on par with published results).",

      "projects.mimo.type":
        "AI AGENT · VOICE · DESKTOP APP",

      "projects.mimo.sub":
        "Local Voice-Controlled AI Desktop Companion.",

      "projects.watchDemo":
        "WATCH DEMO",

      "projects.mimo.description1":
        "Designed and built a fully local desktop AI companion you talk to by voice: “Hey MIMO” wake word, speech recognition (faster-whisper), neural text-to-speech (Piper) and a tool-calling LLM (Ollama), with no cloud.",

      "projects.mimo.description2":
        "Built a secure LLM agent with least-privilege tools (web search, music, timers, games), URL validation and an action audit log, so the model can never touch the user’s files or system.",

      "projects.mimo.description3":
        "Created an original animated character with 12 event-driven moods in a cozy lofi room, plus focus timers, three mini-games and 71 automated tests.",

      "projects.query.type":
        "LLM AGENTS / TEXT-TO-SQL",

      "projects.query.sub":
        "Self-Correcting Text-to-SQL Agent.",

      "projects.query.description1":
        "Built a LangGraph-based LLM agent that generates SQL from natural-language questions, executes queries, and automatically diagnoses and repairs failures.",

      "projects.query.description2":
        "Evaluated on 200 BIRD Mini-Dev questions across 11 databases using Qwen2.5-Coder 7B and Gemini API; improved execution accuracy from 47% to 51% with Qwen and from 62.5% to 64% with Gemini.",

      "projects.query.description3":
        "Implemented a read-only SQL sandbox, tested against 16 write and injection attacks, and exposed database tools to other AI assistants through an MCP server.",

      "projects.surgi.type":
        "COMPUTER VISION / MEDICAL AI · IN PROGRESS",

      "projects.surgi.sub":
        "AI Analysis of Surgical Videos — in collaboration with Tradrly.",

      "projects.surgi.description1":
        "Developing an AI system that analyzes surgery videos to recognize each stage of the operation and the instruments used, to produce automatic surgical reports.",

      "projects.surgi.description2":
        "Fine-tuned a ConvNeXt model that detects surgical instruments with 95.5% mAP and recognizes the surgical phase with 83.9% accuracy on unseen videos.",

      "projects.smart.type":
        "FULL-STACK / ROUTE OPTIMIZATION",

      "projects.smart.sub":
        "Delivery Management &amp; Route Optimization.",

      "projects.smart.description1":
        "Developed a full-stack delivery dispatch platform featuring VRPTW route optimization, automated driver assignment, Excel data validation, real-time delivery tracking, and cash reconciliation.",

      "projects.smart.description2":
        "Built REST APIs, role-based authentication, interactive dashboards, and delivery analytics with automated end-to-end testing.",

      "projects.artisan.type":
        "FULL-STACK DEVELOPMENT / E-COMMERCE",

      "projects.artisan.sub":
        "E-commerce Platform for Artisans.",

      "projects.artisan.description":
        "Developed a desktop (JavaFX) and web (Symfony/PHP) e-commerce application integrating a product catalog, shopping cart, and user management.",

      "terminal.helloCommand":
        "hello",

      "terminal.city":
        "Monastir, Tunisia",

      "terminal.status":
        "STATUS",

      "education.arabic":
        "Arabic",

      "education.native":
        "Native",

      "education.english":
        "English",

      "education.french":
        "French",

      "education.spanish":
        "Spanish",

      "education.basic":
        "Basic",

      "date.ueljul":
        "JUL 2026 — NOV 2026",

      "date.amsys":
        "AUG 2026 — DEC 2026",

      "date.esprim":
        "JUL 2026 — AUG 2026",

      "date.gct":
        "JUL 2025 — AUG 2025",

      "viewer.preview":
        "PROJECT PREVIEW",

      "cv.window":
        "Choose a CV",

      "experience.uel.bullet3":
        "Co-authored a research paper examining fair benchmarking and learned scheduling policies, currently under review.",

      "projects.more":
        "More projects, experiments and code on my GitHub.",

      "skills.languages":
        "Languages",

      "skills.ml":
        "Machine Learning &amp; AI",

      "skills.llm":
        "LLMs &amp; Agents",

      "skills.optim":
        "Optimization",

      "skills.webdev":
        "Web &amp; Backend",

      "skills.data":
        "Data &amp; Tools",

      "hero.into":
        "currently working on",

      "hero.rotate":
        "RAG systems|LLM agents|voice AI|surgical video AI|scheduling with GNNs",

      "hero.sticker1":
        "✦ research @ UEL",

      "hero.sticker4":
        "Monastir, TN ✦",

      "mascot.s.hello":
        "Hi, I'm Aya ✦ welcome to my corner!",

      "mascot.s.about":
        "Yep, that's me in the yellow hoodie ☀",

      "mascot.s.uel":
        "My research at the University of East London: we wrote a paper on it ✍️",

      "mascot.s.amsys":
        "Computer vision R&D, still going strong 💪",

      "mascot.s.scilit":
        "SciLit checks every sentence it writes against its source ✦",

      "mascot.s.mimo":
        "MIMO is my little buddy, watch him in action ▶",

      "mascot.s.querypilot":
        "QueryPilot fixes its own SQL mistakes, tested on a real benchmark 🔧",

      "mascot.s.surgisight":
        "Still building this one: AI that understands surgery videos 🩺",

      "mascot.s.skills":
        "Python is my comfort language ♡",

      "mascot.s.education":
        "Engineering student, graduating in 2027 🎓",

      "mascot.s.contact":
        "Grab my CV and let's build something together ✦",

      "mascot.s.pitch":
        "Looking for a PFE intern in 2027? 👀 Click for my CV",

      /* VIEWER */

      "viewer.close":
        "Close",

      "viewer.previous":
        "Previous image",

      "viewer.next":
        "Next image",

      "viewer.instructions":
        "← → browse · ESC close",

      /* SKILLS */

      "skills.title":
        "My little toolbox.",

      /* EDUCATION */

      "education.title":
        "Learning log.",

      "education.esprim":
        "Engineering Degree in Computer Science — Data Science & Artificial Intelligence.",

      "education.ipeim":
        "Preparatory Institute for Engineering Studies of Monastir.",

      "education.certification":
        "CERTIFICATION",

      "education.deepLearning":
        "Deep Learning Fundamentals.",

      "education.languages":
        "LANGUAGES",

      "education.present":
        "PRESENT",

      /* CONTACT */

      "contact.title":
        "Let's talk.",

      "contact.description":
        "Open to conversations around data science, AI, software development and research opportunities.",

      "contact.email":
        "EMAIL",

      "contact.phone":
        "PHONE",

      "contact.linkedin":
        "LINKEDIN",

      "contact.github":
        "GITHUB",

      "contact.visit":
        "visit profile ↗",

      "contact.englishCV":
        "English CV ↓",

      "contact.frenchCV":
        "French CV · 2 columns ↓",

      "contact.frenchCV1":
        "French CV · 1 column ↓",

      /* GAME */

      "game.bonus":
        "BONUS AREA",

      "game.title":
        "You've reached<br>the end of the internet.",

      "game.description":
        "So... here's a tiny game instead.",

      "game.pixelBunny":
        "Pixel bunny mini game",

      "game.instructions":
        "Collect the stars.<br>Don't fall.",

      "game.start":
        "START GAME",

      "game.controls":
        "← → / A D to move · SPACE to jump",

      "game.pressSpace":
        "PRESS SPACE",

      /* CV */

      "cv.label":
        "CV / RESUME",

      "cv.title":
        "Which CV would you like?",

      "cv.description":
        "Choose the version you want to download.",

      "cv.close":
        "Close CV chooser",

      /* FOOTER */

      "footer.built":
        "BUILT WITH HTML / CSS / JS"

    },


    /* ========================================================= */
    /* ========================== FRENCH ======================= */
    /* ========================================================= */

    fr: {

      /* NAV */

      /* AYA.EXE world */
      "aex.player": "Joueuse 1 · L’exploratrice",
      "aex.ingame": "Dans le monde",
      "aex.irl": "Dans la vraie vie",
      "aex.homebase": "Camp de base",
      "aex.guild": "Formation",
      "aex.guildv": "ESPRIM · Cycle ingénieur, Data Science & IA",
      "aex.quest": "Quête actuelle",
      "aex.fieldsk": "Domaines",
      "aex.fieldsv": "Data Science · IA · Machine Learning · Développement logiciel",
      "aex.pR": "Recherche",
      "aex.pE": "Ingénierie IA",
      "aex.pD": "Science des données",
      "aex.pipe1": "Images et vidéos",
      "aex.pipe2": "Prétraitement",
      "aex.pipe3": "Modèle de deep learning",
      "aex.pipe4": "Inférence",
      "aex.gnnNote": "Illustration : l’information circule entre nœuds voisins, l’idée derrière un GNN.",
      "aex.usedIn": "Utilisé dans",
      "aex.write": "M’écrire",
      "aex.find": "Me retrouver",
      "aex.facts": "Bon à savoir",
      "aex.hover": "Les compétences avec un point ont servi dans un territoire : survolez pour voir où.",
      "aex.where": "En exploration",
      "aex.tagline": "Construire des systèmes intelligents. Explorer comment les machines apprennent.",
      "aex.start": "Commencer l'aventure →",
      "aex.ch1": "Chapitre I · Expéditions",
      "aex.ch2": "Chapitre II · La carte du monde",
      "aex.mapTitle": "Sept territoires",
      "aex.mapText": "Chaque île est un projet. Visitez-les dans l'ordre, ou volez directement vers celle qui vous intéresse.",
      "aex.ch3": "Chapitre III · L'équipement",
      "aex.ch4": "Chapitre IV · Le terrain d'entraînement",
      "aex.next": "Destination finale · Et maintenant ?",
      "aex.builtWith": "Construit avec",
      "aex.started": "Là où tout a commencé",
      "aex.gct.role": "Stage d’initiation",
      "aex.gct.desc": "Support informatique, découverte des infrastructures réseau de l’entreprise et participation au développement d’une plateforme e-commerce avec PrestaShop.",
      "aex.gct.date": "JUIL. 2025 — AOÛT 2025",
      "aex.lookingFor": "Je recherche",
      "aex.pfe": "Un stage de fin d’études (PFE) à partir de février 2027",
      "aex.basedIn": "Basée à",
      "aex.speaks": "Langues",
      "aex.speaksList": "Arabe (maternelle) · Anglais (C1) · Français (B2) · Espagnol (notions)",
      "aex.cvs": "Télécharger un CV",
      "aex.idea": "Toute grande idée commence quelque part.",
      "aex.back": "Retour à l’Observatoire ↑",
      "nav.home":
        "accueil",

      "nav.about":
        "à propos",

      "nav.experience":
        "expérience",

      "nav.projects":
        "projets",

      "nav.skills":
        "compétences",

      "nav.education":
        "formation",

      "nav.contact":
        "contact",

      "nav.openMenu":
        "Ouvrir le menu",
      "nav.closeMenu": "Fermer le menu",

      /* INTERFACE */

      "ui.backToTop": "Retour en haut",
      "ui.theme": "Basculer mode clair / sombre",
      "ui.reopen": "rouvrir",
      "ui.minimize": "Réduire la fenêtre",
      "ui.maximize": "Agrandir la fenêtre",
      "ui.closeWindow": "Fermer la fenêtre",
      "terminal.hint": "tapez <b>help</b> + entrée",
      "terminal.inputLabel": "Commande du terminal",
      "projects.openGallery": "Voir les captures",

      /* HERO */

      "hero.eyebrow":
        "DATA SCIENCE & INTELLIGENCE ARTIFICIELLE",

      "hero.description":
        "Élève ingénieure en informatique, spécialité Data Science & IA. Ma quête : construire des IA dignes de confiance : des systèmes qui citent leurs sources, vérifient leur travail, ou savent dire « je ne sais pas ».",

      "hero.explore":
        "découvrir mes projets ↘",

      "hero.downloadCV":
        "télécharger mon CV",

      "hero.scroll":
        "↓ faites défiler pour découvrir",

      "hero.online":
        "en ligne",

      /* TERMINAL */

      "terminal.welcome":
        "Bienvenue dans le petit coin d’Aya sur Internet ♡",

      "terminal.system":
        "SYSTÈME",

      "terminal.online":
        "EN LIGNE",

      "terminal.available":
        "DISPONIBLE",

      "terminal.field":
        "domaine",

      "terminal.location":
        "localisation",

      /* SECTIONS */

      "sections.about":
        "À PROPOS",

      "sections.experience":
        "EXPÉRIENCE",

      "sections.projects":
        "PROJETS",

      "sections.skills":
        "COMPÉTENCES",

      "sections.education":
        "FORMATION",

      "sections.contact":
        "CONTACT",

      /* ABOUT */

      "about.title":
        "Quelques mots sur moi.",

      "about.hello":
        "Bonjour ! Je suis Aya ✦",

      "about.paragraph1":
        "Aya est étudiante en cycle ingénieur en informatique, spécialisée en science des données et en intelligence artificielle, avec une expérience en analyse de données, apprentissage automatique, recherche et développement logiciel.",

      "about.paragraph2":
        "Son travail se situe entre la recherche, l’IA appliquée et l’ingénierie logicielle, allant de l’optimisation basée sur les graphes aux données éducatives et aux projets de deep learning.",

      "about.ds":
        "Science des données",

      "about.ai":
        "Intelligence artificielle",

      "about.ml":
        "Apprentissage automatique",

      "about.dev":
        "Développement logiciel",

      "about.location":
        "MONASTIR / TUNISIE",

      /* EXPERIENCE */

      "experience.title":
        "Mon expérience professionnelle.",

      "experience.uel.lab":
        "/ Laboratoire de recherche",

      "experience.uel.role":
        "Assistante de recherche junior · Télétravail",

      "experience.uel.description":
        "<b>Apprentissage par renforcement à base de GNN pour l’ordonnancement de projets</b>",

      "experience.uel.bullet1":
        "Développement de politiques à base de réseaux de neurones sur graphes, entraînées par PPO et auto-étiquetage, pour résoudre le problème d’ordonnancement de projet à ressources limitées (RCPSP), comparées aux heuristiques d’ordonnancement classiques.",

      "experience.uel.bullet2":
        "Étude de l’apprentissage ancré sur les LFT et expériences reproductibles sur des instances PSPLIB allant jusqu’à 120 activités, avec tests statistiques et évaluation comparative.",

      "experience.amsys.role":
        "Stagiaire ingénieure IA",

      "experience.amsys.bullet1":
        "Développement d’un pipeline de vision par ordinateur pour l’analyse automatique d’images et de vidéos, du prétraitement des données jusqu’à l’inférence.",

      "experience.amsys.bullet2":
        "Entraînement, expérimentation et évaluation de modèles de deep learning pour la classification d’images.",

      "experience.esprim.role":
        "Stagiaire en science des données",

      "experience.esprim.description":
        "<b>Learning Analytics et évaluation des compétences</b>",

      "experience.esprim.bullet1":
        "Développement d’un pipeline NLP basé sur la classification de texte et la supervision faible pour évaluer les compétences des étudiants à partir de leurs échanges avec l’IA.",

      "experience.esprim.bullet2":
        "Conception d’un tableau de bord interactif pour l’évaluation des compétences, le scoring fondé sur des preuves, le profilage des étudiants et l’analyse de la progression.",

      "experience.gct.role":
        "Stage d’initiation",

      "experience.gct.description":
        "Support informatique, découverte des infrastructures réseau de l’entreprise et participation au développement d’une plateforme e-commerce avec PrestaShop.",

      /* PROJECTS */

      "projects.title":
        "Mes projets.",

      "projects.techStack":
        "STACK TECHNIQUE",

      "projects.viewScreenshots":
        "VOIR LES CAPTURES",

      "projects.viewScreenshot":
        "VOIR LA CAPTURE",

      "projects.scilit.type":
        "NLP · RAG · LLM",

      "projects.scilit.sub":
        "Système RAG pour des états de l’art vérifiés.",

      "projects.scilit.description1":
        "Système RAG de bout en bout sur 1 109 articles de NLP (68 510 passages) : recherche hybride (BM25 + BGE-M3, reranking) et un LLM local qui rédige des revues où chaque phrase est vérifiée face à sa source : 0 citation inventée sur 1 202.",

      "projects.scilit.description2":
        "Une génération en 3 étapes (lecture, plan, rédaction) a porté la part des phrases appuyées par leur source de 43 % à 90 %.",

      "projects.scilit.description3":
        "Réécriture multilingue des requêtes (français, arabe, dialecte tunisien) : Recall@10 en arabe de 0,35 à 0,52. Fine-tuning de SciBERT (0,855 de macro-F1, au niveau des résultats publiés).",

      "projects.mimo.type":
        "AGENT IA · VOIX · APPLICATION DESKTOP",

      "projects.mimo.sub":
        "Compagnon IA de bureau, local et piloté à la voix.",

      "projects.watchDemo":
        "VOIR LA DÉMO",

      "projects.mimo.description1":
        "Conception et développement d’un compagnon IA de bureau 100 % local, piloté à la voix : mot d’activation « Hey MIMO », reconnaissance vocale (faster-whisper), synthèse vocale neuronale (Piper) et LLM avec appel d’outils (Ollama), sans cloud.",

      "projects.mimo.description2":
        "Agent LLM sécurisé selon le principe du moindre privilège (recherche web, musique, minuteurs, jeux), avec validation des URL et journal d’audit des actions : le modèle ne peut jamais toucher aux fichiers ni au système de l’utilisateur.",

      "projects.mimo.description3":
        "Création d’un personnage animé original aux 12 humeurs pilotées par les événements, dans une pièce lofi chaleureuse, avec minuteurs de concentration, trois mini-jeux et 71 tests automatisés.",

      "projects.query.type":
        "AGENTS LLM / TEXT-TO-SQL",

      "projects.query.sub":
        "Agent Text-to-SQL auto-correctif.",

      "projects.query.description1":
        "Développement d’un agent LLM basé sur LangGraph qui génère du SQL à partir de questions en langage naturel, exécute les requêtes, puis diagnostique et corrige automatiquement les échecs.",

      "projects.query.description2":
        "Évaluation sur 200 questions de BIRD Mini-Dev couvrant 11 bases de données avec Qwen2.5-Coder 7B et l’API Gemini ; exactitude d’exécution améliorée de 47 % à 51 % avec Qwen et de 62,5 % à 64 % avec Gemini.",

      "projects.query.description3":
        "Mise en place d’un bac à sable SQL en lecture seule, testé contre 16 attaques d’écriture et d’injection, et exposition des outils de base de données à d’autres assistants IA via un serveur MCP.",

      "projects.surgi.type":
        "COMPUTER VISION / IA MÉDICALE · EN COURS",

      "projects.surgi.sub":
        "Analyse IA de vidéos chirurgicales — en collaboration avec Tradrly.",

      "projects.surgi.description1":
        "Développement d’un système d’IA qui analyse des vidéos de chirurgie pour reconnaître chaque étape de l’opération et les instruments utilisés, afin de générer des rapports chirurgicaux automatiques.",

      "projects.surgi.description2":
        "Fine-tuning d’un modèle ConvNeXt qui détecte les instruments chirurgicaux avec 95,5 % de mAP et reconnaît la phase opératoire avec 83,9 % de précision sur des vidéos inédites.",

      "projects.smart.type":
        "FULL-STACK / OPTIMISATION DE TOURNÉES",

      "projects.smart.sub":
        "Gestion des livraisons et optimisation de tournées.",

      "projects.smart.description1":
        "Développement d’une plateforme full-stack de gestion des livraisons intégrant l’optimisation de tournées VRPTW, l’affectation automatique des livreurs, la validation des données Excel, le suivi des livraisons en temps réel et le rapprochement des encaissements.",

      "projects.smart.description2":
        "Conception d’API REST, d’une authentification par rôles, de tableaux de bord interactifs et d’analyses de livraison, avec des tests de bout en bout automatisés.",

      "projects.artisan.type":
        "DÉVELOPPEMENT FULL-STACK / E-COMMERCE",

      "projects.artisan.sub":
        "Plateforme e-commerce pour artisans.",

      "projects.artisan.description":
        "Développement d’une application e-commerce desktop (JavaFX) et web (Symfony/PHP), intégrant un catalogue de produits, un panier d’achat et la gestion des utilisateurs.",

      "terminal.helloCommand":
        "hello",

      "terminal.city":
        "Monastir, Tunisie",

      "terminal.status":
        "STATUT",

      "education.arabic":
        "Arabe",

      "education.native":
        "Langue maternelle",

      "education.english":
        "Anglais",

      "education.french":
        "Français",

      "education.spanish":
        "Espagnol",

      "education.basic":
        "Notions",

      "date.ueljul":
        "JUIL. 2026 — NOV. 2026",

      "date.amsys":
        "AOÛT 2026 — DÉC. 2026",

      "date.esprim":
        "JUIL. 2026 — AOÛT 2026",

      "date.gct":
        "JUIL. 2025 — AOÛT 2025",

      "viewer.preview":
        "APERÇU DU PROJET",

      "cv.window":
        "Choisir un CV",

      "experience.uel.bullet3":
        "Co-autrice d’un article de recherche sur l’évaluation équitable et les politiques d’ordonnancement apprises, actuellement en cours de relecture.",

      "projects.more":
        "Plus de projets, d’expériences et de code sur mon GitHub.",

      "skills.languages":
        "Langages",

      "skills.ml":
        "Machine Learning &amp; IA",

      "skills.llm":
        "LLM &amp; agents",

      "skills.optim":
        "Optimisation",

      "skills.webdev":
        "Web &amp; back-end",

      "skills.data":
        "Données &amp; outils",

      "hero.into":
        "en ce moment, je travaille sur",

      "hero.rotate":
        "les systèmes RAG|les agents LLM|l’IA vocale|l’IA pour la vidéo chirurgicale|l’ordonnancement avec les GNN",

      "hero.sticker1":
        "✦ recherche @ UEL",

      "hero.sticker4":
        "Monastir, TN ✦",

      "mascot.s.hello":
        "Coucou, moi c'est Aya ✦ bienvenue chez moi !",

      "mascot.s.about":
        "Oui, c'est bien moi en sweat jaune ☀",

      "mascot.s.uel":
        "Ma recherche à l'University of East London : on en a tiré un article ✍️",

      "mascot.s.amsys":
        "De la R&D en computer vision, et ça continue 💪",

      "mascot.s.scilit":
        "SciLit vérifie chaque phrase qu'il écrit face à sa source ✦",

      "mascot.s.mimo":
        "MIMO, c'est mon petit compagnon : regarde-le en action ▶",

      "mascot.s.querypilot":
        "QueryPilot corrige ses propres erreurs SQL, testé sur un vrai benchmark 🔧",

      "mascot.s.surgisight":
        "Encore en construction : une IA qui comprend les vidéos de chirurgie 🩺",

      "mascot.s.skills":
        "Python, c'est ma langue préférée ♡",

      "mascot.s.education":
        "Élève ingénieure, diplômée en 2027 🎓",

      "mascot.s.contact":
        "Prends mon CV et construisons quelque chose ensemble ✦",

      "mascot.s.pitch":
        "Vous cherchez une stagiaire PFE en 2027 ? 👀 Cliquez pour mon CV",

      /* VIEWER */

      "viewer.close":
        "Fermer",

      "viewer.previous":
        "Image précédente",

      "viewer.next":
        "Image suivante",

      "viewer.instructions":
        "← → parcourir · ÉCHAP fermer",

      /* SKILLS */

      "skills.title":
        "Ma boîte à outils.",

      /* EDUCATION */

      "education.title":
        "Formation.",

      "education.esprim":
        "Cycle ingénieur en informatique — Data Science & Intelligence Artificielle.",

      "education.ipeim":
        "Institut Préparatoire aux Études d’Ingénieurs de Monastir.",

      "education.certification":
        "CERTIFICATION",

      "education.deepLearning":
        "Fondamentaux de l’apprentissage profond.",

      "education.languages":
        "LANGUES",

      "education.present":
        "PRÉSENT",

      /* CONTACT */

      "contact.title":
        "Échangeons.",

      "contact.description":
        "Ouverte aux échanges autour de la science des données, de l’IA, du développement logiciel et des opportunités de recherche.",

      "contact.email":
        "EMAIL",

      "contact.phone":
        "TÉLÉPHONE",

      "contact.linkedin":
        "LINKEDIN",

      "contact.github":
        "GITHUB",

      "contact.visit":
        "voir le profil ↗",

      "contact.englishCV":
        "CV anglais ↓",

      "contact.frenchCV":
        "CV français · 2 colonnes ↓",

      "contact.frenchCV1":
        "CV français · 1 colonne ↓",

      /* GAME */

      "game.bonus":
        "ZONE BONUS",

      "game.title":
        "Vous avez atteint<br>le bout d’Internet.",

      "game.description":
        "Alors... voici plutôt un petit jeu.",

      "game.pixelBunny":
        "Mini-jeu Pixel Bunny",

      "game.instructions":
        "Récupérez les étoiles.<br>Ne tombez pas.",

      "game.start":
        "DÉMARRER",

      "game.controls":
        "← → / A D pour se déplacer · ESPACE pour sauter",

      "game.pressSpace":
        "APPUYEZ SUR ESPACE",

      /* CV */

      "cv.label":
        "CV / CURRICULUM",

      "cv.title":
        "Quel CV souhaitez-vous télécharger ?",

      "cv.description":
        "Choisissez la version du CV à télécharger.",

      "cv.close":
        "Fermer le choix du CV",

      /* FOOTER */

      "footer.built":
        "CONÇU AVEC HTML / CSS / JS"

    }

  };


  /* ========================================================= */
  /* ======================= PAGE META ======================= */
  /* ========================================================= */

  window.siteTranslations = translations;


  const pageMeta = {

    en: {
      title: "Aya Tlijani — Data Science & AI",

      description:
        "Portfolio of Aya Tlijani, Computer Science engineering student specializing in Data Science and Artificial Intelligence."
    },

    fr: {
      title:
        "Aya Tlijani — Data Science & Intelligence Artificielle",

      description:
        "Portfolio d’Aya Tlijani, étudiante en cycle ingénieur en informatique spécialisée en science des données et en intelligence artificielle."
    }

  };


  /* ========================================================= */
  /* ===================== LANGUAGE SWITCH =================== */
  /* ========================================================= */

  const languageButtons =
    document.querySelectorAll("[data-language]");


  function applyLanguage(language) {

    if (!translations[language]) {
      language = "en";
    }


    /* Normal text */

    document
      .querySelectorAll("[data-i18n]")
      .forEach(element => {

        const key =
          element.dataset.i18n;

        const translation =
          translations[language][key];

        if (translation !== undefined) {

          element.innerHTML =
            translation;

        }

      });


    /* ARIA labels */

    document
      .querySelectorAll("[data-i18n-aria]")
      .forEach(element => {

        const key =
          element.dataset.i18nAria;

        const translation =
          translations[language][key];

        if (translation !== undefined) {

          element.setAttribute(
            "aria-label",
            translation
          );

        }

      });


    /* Online badge */

    const onlineBadge =
      document.querySelector(".online-badge");

    if (onlineBadge) {

      const textNode =
        Array.from(onlineBadge.childNodes)
          .find(
            node =>
              node.nodeType === Node.TEXT_NODE &&
              node.textContent.trim()
          );

      if (textNode) {

        textNode.textContent =
          translations[language]["hero.online"];

      }

    }


    /* HTML language */

    document.documentElement.lang =
      language;


    /* Page title */

    document.title =
      pageMeta[language].title;


    /* Meta description */

    const description =
      document.querySelector(
        'meta[name="description"]'
      );

    if (description) {

      description.setAttribute(
        "content",
        pageMeta[language].description
      );

    }


    /* Active language */

    languageButtons.forEach(button => {

      const isActive =
        button.dataset.language === language;

      button.classList.toggle(
        "active",
        isActive
      );

      button.setAttribute(
        "aria-pressed",
        isActive
          ? "true"
          : "false"
      );

    });


    /* Save preference */

    try {
      localStorage.setItem(
        "site-language",
        language
      );
    } catch (error) {
      /* Storage can be blocked; the switch still works. */
    }


    /* Let other scripts react (terminal, window labels…) */

    document.dispatchEvent(
      new CustomEvent("site:language", {
        detail: { language }
      })
    );

  }


  /* ========================================================= */
  /* ===================== BUTTON EVENTS ==================== */
  /* ========================================================= */

  languageButtons.forEach(button => {

    button.addEventListener(
      "click",
      () => {

        applyLanguage(
          button.dataset.language
        );

      }
    );

  });


  /* ========================================================= */
  /* ================= INITIAL LANGUAGE ===================== */
  /* ========================================================= */

  let savedLanguage = null;

  try {
    savedLanguage =
      localStorage.getItem("site-language");
  } catch (error) {
    savedLanguage = null;
  }

  const browserLanguage =
    navigator.language
      ? navigator.language.toLowerCase()
      : "en";

  let initialLanguage =
    "en";


  if (
    savedLanguage === "fr" ||
    savedLanguage === "en"
  ) {

    initialLanguage =
      savedLanguage;

  } else if (
    browserLanguage.startsWith("fr")
  ) {

    initialLanguage =
      "fr";

  }


  applyLanguage(initialLanguage);

});