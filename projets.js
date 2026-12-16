/* =====================================================================
   PROJETS : modifiez uniquement ce tableau pour ajouter / changer un projet.

   Médias : mettez vos fichiers dans  assets/projets/<id>/
   puis listez leurs noms dans "media" (images : .webp .jpg .png ; vidéos : .mp4 .webm).
   Le PREMIER fichier sert de couverture sur la carte (une vidéo se lance au survol).
   Si un fichier est absent, un visuel de remplacement s'affiche à sa place.
   ===================================================================== */
const PROJECTS = [
  {
    id: "green-farm",
    title: "Innovega Green Farm : irrigation intelligente",
    role: "Stage de fin d’études · Innovega, Tunis",
    year: "2026",
    featured: true,
    summary: "Écosystème IoT pour l’irrigation agricole et la détection du stress hydrique des oliviers : deux applications Flutter (client et administrateur) en français, anglais et arabe, une API NestJS et des données temps réel via MQTT, LoRa et ESP32.",
    details: [
      "Architecture MVVM pour des applications modulaires et maintenables.",
      "Contrôle à distance, programmation de l’irrigation, suivi de la consommation et notifications en temps réel.",
      "API REST avec NestJS, base MongoDB, conteneurisation avec Docker.",
      "Modèle de deep learning (ResNet50, TensorFlow/Keras) pour la détection du stress hydrique.",
      "Tests, déploiement et validation dans un contexte industriel réel."
    ],
    tags: ["Flutter", "Dart", "NestJS", "MQTT", "LoRa", "ESP32", "MongoDB", "TensorFlow", "Docker"],
    media: ["coverr.jpg", "1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg","7.jpg","8.jpg","9.jpg","10.jpg","11.jpg","12.jpg","13.jpg","14.jpg", "demo.mp4", "demoo.mp4"],
    links: []
  },
  {
    id: "event-booking",
    title: "Plateforme de réservation d’événements",
    role: "Stage d’été · Converge Innov, Sousse",
    year: "2024",
    featured: true,
    summary: "Deux applications Flutter, client et administrateur, pour gérer des services, créer des packages personnalisables et réserver mariages, anniversaires, remises de diplômes ou cérémonies, en trois langues.",
    details: [
      "Application administrateur : création de services, packages personnalisables, gestion et validation des réservations.",
      "Application client : parcourir les services ou les packages complets et réserver un événement.",
      "Internationalisation complète en français, arabe et anglais, backend Firebase, méthode Scrum."
    ],
    tags: ["Flutter", "Firebase", "Scrum", "i18n"],
    media: ["cover.jfif", "1.jfif", "11.jfif", "2.jfif", "3.jfif", "4.jfif", "5.jfif", "6.jfif", "7.jfif", "8.jfif", "9.jfif",],
    links: []
  },
  {
    id: "ai-project-platform",
    title: "Plateforme de gestion de projets avec assistant IA",
    role: "Stagiaire full stack · AZERTYUI, France",
    year: "2025",
    featured: true,
    summary: "Plateforme web full stack avec Next.js, Django et FastAPI, intégrant un assistant IA qui automatise la collecte des besoins et génère des spécifications fonctionnelles et techniques.",
    details: [
      "Services backend et API REST pour la communication entre les composants de la plateforme.",
      "Assistant IA basé sur DeepSeek API / OpenRouter.",
      "Base de données PostgreSQL, documentation Swagger.",
      "Workflow Git collaboratif (branches, Pull Requests, code reviews) et pipeline CI/CD avec GitHub Actions."
    ],
    tags: ["Next.js", "Django", "FastAPI", "PostgreSQL", "DeepSeek", "OpenRouter", "GitHub Actions"],
    media: ["cover.png","1.png","2.png","3.png","4.jpg","5.png","6.png",],
    links: []
  },

  {
    id: "patients",
    title: "Système intelligent de suivi des patients",
    role: "Projet de fin d’année · EPI Digital School",
    year: "2025",
    featured: false,
    summary: "Système connecté mesurant en temps réel les constantes vitales (SpO₂, BPM, ECG) via ESP32, avec applications Flutter pour les médecins et React Native pour les patients, synchronisées par Firebase.",
    details: [
      "Capteurs MAX30102 et AD8232 sur ESP32.",
      "Détection d’anomalies en Python, alertes SMS avec l’API Twilio et notifications instantanées via Cloud Messaging."
    ],
    tags: ["Flutter", "React Native", "Firebase", "ESP32", "Python", "Twilio"],
    media: ["cover.jpg","1.jpg","2.jpg","22.jpg","3.jpg","4.jpg","5.jpg","6.jpg","7.jpg","11.jpg"],
    links: []
  },
  {
    id: "driver-vigilance",
    title: "Surveillance de la vigilance des conducteurs",
    role: "Stage · Smart Ways Innovation, Sfax",
    year: "2023",
    featured: false,
    summary: "Système intelligent pour améliorer la sécurité routière : reconnaissance faciale, détection de signes de fatigue et mesure du taux d’alcool, avec alertes en temps réel et tableau de bord de supervision web.",
    details: ["Matériel : capteur d’alcool, caméra, Raspberry Pi.", "Frontend Angular (PrimeNG, Bootstrap), backend Node.js, Firebase, Ubidots."],
    tags: ["Angular", "Node.js", "Python", "Firebase", "Raspberry Pi"],
    media: ["cover.webm"],
    links: []
  },
  {
    id: "swimmers",
    title: "Suivi et surveillance de nageurs",
    role: "Projet académique · EPI Digital School",
    year: "2024–2025",
    featured: false,
    summary: "Suivi en temps réel de la fréquence cardiaque, de la température corporelle et de la position GPS, avec alertes automatiques aux sauveteurs via une application mobile.",
    details: [],
    tags: ["Flutter", "Firebase", "GPS", "IoT"],
    media: ["cover.jpg","1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg","7.jpg"],
    links: []
  },
  
];

