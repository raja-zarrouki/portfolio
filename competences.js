/* =====================================================================
   COMPÉTENCES : modifiez ce tableau (domaines, technologies, niveaux).
   - level : pourcentage affiché (0 à 100). À AJUSTER selon votre vrai niveau.
   - logo  : nom du fichier dans assets/tech/ (sans .svg)
   - color : couleur de la barre de la technologie
   Mettez SHOW_LEVELS = false pour masquer les pourcentages et les barres.
   ===================================================================== */
const SHOW_LEVELS = true;

const SKILL_GROUPS = [
  { title: "Frontend et mobile", color: "#d946ef", icon: "monitor", skills: [
    { name: "Flutter", logo: "flutter", level: 85, color: "#42a5f5" },
    { name: "Dart", logo: "dart", level: 80, color: "#0175c2" },
    { name: "Angular", logo: "angular", level: 65, color: "#dd0031" },
    { name: "React / React Native", logo: "react", level: 60, color: "#38bdf8" },
    { name: "Next.js", logo: "nextjs", level: 65, color: "#111827" },
    { name: "Figma", logo: "figma", level: 70, color: "#a259ff" }
  ]},
  { title: "Backend et API", color: "#64748b", icon: "server", skills: [
    { name: "NestJS", logo: "nestjs", level: 80, color: "#e0234e" },
    { name: "FastAPI", logo: "fastapi", level: 80, color: "#009688" },
    { name: "Django", logo: "django", level: 65, color: "#0c4b33" },
    { name: "Node.js", logo: "nodejs", level: 75, color: "#339933" },
    { name: "Swagger", logo: "swagger", level: 80, color: "#85ea2d" },
    { name: "Postman", logo: "postman", level: 75, color: "#ff6c37" }
  ]},
  { title: "Intelligence artificielle", color: "#0ea5e9", icon: "cpu", skills: [
    { name: "Python", logo: "python", level: 85, color: "#b5b43c" },
    { name: "TensorFlow", logo: "tensorflow", level: 70, color: "#e68a00" },
    { name: "Keras", logo: "keras", level: 70, color: "#d00000" },
    { name: "PyTorch", logo: "pytorch", level: 60, color: "#ee4c2c" },
    { name: "Scikit-learn", logo: "scikitlearn", level: 75, color: "#f7931e" },
    { name: "OpenCV", logo: "opencv", level: 65, color: "#5c3ee8" },
    { name: "Pandas", logo: "pandas", level: 80, color: "#4b3fa0" },
    { name: "LangChain", logo: "langchain", level: 65, color: "#1c8a6e" }
  ]},
  { title: "IoT et temps réel", color: "#16a34a", icon: "wifi", skills: [
    { name: "MQTT", logo: "mqtt", level: 85, color: "#a21caf" },
    { name: "ESP32", logo: "espressif", level: 80, color: "#e7352c" },
    { name: "Arduino", logo: "arduino", level: 75, color: "#00979d" },
    { name: "Raspberry Pi", logo: "raspberrypi", level: 70, color: "#c51a4a" },
    { name: "Node-RED", logo: "nodered", level: 70, color: "#8f0000" }
  ]},
  { title: "Bases de données", color: "#2563eb", icon: "database", skills: [
    { name: "PostgreSQL", logo: "postgresql", level: 75, color: "#336791" },
    { name: "MySQL", logo: "mysql", level: 75, color: "#00758f" },
    { name: "MongoDB", logo: "mongodb", level: 80, color: "#47a248" },
    { name: "Firebase", logo: "firebase", level: 80, color: "#f5a800" }
  ]},
  { title: "DevOps et outils", color: "#7c3aed", icon: "infinity", skills: [
    { name: "Docker", logo: "docker", level: 70, color: "#2496ed" },
    { name: "Git", logo: "git", level: 85, color: "#f05032" },
    { name: "GitHub Actions", logo: "githubactions", level: 70, color: "#2088ff" },
    { name: "GitLab", logo: "gitlab", level: 75, color: "#fc6d26" },
    { name: "Linux", logo: "linux", level: 65, color: "#475569" },
    { name: "Jira", logo: "jira", level: 70, color: "#0052cc" }
  ]}
];

/* ============================ Code (inutile de modifier) ============================ */
(() => {
  const track = document.getElementById("sk-track");
  if (!track) return;
  const prev = document.querySelector(".sk-arrow.prev"), next = document.querySelector(".sk-arrow.next");
  const ICONS = {
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
    server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
    cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    infinity: '<path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"/>'
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  track.innerHTML = SKILL_GROUPS.map(g => `
    <article class="sk-card" style="--c:${g.color}">
      <header class="sk-head">
        <span class="sk-ico"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[g.icon] || ""}</svg></span>
        <div><h3>${esc(g.title)}</h3><p>${g.skills.length} compétences</p></div>
      </header>
      <ul class="sk-list">${g.skills.map(s => `
        <li>
          <span class="sk-logo"><img src="assets/tech/${esc(s.logo)}.svg" alt="" width="24" height="24" loading="lazy"></span>
          <div class="sk-info">
            <div class="sk-row"><span>${esc(s.name)}</span>${SHOW_LEVELS ? `<b>${s.level}%</b>` : ""}</div>
            ${SHOW_LEVELS ? `<div class="sk-bar" role="img" aria-label="${esc(s.name)} : ${s.level} %"><i style="--w:${s.level}%;--b:${s.color}"></i></div>` : ""}
          </div>
        </li>`).join("")}
      </ul>
    </article>`).join("");

  // Animation des barres à l'apparition
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) track.classList.add("in");
  else new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { track.classList.add("in"); o.disconnect(); } }), { threshold: .2 }).observe(track);

  // Flèches
  const step = () => { const c = track.querySelector(".sk-card"); return c ? c.getBoundingClientRect().width + 22 : 400; };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max;
  };
  prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }));
  next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }));
  track.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();
