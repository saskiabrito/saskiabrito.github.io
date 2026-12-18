const PROJECTS = [
  {
    id: "sistema-uees",
    title: "Sistema de Solicitudes Estudiantiles UEES",
    category: "web",
    categoryLabel: "Web & Backend",
    role: "Equipo · Grupo 4",
    status: "Completado",
    date: "2026-11-26",
    commits: 49,
    prs: "47/47 PRs",
    summary:
      "Plataforma Laravel para gestionar 20 trámites académicos UEES con flujo de aprobación de Consejo y chatbot conectado por HTTP a un motor de reglas en SWI-Prolog.",
    tech: ["PHP 8.2", "Laravel 12", "SWI-Prolog", "PostgreSQL", "Tailwind CSS"],
    folderUrl: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Sistema%20de%20Solicitudes%20Estudiantiles%20UEES/index.html",
    image: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Sistema%20de%20Solicitudes%20Estudiantiles%20UEES/docs/screenshots/main.png",
    repoUrl: "https://github.com/sandbox-lab-david/proyecto-integrador",
    features: [
      "Administración académica, importación SIAC desde Excel y portal estudiantil de 4 pasos.",
      "Revisión de facultad, agenda de Consejo en Word y control de estados.",
      "Aporte en Grupo 4: puente HTTP seguro entre Laravel y SWI-Prolog (servidor, clave de acceso, límites y pruebas)."
    ],
    commands: `git clone https://github.com/sandbox-lab-david/proyecto-integrador.git
cd proyecto-integrador && git checkout develop
composer install && npm install
cp .env.example .env && php artisan key:generate
php artisan migrate:fresh --seed && composer run dev`,
    learning:
      "Integración multiparadigma entre Laravel (POO) y Prolog (programación lógica) mediante contratos HTTP/JSON y 72 suites de prueba."
  },
  {
    id: "pocketquest",
    title: "PocketQuest (Juego 2D en Unity)",
    category: "games",
    categoryLabel: "Videojuegos",
    role: "Equipo · 2 integrantes",
    status: "Completado",
    date: "2026-12-15",
    commits: 44,
    prs: "1/1 PR",
    summary:
      "Juego de plataformas 2D con dos niveles conectados, sistema de reliquias, enemigos con máquina de estados, inventario con LINQ y persistencia en JSON.",
    tech: ["C#", "Unity 6", "LINQ", "JSON", "Eventos"],
    folderUrl: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/PocketQuest%20Juego%202D/index.html",
    image: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/PocketQuest%20Juego%202D/docs/screenshots/main.png",
    repoUrl: "https://github.com/saskiabrito/PROYECTO-PARCIAL-LENGUAJES",
    features: [
      "Núcleo común con GameManager persistente, HUD reactivo e interfaz compartida IRecolectable.",
      "Nivel 2 (Estudiante B): combate con disparos, 3 reliquias, 2 palancas/placas con corrutinas.",
      "Consultas LINQ en InventoryRegistry y guardado/carga segura en savegame.json con manejo de excepciones."
    ],
    commands: `git clone https://github.com/saskiabrito/PROYECTO-PARCIAL-LENGUAJES.git
# Abrir en Unity Hub (Unity 6000.6.9f1)
# Cargar Assets/Scenes/MenuPrincipal.unity y presionar Play`,
    learning:
      "Diseño modular orientado a objetos en C#, trabajo paralelo por ramas (ESTUDIANTE-A / ESTUDIANTE-B) e integración vía Pull Request."
  },
  {
    id: "android-sqlite",
    title: "CRUD Android con SQLite",
    category: "mobile",
    categoryLabel: "Móvil",
    role: "Individual",
    status: "Completado",
    date: "2026-11-12",
    commits: 2,
    prs: "0/0 PRs",
    summary:
      "Aplicación Android nativa en Java con persistencia local en SQLite, operaciones CRUD completas y renderizado dinámico de registros en tabla.",
    tech: ["Java 11", "Android SDK", "SQLite", "Gradle KTS"],
    folderUrl: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/CRUD%20Android%20con%20SQLite/index.html",
    image: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/CRUD%20Android%20con%20SQLite/docs/screenshots/main.png",
    repoUrl: "https://github.com/saskiabrito/ANDROIDPROYECTO",
    features: [
      "Contrato de esquema (FeeReaderContract) y gestor SQLiteOpenHelper (FeeReaderDbHelper).",
      "Alta, búsqueda por ID, actualización y eliminación en MainActivity con consultas parametrizadas.",
      "Vista Listado con componente reutilizable DynamicTable y filas con colores alternados."
    ],
    commands: `git clone https://github.com/saskiabrito/ANDROIDPROYECTO.git
cd ANDROIDPROYECTO
./gradlew assembleDebug`,
    learning:
      "Ciclo de vida de actividades en Android, separación de capa de datos y manejo seguro de cursores con try-with-resources."
  },
  {
    id: "laravel-ejemploseg",
    title: "Ejercicio Laravel (Personas e Intereses)",
    category: "web",
    categoryLabel: "Web & Backend",
    role: "Individual",
    status: "Completado",
    date: "2026-10-01",
    commits: 4,
    prs: "0/0 PRs",
    summary:
      "Aplicación web MVC en Laravel 12 con autenticación de usuarios (Fortify), rutas protegidas, dashboard de métricas y relación muchos-a-muchos en Eloquent.",
    tech: ["PHP 8.2", "Laravel 12", "Fortify", "Eloquent", "Blade"],
    folderUrl: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Ejercicio%20Laravel/index.html",
    image: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Ejercicio%20Laravel/docs/screenshots/main.png",
    repoUrl: "https://github.com/saskiabrito/EjemploSeg",
    features: [
      "Autenticación, registro y soporte de doble factor mediante Laravel Fortify.",
      "Relación belongsToMany entre Persona e Interes con tabla pivote interes_persona.",
      "DashboardController con conteos globales y listado de usuarios bajo middleware auth."
    ],
    commands: `git clone https://github.com/saskiabrito/EjemploSeg.git
cd EjemploSeg && composer install && npm install
cp .env.example .env && php artisan key:generate
php artisan migrate && npm run build && php artisan serve`,
    learning:
      "Arquitectura MVC, migraciones relacionales, validación del servidor y protección de rutas autenticadas."
  },
  {
    id: "unity-2d",
    title: "Juego 2D en Unity",
    category: "games",
    categoryLabel: "Videojuegos",
    role: "Equipo · 2 integrantes",
    status: "Completado",
    date: "2026-12-05",
    commits: 5,
    prs: "0/0 PRs",
    summary:
      "Plataformas 2D en Unity 6 URP con movimiento, escaleras, zonas de agua, enemigos patrullando, sistema de corazones e interfaz de Victoria/Game Over.",
    tech: ["C#", "Unity 6", "URP 2D", "TextMeshPro"],
    folderUrl: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Juego%202D%20en%20Unity/index.html",
    image: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Juego%202D%20en%20Unity/docs/screenshots/main.png",
    repoUrl: "https://github.com/saskiabrito/My-project-1",
    features: [
      "Control 2D con salto, escaleras (Ladder), agua (Water) y cámara con límites (CameraFollow2D).",
      "Sistema de salud con invulnerabilidad temporal mediante corrutinas (Salud.cs).",
      "Enemigos con patrullaje (EnemyPatrol), coleccionables, meta y paneles de resultado."
    ],
    commands: `git clone https://github.com/saskiabrito/My-project-1.git
# Abrir en Unity Hub (Unity 6000.6.10f1)
# Cargar Assets/Scenes/SampleScene.unity y presionar Play`,
    learning:
      "Programación basada en componentes, triggers/colisiones 2D y corrutinas para retroalimentación visual."
  },
  {
    id: "unity-3d",
    title: "Juego 3D en Unity",
    category: "games",
    categoryLabel: "Videojuegos",
    role: "Individual",
    status: "Completado",
    date: "2026-12-10",
    commits: 3,
    prs: "0/0 PRs",
    summary:
      "Juego 3D de conducción en carretera infinita con dificultad progresiva, generación dinámica de obstáculos físicos y récord persistente en PlayerPrefs.",
    tech: ["C#", "Unity 6", "URP 3D", "PlayerPrefs"],
    folderUrl: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Juego%203D%20en%20Unity/index.html",
    image: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Juego%203D%20en%20Unity/docs/screenshots/main.png",
    repoUrl: "https://github.com/saskiabrito/My-project-3D",
    features: [
      "Conducción manual con incremento de velocidad según distancia y detección de volcadura (>65°).",
      "Carretera infinita (InfiniteRoad), spawner progresivo y limpieza de obstáculos detrás del jugador.",
      "Cálculo de metros recorridos y persistencia de récord máximo con PlayerPrefs."
    ],
    commands: `git clone https://github.com/saskiabrito/My-project-3D.git
# Abrir en Unity Hub (Unity 6000.6.10f1)
# Cargar Assets/Scenes/Prototype 1.unity y presionar Play`,
    learning:
      "Físicas 3D con Rigidbody, instanciación/destrucción controlada de prefabs y persistencia local ligera."
  },
  {
    id: "prolog-integrador",
    title: "Ejercicio Integrador Prolog",
    category: "logic",
    categoryLabel: "Lógica",
    role: "Individual",
    status: "Completado",
    date: "2026-09-15",
    commits: 2,
    prs: "0/0 PRs",
    summary:
      "Base de conocimiento RPG en SWI-Prolog con hechos de personajes, misiones e inventarios, reglas recursivas y generación de reportes narrativos.",
    tech: ["SWI-Prolog", "Programación Lógica", "Recursividad"],
    folderUrl: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Ejercicio%20Integrador%20Prolog/index.html",
    image: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Ejercicio%20Integrador%20Prolog/docs/screenshots/main.png",
    repoUrl: "https://github.com/saskiabrito/ACTVIDADES-08-09-26",
    features: [
      "Modelado declarativo de personajes, misiones, armas e inventarios.",
      "Reglas recursivas para XP acumulada, daño acumulado y factorial.",
      "Consultas sobre listas (member/2, append/3) y composición de texto (atomic_list_concat/3)."
    ],
    commands: `git clone https://github.com/saskiabrito/ACTVIDADES-08-09-26.git
cd ACTVIDADES-08-09-26
swipl -s commit1.pl`,
    learning:
      "Unificación, backtracking, diferencia entre igualdad aritmética (=:=), estructural (==) y asignación evaluada (is)."
  },
  {
    id: "comparativa-lenguajes",
    title: "Comparativa de Lenguajes (C++ vs Python)",
    category: "logic",
    categoryLabel: "Fundamentos",
    role: "Individual",
    status: "Completado",
    date: "2026-09-03",
    commits: 1,
    prs: "0/0 PRs",
    summary:
      "Taller comparativo de algoritmos equivalentes en C++ y Python 3 midiendo tiempos de ejecución con ctime/chrono y time/perf_counter.",
    tech: ["C++", "Python 3", "STL chrono", "Benchmarking"],
    folderUrl: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Comparativa%20de%20lenguajes/index.html",
    image: "./2026-1%20-%20Lenguajes%20de%20Programaci%C3%B3n/Comparativa%20de%20lenguajes/docs/screenshots/main.png",
    repoUrl: "https://github.com/saskiabrito/TALLER1",
    features: [
      "4 pares equivalentes de programas (1, 2, 3 y act) en C++ y Python.",
      "Cálculo de promedios, conteo aleatorio de pares/impares y análisis de 25 sucursales.",
      "Medición de tiempo con std::chrono::high_resolution_clock y time.perf_counter()."
    ],
    commands: `git clone https://github.com/saskiabrito/TALLER1.git
cd TALLER1
g++ 1.cpp -o ejercicio1 && ./ejercicio1
python 1.py`,
    learning:
      "Contraste práctico entre compilación estática y ejecución interpretada dinámica en sintaxis y medición temporal."
  }
];