/* ============================ Code (inutile de modifier) ============================ */
const $ = (s, r = document) => r.querySelector(s);
const grid = $("#grid"), select = $("#tech"), featuredBox = $("#featured");
const resetBtn = $("#reset"), count = $("#count"), empty = $("#empty");
const dlg = $("#dialog"), viewer = $("#dlg-viewer"), thumbs = $("#dlg-thumbs"), body = $("#dlg-body");
const VIDEO = /\.(mp4|webm|mov)$/i;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const path = (p, f) => `assets/projets/${p.id}/${f}`;
const initials = t => t.split(/[\s:·]+/).filter(w => /^[A-Za-zÀ-ÿ]/.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Liste des technologies pour le filtre
[...new Set(PROJECTS.flatMap(p => p.tags))].sort((a, b) => a.localeCompare(b, "fr")).forEach(t => {
  const o = document.createElement("option"); o.value = t; o.textContent = t; select.append(o);
});

function coverHTML(p) {
  const first = p.media[0];
  const ph = `<div class="ph"><b>${esc(initials(p.title))}</b><small>VISUEL À AJOUTER</small></div>`;
  if (!first) return ph;
  const src = esc(path(p, first));
  if (VIDEO.test(first)) return ph + `<video src="${src}" muted loop playsinline preload="metadata"></video>`;
  return ph + `<img class="bg" src="${src}" alt="" aria-hidden="true" loading="lazy"><img class="fg" src="${src}" alt="Aperçu du projet ${esc(p.title)}" loading="lazy">`;
}

function cardHTML(p) {
  const nImg = p.media.filter(m => !VIDEO.test(m)).length, nVid = p.media.length - nImg;
  const badges = [p.featured ? "<span>★ En avant</span>" : "", nVid ? '<span class="vid">Vidéo</span>' : ""].join("");
  return `<article class="pj-card" data-id="${p.id}">
    <div class="pj-media">${badges ? `<div class="pj-badge">${badges}</div>` : ""}${coverHTML(p)}</div>
    <div class="pj-body">
      <p class="pj-role">${esc(p.role)}</p>
      <h3><button class="pj-open" type="button" data-open="${p.id}">${esc(p.title)}</button></h3>
      <p class="pj-desc">${esc(p.summary)}</p>
      <ul class="pj-tags">${p.tags.slice(0, 5).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    </div></article>`;
}

function render() {
  const tech = select.value, onlyFeatured = featuredBox.checked;
  const list = PROJECTS.filter(p => (!tech || p.tags.includes(tech)) && (!onlyFeatured || p.featured));
  grid.innerHTML = list.map(cardHTML).join("");
  count.textContent = `${list.length} projet${list.length > 1 ? "s" : ""}`;
  empty.hidden = list.length > 0;
}

// Fichier manquant : on retire l'élément pour laisser voir le visuel de remplacement
grid.addEventListener("error", e => { if (e.target.matches("img,video")) e.target.remove(); }, true);

// Lecture des vidéos au survol
grid.addEventListener("mouseover", e => {
  const card = e.target.closest(".pj-card"); const v = card && $("video", card);
  if (v && !reduceMotion && v.paused) v.play().catch(() => {});
});
grid.addEventListener("mouseout", e => {
  const card = e.target.closest(".pj-card"); const v = card && $("video", card);
  if (v && !card.contains(e.relatedTarget)) { v.pause(); v.currentTime = 0; }
});
grid.addEventListener("click", e => {
  const b = e.target.closest("[data-open]"); if (b) openProject(b.dataset.open);
});

// Fenêtre de détail avec galerie
function showMedia(p, i) {
  const f = p.media[i];
  viewer.replaceChildren();
  const ph = document.createElement("div");
  ph.className = "ph";
  ph.innerHTML = `<b>${esc(initials(p.title))}</b><small>Ajoutez vos captures et vidéos dans assets/projets/${esc(p.id)}/</small>`;
  if (!f) { viewer.append(ph); return; }
  const el = document.createElement(VIDEO.test(f) ? "video" : "img");
  el.src = path(p, f);
  if (el.tagName === "VIDEO") { el.controls = true; el.playsInline = true; el.preload = "metadata"; }
  else el.alt = `Capture ${i + 1} du projet ${p.title}`;
  el.addEventListener("error", () => viewer.replaceChildren(ph));
  viewer.append(el);
  [...thumbs.children].forEach((t, k) => t.setAttribute("aria-current", String(k === i)));
}

function openProject(id) {
  const p = PROJECTS.find(x => x.id === id); if (!p) return;
  thumbs.replaceChildren();
  if (p.media.length > 1) p.media.forEach((f, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", `Voir le média ${i + 1}`);
    if (VIDEO.test(f)) b.textContent = "▶"; else { const im = document.createElement("img"); im.src = path(p, f); im.alt = ""; im.addEventListener("error", () => im.remove()); b.append(im); }
    b.addEventListener("click", () => showMedia(p, i));
    thumbs.append(b);
  });
  showMedia(p, 0);
  body.innerHTML = `<p class="pj-role">${esc(p.role)}</p><h2 id="dlg-title">${esc(p.title)}</h2><p class="dlg-year">${esc(p.year)}</p>
    <p class="lead">${esc(p.summary)}</p>
    ${p.details.length ? `<ul class="points">${p.details.map(d => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
    <ul class="pj-tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    ${p.links.length ? `<div class="dlg-links">${p.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : ""}`;
  dlg.showModal();
  dlg.scrollTop = 0;
}
$("#dlg-close").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => viewer.replaceChildren());

// Filtres
select.addEventListener("change", render);
featuredBox.addEventListener("change", render);
resetBtn.addEventListener("click", () => { select.value = ""; featuredBox.checked = false; render(); });

render();
if (location.hash.startsWith("#")) { const id = location.hash.slice(1); if (PROJECTS.some(p => p.id === id)) openProject(id); }
