/* =====================================================================
   SERVICES : modifiez ce tableau pour changer / ajouter une prestation.
   logo    : nom d'un fichier de assets/tech/ (sans .svg)
   tint    : couleur de fond (claire) de la pastille
   text    : courte description (carte)
   points  : détail affiché dans la fenêtre (clic sur la carte)
   tech    : technologies affichées dans la fenêtre
   ===================================================================== */
const MAIL = "rajazarruki@gmail.com";

const SERVICES = [
  { title: "Applications mobiles Flutter (Android et iOS)", logo: "flutter", tint: "#e0f2fe",
    text: "Conception et développement d’applications mobiles multiplateformes avec Flutter et Dart : architecture MVVM, interfaces multilingues, notifications temps réel et intégration d’API.",
    points: ["Une seule base de code pour Android et iOS.", "Architecture MVVM modulaire et maintenable.", "Applications multilingues (français, anglais, arabe).", "Notifications en temps réel, authentification et synchronisation avec Firebase ou une API REST."],
    tech: ["Flutter", "Dart", "Firebase", "MVVM", "Figma"] },
  { title: "Backend et API REST", logo: "nestjs", tint: "#fde7ec",
    text: "Création d’API REST robustes et documentées avec NestJS, FastAPI ou Django, connectées à des bases de données SQL et NoSQL (PostgreSQL, MongoDB, Firebase).",
    points: ["Conception d’API REST claires, documentées avec Swagger.", "Modélisation et intégration de bases SQL et NoSQL.", "Services backend qui communiquent avec vos applications web, mobiles et objets connectés.", "Conteneurisation avec Docker."],
    tech: ["NestJS", "FastAPI", "Django", "PostgreSQL", "MongoDB", "Swagger"] },
  { title: "Applications web full stack", logo: "nextjs", tint: "#eef0f5",
    text: "Développement de plateformes web complètes avec Next.js ou Angular et un backend sur mesure, avec un workflow Git collaboratif et une chaîne CI/CD.",
    points: ["Frontend moderne et responsive (Next.js, Angular).", "Backend et base de données adaptés à votre besoin.", "Workflow Git avec branches, Pull Requests et revues de code.", "Tests et déploiement automatisés."],
    tech: ["Next.js", "Angular", "TypeScript", "PostgreSQL", "GitHub Actions"] },
  { title: "Solutions IoT connectées", logo: "mqtt", tint: "#f5e6f7",
    text: "Intégration d’objets connectés (ESP32, Arduino, Raspberry Pi) avec MQTT et LoRa : collecte de données en temps réel, supervision et contrôle à distance depuis une application.",
    points: ["Connexion de capteurs et d’actionneurs (ESP32, Arduino, Raspberry Pi).", "Communication temps réel via MQTT et LoRa.", "Application mobile ou web pour superviser et commander à distance.", "Alertes automatiques et tableaux de bord de suivi."],
    tech: ["MQTT", "LoRa", "ESP32", "Arduino", "Raspberry Pi", "Node-RED"] },
  { title: "Intelligence artificielle, Machine Learning et Deep Learning", logo: "tensorflow", tint: "#ffedd5",
    text: "Conception de modèles intelligents (TensorFlow, Keras, Scikit-learn, OpenCV) pour automatiser des tâches, détecter des anomalies et améliorer la prise de décision.",
    points: ["Modèles de deep learning pour l’image (classification, détection).", "Détection d’anomalies et prédiction à partir de données de capteurs.", "Vision par ordinateur avec OpenCV, y compris sur carte embarquée (Jetson).", "Intégration des modèles dans vos applications."],
    tech: ["Python", "TensorFlow", "Keras", "Scikit-learn", "OpenCV", "PyTorch"] },
  { title: "Chatbots IA et solutions RAG", logo: "langchain", tint: "#dcf5ea",
    text: "Développement d’assistants capables de répondre à partir de vos documents et données internes, avec LangChain, une base vectorielle et des modèles de langage, y compris en local.",
    points: ["Assistants qui interrogent vos documents et renvoient des réponses contextualisées.", "Base vectorielle et recherche sémantique (RAG).", "Modèles de langage via API ou exécutés en local, pour garder vos données chez vous.", "Intégration à une application web ou à une messagerie."],
    tech: ["LangChain", "ChromaDB", "Ollama", "FastAPI", "Python"] },
  { title: "Analyse de données et tableaux de bord", logo: "pandas", tint: "#e6e3f7",
    text: "Nettoyage et analyse de données de capteurs avec Python, indicateurs avancés et dashboards interactifs (Power BI, Node-RED) pour la maintenance prédictive et le suivi en temps réel.",
    points: ["Nettoyage, transformation et exploration de grands jeux de données.", "Indicateurs avancés : fenêtres glissantes, corrélations, détection d’anomalies.", "Dashboards interactifs avec séries chronologiques et alertes.", "Interfaces de supervision en temps réel."],
    tech: ["Python", "Pandas", "Power BI", "Node-RED", "Scikit-learn"] },
  { title: "DevOps et déploiement continu", logo: "docker", tint: "#dbeafe",
    text: "Conteneurisation avec Docker et automatisation des tests et du déploiement avec GitHub Actions ou GitLab CI pour livrer plus vite et de façon fiable.",
    points: ["Conteneurisation des applications avec Docker.", "Pipelines CI/CD pour automatiser tests et déploiement.", "Workflow Git structuré (Git Flow, code review).", "Documentation d’API et suivi de projet en Scrum ou Kanban."],
    tech: ["Docker", "GitHub Actions", "GitLab", "Git", "Linux"] }
];