const grid = document.getElementById("projectsGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("projectSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const themeToggle = document.getElementById("themeToggle");

let currentFilter = "all";
let currentQuery = "";

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderProjects() {
  const filtered = PROJECTS.filter((p) => {
    const matchesCategory = currentFilter === "all" || p.category === currentFilter;
    const q = currentQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card">
        <div class="project-card__media">
          <img src="${p.image}" alt="Captura de ${escapeHtml(p.title)}" loading="lazy" />
          <div class="project-card__badges">
            <span class="badge">${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.role)}</span>
            <span class="badge badge--status">${escapeHtml(p.status)}</span>
          </div>
        </div>

        <div class="project-card__body">
          <h3 class="project-card__title">${escapeHtml(p.title)}</h3>
          <p class="project-card__summary">${escapeHtml(p.summary)}</p>

          <div class="chips">
            ${p.tech.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
          </div>

          <div class="project-card__meta">
            <span>${p.commits} commit${p.commits === 1 ? "" : "s"} · ${escapeHtml(p.prs)}</span>
            <span>${escapeHtml(p.date)}</span>
          </div>

          <div class="project-card__actions">
            <button type="button" class="action-link action-link--primary" data-open-id="${p.id}">
              Detalles
            </button>
            <a class="action-link" href="${p.folderUrl}">
              Ficha
            </a>
            <a class="action-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  emptyState.hidden = filtered.length > 0;
}

function openModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  modalBody.innerHTML = `
    <span class="eyebrow">${escapeHtml(project.categoryLabel)} · ${escapeHtml(project.role)}</span>
    <h2 id="modalTitle">${escapeHtml(project.title)}</h2>
    <img class="modal__img" src="${project.image}" alt="Captura de ${escapeHtml(project.title)}" />
    <p class="project-card__summary">${escapeHtml(project.summary)}</p>

    <div class="chips">
      ${project.tech.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
    </div>

    <div class="modal__section">
      <h4>Funcionalidades principales</h4>
      <ul class="modal__list">
        ${project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
      </ul>
    </div>

    <div class="modal__section">
      <h4>Ejecución</h4>
      <pre class="modal__code"><code>${escapeHtml(project.commands)}</code></pre>
    </div>

    <div class="modal__section">
      <h4>Aprendizaje clave</h4>
      <p class="project-card__summary">${escapeHtml(project.learning)}</p>
    </div>

    <div class="modal__footer">
      <a class="btn btn--primary btn--sm" href="${project.folderUrl}">
        Abrir Ficha Completa
      </a>
      <a class="btn btn--outline btn--sm" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">
        Ver Repositorio en GitHub ↗
      </a>
    </div>
  `;

  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    currentFilter = btn.dataset.filter;
    renderProjects();
  });
});

searchInput.addEventListener("input", (e) => {
  currentQuery = e.target.value;
  renderProjects();
});

grid.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open-id]");
  if (trigger) {
    openModal(trigger.dataset.openId);
  }
});

modal.addEventListener("click", (e) => {
  if (e.target.hasAttribute("data-close-modal")) {
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  const initial = saved === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", initial);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
});

initTheme();
renderProjects();