/* ============================ Code (inutile de modifier) ============================ */
(() => {
  const track = document.getElementById("sv-track");
  if (!track) return;
  const prev = document.querySelector(".sv-arrow.prev"), next = document.querySelector(".sv-arrow.next");
  const dlg = document.getElementById("sv-dialog"), dBody = document.getElementById("sv-dbody");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  track.innerHTML = SERVICES.map((s, i) => `
    <article class="sv-card">
      <span class="sv-ico" style="background:${s.tint}"><img src="assets/tech/${esc(s.logo)}.svg" alt="" width="40" height="40" loading="lazy"></span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
      <button class="sv-link" type="button" data-i="${i}" aria-haspopup="dialog">Discuter de votre projet
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    </article>`).join("");

  // Fenêtre de détail
  function openService(i) {
    const s = SERVICES[i]; if (!s) return;
    const subject = "Projet : " + s.title;
    const body = "Bonjour Raja,\n\nJe souhaite discuter d’un projet : " + s.title + ".\n\n";
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const mailto = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    dBody.innerHTML = `
      <span class="sv-ico" style="background:${s.tint}"><img src="assets/tech/${esc(s.logo)}.svg" alt="" width="40" height="40"></span>
      <h3 id="sv-dtitle">${esc(s.title)}</h3>
      <p class="sv-dlead">${esc(s.text)}</p>
      <h4>Ce que je peux réaliser</h4>
      <ul class="sv-points">${s.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      <h4>Technologies</h4>
      <ul class="sv-tags">${s.tech.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="sv-actions">
        <a class="sv-btn main" href="${gmail}" target="_blank" rel="noopener">Écrire via Gmail ↗</a>
        <a class="sv-btn" href="${mailto}">Ouvrir ma messagerie</a>
        <button class="sv-btn" type="button" id="sv-copy">Copier l’adresse e-mail</button>
      </div>
      <p class="sv-addr" id="sv-addr" aria-live="polite">${MAIL}</p>`;
    dBody.querySelector("#sv-copy").addEventListener("click", async e => {
      const out = dBody.querySelector("#sv-addr");
      try { await navigator.clipboard.writeText(MAIL); out.textContent = "Adresse copiée ✓ : " + MAIL; }
      catch { out.textContent = MAIL; }
    });
    dlg.showModal(); dlg.scrollTop = 0;
  }
  track.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (b) openService(+b.dataset.i); });
  document.getElementById("sv-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  // Flèches
  const step = () => { const c = track.querySelector(".sv-card"); return c ? c.getBoundingClientRect().width + 20 : 380; };
  const update = () => { prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2; };
  prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }));
  next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }));
  track.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();
