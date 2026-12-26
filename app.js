import {
  ORG_INFO,
  PROJECTS,
  VIDEO_PILLARS,
  WEEKLY_SCHEDULE,
  VIDEO_SCRIPTS,
  DEFAULT_PIPELINE,
  PIPELINE_STATUSES,
  RECORDING_CHECKLIST,
  DEFAULT_ADOPTION_PETS,
  ADOPTION_STEPS,
  ADOPTION_CHECKLIST,
  ARAGUA_ROUTES,
  ROUTE_PREP_CHECKLIST,
  EDUCATION_PROGRAMS,
} from './data.js';

const STORAGE_KEY = 'nevado_aragua_portal_v1';

const defaultState = {
  pipeline: DEFAULT_PIPELINE,
  checks: {},
  pets: DEFAULT_ADOPTION_PETS,
  selectedScriptId: VIDEO_SCRIPTS[0].id,
  activeTabs: {
    videos: 'guiones',
    adopcion: 'fichas',
  },
  petFilters: {
    species: 'Todos',
    age: 'Todas',
  },
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      activeTabs: { ...defaultState.activeTabs, ...(parsed.activeTabs || {}) },
      petFilters: { ...defaultState.petFilters, ...(parsed.petFilters || {}) },
      checks: { ...(parsed.checks || {}) },
      pipeline: Array.isArray(parsed.pipeline) && parsed.pipeline.length ? parsed.pipeline : structuredClone(DEFAULT_PIPELINE),
      pets: Array.isArray(parsed.pets) && parsed.pets.length ? parsed.pets : structuredClone(DEFAULT_ADOPTION_PETS),
    };
  } catch {
    return structuredClone(defaultState);
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignora errores de cuota en navegadores restringidos.
  }
}

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(message) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  region.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 2400);
}

async function copyText(text, label = 'Texto copiado') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(label);
  }
}

function getRoute() {
  const hash = (window.location.hash || '#/').replace(/^#/, '');
  const clean = hash.split('?')[0].replace(/^\//, '').toLowerCase();
  if (['videos', 'adopcion', 'rutas', 'educacion'].includes(clean)) return clean;
  return 'home';
}

function computeProgress(projectId) {
  if (projectId === 'videos') {
    const recDone = RECORDING_CHECKLIST.filter((i) => state.checks[i.id]).length;
    const readyOrPub = state.pipeline.filter((v) => v.status !== 'Idea').length;
    const total = RECORDING_CHECKLIST.length + state.pipeline.length;
    return { pct: total ? Math.round(((recDone + readyOrPub) / total) * 100) : 0, label: `${readyOrPub}/${state.pipeline.length} videos avanzados` };
  }
  if (projectId === 'adopcion') {
    const done = ADOPTION_CHECKLIST.filter((i) => state.checks[i.id]).length;
    return { pct: Math.round((done / ADOPTION_CHECKLIST.length) * 100), label: `${state.pets.length} fichas cargadas` };
  }
  if (projectId === 'rutas') {
    const done = ROUTE_PREP_CHECKLIST.filter((i) => state.checks[i.id]).length;
    return { pct: Math.round((done / ROUTE_PREP_CHECKLIST.length) * 100), label: `${ARAGUA_ROUTES.length} rutas activas` };
  }
  return { pct: 100, label: `${EDUCATION_PROGRAMS.length} programas base` };
}

function renderChecklistHtml(items) {
  return `
    <ul class="checklist">
      ${items
        .map((item) => {
          const checked = Boolean(state.checks[item.id]);
          return `
            <li>
              <label class="check-item ${checked ? 'done' : ''}">
                <input type="checkbox" data-check-id="${escapeHtml(item.id)}" ${checked ? 'checked' : ''} />
                <span class="check-item-text">
                  <strong>${escapeHtml(item.title)}</strong>
                  <span>${escapeHtml(item.desc)}</span>
                </span>
              </label>
            </li>`;
        })
        .join('')}
    </ul>`;
}

function renderHome() {
  const readyVideos = state.pipeline.filter((v) => v.status === 'Guion listo' || v.status === 'En grabación' || v.status === 'En edición' || v.status === 'Publicado').length;
  return `
    <div class="view">
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <p class="hero-eyebrow">${escapeHtml(ORG_INFO.name)} · ${escapeHtml(ORG_INFO.handle)}</p>
            <h1>Nuestros proyectos, organizados en un solo lugar.</h1>
            <p class="hero-lead">
              Un espacio claro para planificar los videos de <strong>${escapeHtml(ORG_INFO.handle)}</strong>,
              coordinar el programa de adopción responsable y mantener al día las rutas comunitarias en Aragua.
            </p>
            <div class="hero-actions">
              <a href="#/videos" class="btn btn-primary" id="hero-open-videos">Abrir proyecto de Videos</a>
              <a href="#/adopcion" class="btn btn-secondary" id="hero-open-adopcion">Ver Adopción Responsable</a>
            </div>
            <div class="hero-stats">
              <div class="stat-item">
                <strong>${PROJECTS.length}</strong>
                <span>Proyectos estructurados</span>
              </div>
              <div class="stat-item">
                <strong>${VIDEO_SCRIPTS.length}</strong>
                <span>Guiones listos para grabar</span>
              </div>
              <div class="stat-item">
                <strong>${readyVideos}/${state.pipeline.length}</strong>
                <span>Videos en marcha</span>
              </div>
            </div>
          </div>

          <div class="hero-media">
            <img src="./assets/hero-nevado.jpg" alt="Voluntarios cuidando con cariño a un perro y un gato rescatados frente a las montañas verdes de Aragua" />
            <div class="hero-caption">
              <div>
                <strong>«${escapeHtml(ORG_INFO.slogan)}»</strong>
                <span>${ORG_INFO.values.join(' · ')}</span>
              </div>
              <span class="tag tag-green">Aragua</span>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="proyectos">
        <div class="container">
          <div class="section-header">
            <div>
              <p class="section-eyebrow">Portafolio</p>
              <h2>Elige un proyecto para entrar</h2>
              <p class="section-subtitle">
                Cada tarjeta abre una sección dedicada con sus pasos, herramientas, guiones y seguimiento. Podemos ir sumando nuevos proyectos cuando lo necesites.
              </p>
            </div>
          </div>

          <div class="projects-grid">
            ${PROJECTS.map((project) => {
              const prog = computeProgress(project.id);
              return `
                <article class="project-card" id="card-${escapeHtml(project.id)}">
                  <div class="project-card-media">
                    <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" loading="lazy" />
                  </div>
                  <div class="project-card-body">
                    <div class="card-meta-row">
                      <span class="tag tag-${escapeHtml(project.tagTone)}">${escapeHtml(project.shortTag)}</span>
                      <span class="text-muted">${escapeHtml(project.status)}</span>
                    </div>
                    <h3>${escapeHtml(project.title)}</h3>
                    <p>${escapeHtml(project.summary)}</p>
                    <ul class="project-card-highlights">
                      ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                    </ul>
                    <div class="project-card-footer">
                      <div class="progress-inline">
                        <div class="progress-bar" aria-hidden="true">
                          <div class="progress-fill" style="width:${prog.pct}%"></div>
                        </div>
                        <span>${escapeHtml(prog.label)}</span>
                      </div>
                      <a href="${escapeHtml(project.route)}" class="btn btn-primary btn-sm" id="enter-${escapeHtml(project.id)}">${escapeHtml(project.ctaLabel)}</a>
                    </div>
                  </div>
                </article>`;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <div class="section-header">
            <div>
              <p class="section-eyebrow">Identidad oficial</p>
              <h2>Los 5 vértices que guían nuestro trabajo</h2>
              <p class="section-subtitle">
                Inspirados en Nevado, el perro mucuchíes que acompañó al Libertador Simón Bolívar, cada proyecto y video responde a estas cinco líneas de acción de Misión Nevado.
              </p>
            </div>
            <a href="${ORG_INFO.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Sitio oficial</a>
          </div>

          <div class="vertices-grid">
            ${ORG_INFO.vertices
              .map(
                (v) => `
                <article class="vertex-card">
                  <span class="vertex-num">VÉRTICE ${escapeHtml(v.num)}</span>
                  <h3>${escapeHtml(v.title)}</h3>
                  <p>${escapeHtml(v.desc)}</p>
                </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <p class="section-eyebrow">Metodología</p>
              <h2>Cómo avanzamos en cada proyecto</h2>
            </div>
          </div>

          <div class="workflow-row">
            <div class="workflow-step">
              <div class="workflow-step-num">1</div>
              <h3>Planificar aquí</h3>
              <p>Definimos el objetivo, guion o protocolo antes de salir a jornada para ahorrar tiempo.</p>
            </div>
            <div class="workflow-step">
              <div class="workflow-step-num">2</div>
              <h3>Ejecutar en Aragua</h3>
              <p>Grabamos tomas breves (5–8 s) durante las rutas fijas sin interrumpir la atención veterinaria.</p>
            </div>
            <div class="workflow-step">
              <div class="workflow-step-num">3</div>
              <h3>Publicar con propósito</h3>
              <p>Usamos los copies y hashtags listos para informar, educar y conseguir adopciones reales.</p>
            </div>
            <div class="workflow-step">
              <div class="workflow-step-num">4</div>
              <h3>Medir y repetir</h3>
              <p>Marcamos el progreso, guardamos los resultados y replicamos los formatos que más ayudan.</p>
            </div>
          </div>
        </div>
      </section>
    </div>`;
}

function renderVideosProject() {
  const tab = state.activeTabs.videos || 'guiones';
  const script = VIDEO_SCRIPTS.find((s) => s.id === state.selectedScriptId) || VIDEO_SCRIPTS[0];
  const recDone = RECORDING_CHECKLIST.filter((i) => state.checks[i.id]).length;

  let bodyHtml = '';

  if (tab === 'estrategia') {
    bodyHtml = `
      <div class="panel-header">
        <div>
          <h2>Pilares de contenido para @nevadoaragua</h2>
          <p class="text-muted">Rotación equilibrada para crecer con utilidad real, emoción y adopciones.</p>
        </div>
      </div>
      <div class="grid-2">
        ${VIDEO_PILLARS.map(
          (p) => `
          <article class="pillar-card">
            <div class="card-meta-row">
              <span class="pillar-pct">${escapeHtml(p.pct)}</span>
              <span class="tag tag-green">${escapeHtml(p.vertice)}</span>
            </div>
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.desc)}</p>
            <div class="pillar-example">${escapeHtml(p.example)}</div>
          </article>`
        ).join('')}
      </div>

      <div class="panel mt-24">
        <h3>Fórmula ganadora para cada Reel (20–40 segundos)</h3>
        <div class="grid-3 mt-16">
          <div>
            <span class="tag tag-accent mb-16">0 – 3 segundos</span>
            <h4>Gancho claro</h4>
            <p class="text-muted">Frase directa + imagen fuerte + texto grande en portada para detener el scroll.</p>
          </div>
          <div>
            <span class="tag tag-green mb-16">3 – 30 segundos</span>
            <h4>Desarrollo ágil</h4>
            <p class="text-muted">Cambios de plano cada 2–3 s, datos concretos de Aragua y subtítulos legibles.</p>
          </div>
          <div>
            <span class="tag tag-gold mb-16">Últimos 5 segundos</span>
            <h4>Una sola acción</h4>
            <p class="text-muted">Guardar el horario, comentar ADOPTAR o compartir con un vecino del sector.</p>
          </div>
        </div>
      </div>`;
  } else if (tab === 'guiones') {
    bodyHtml = `
      <div class="scripts-layout">
        <aside class="script-list" aria-label="Lista de guiones">
          ${VIDEO_SCRIPTS.map(
            (s) => `
            <button type="button" class="script-list-item ${s.id === script.id ? 'active' : ''}" data-script-id="${escapeHtml(s.id)}">
              <span class="tag tag-green">${escapeHtml(s.pillar)}</span>
              <strong>${escapeHtml(s.title)}</strong>
              <span class="meta">${escapeHtml(s.duration)} · ${escapeHtml(s.goal)}</span>
            </button>`
          ).join('')}
        </aside>

        <article class="script-detail">
          <div class="card-meta-row" style="flex-wrap:wrap">
            <span class="tag tag-accent">${escapeHtml(script.pillar)}</span>
            <button type="button" class="btn btn-primary btn-sm" id="copy-full-script-btn">Copiar guion completo</button>
          </div>
          <h3>${escapeHtml(script.title)}</h3>
          <div class="script-meta-strip">
            <span><strong>Duración:</strong> ${escapeHtml(script.duration)}</span>
            <span><strong>Formato:</strong> ${escapeHtml(script.format)}</span>
            <span><strong>Portada:</strong> «${escapeHtml(script.coverText)}»</span>
            <span><strong>Audio:</strong> ${escapeHtml(script.music)}</span>
          </div>

          <div class="script-table-wrap">
            <table class="script-table">
              <thead>
                <tr>
                  <th>Tiempo</th>
                  <th>Toma / Video</th>
                  <th>Voz o audio</th>
                  <th>Texto en pantalla</th>
                </tr>
              </thead>
              <tbody>
                ${script.scenes
                  .map(
                    (sc) => `
                    <tr>
                      <td class="time-col">${escapeHtml(sc.time)}</td>
                      <td>${escapeHtml(sc.shot)}</td>
                      <td>${escapeHtml(sc.audio)}</td>
                      <td><strong>${escapeHtml(sc.overlay).replaceAll('\n', '<br />')}</strong></td>
                    </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>

          <div class="copy-box">
            <div class="copy-box-head">
              <span>Copy listo para Instagram</span>
              <button type="button" class="btn btn-secondary btn-xs" id="copy-caption-btn">Copiar copy</button>
            </div>
            <pre>${escapeHtml(script.caption)}</pre>
          </div>

          <div class="copy-box">
            <div class="copy-box-head">
              <span>Hashtags locales de Aragua</span>
              <button type="button" class="btn btn-secondary btn-xs" id="copy-hashtags-btn">Copiar hashtags</button>
            </div>
            <pre>${escapeHtml(script.hashtags)}</pre>
          </div>
        </article>
      </div>`;
  } else if (tab === 'calendario') {
    bodyHtml = `
      <div class="panel-header">
        <div>
          <h2>Programación semanal recomendada</h2>
          <p class="text-muted">Ritmo realista para sostener constancia: 3 Reels semanales + historias de servicio y comunidad.</p>
        </div>
      </div>
      <div class="schedule-list">
        ${WEEKLY_SCHEDULE.map(
          (d) => `
          <article class="day-card">
            <div class="day-card-head">
              <span class="day-name">${escapeHtml(d.day)}</span>
              <span class="tag tag-${d.format.startsWith('Reel') ? 'accent' : 'green'}">${escapeHtml(d.format)}</span>
            </div>
            <span class="day-time">${escapeHtml(d.time)} · ${escapeHtml(d.pillar)}</span>
            <h4>${escapeHtml(d.title)}</h4>
            <p>${escapeHtml(d.desc)}</p>
          </article>`
        ).join('')}
      </div>`;
  } else {
    bodyHtml = `
      <div class="pipeline-controls">
        <div>
          <h2>Tablero de producción</h2>
          <p class="text-muted">Cambia el estado de cada video o agrega nuevas ideas. Todo se guarda automáticamente.</p>
        </div>
        <button type="button" class="btn btn-accent btn-sm" id="toggle-video-form-btn">+ Agregar idea de video</button>
      </div>

      <div class="panel mb-24" id="new-video-panel" hidden>
        <h3>Nueva idea de video</h3>
        <form id="new-video-form" class="mt-16">
          <div class="form-grid">
            <div class="field full">
              <label for="vid-title-input">Título o tema del video</label>
              <input id="vid-title-input" name="title" type="text" placeholder="Ej. Jornada de vacunación en Cagua" required />
            </div>
            <div class="field">
              <label for="vid-pillar-input">Pilar</label>
              <select id="vid-pillar-input" name="pillar">
                <option>Servicio</option>
                <option>Impacto real</option>
                <option>Adopción</option>
                <option>Educación</option>
              </select>
            </div>
            <div class="field">
              <label for="vid-day-input">Día objetivo</label>
              <input id="vid-day-input" name="day" type="text" placeholder="Ej. Jueves" value="Por definir" />
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-video-form-btn">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar idea</button>
          </div>
        </form>
      </div>

      <div class="pipeline-table-wrap mb-24">
        <table class="pipeline-table">
          <thead>
            <tr>
              <th>Video / Tema</th>
              <th>Pilar</th>
              <th>Día objetivo</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            ${state.pipeline
              .map(
                (v) => `
                <tr>
                  <td><strong>${escapeHtml(v.title)}</strong></td>
                  <td><span class="tag tag-neutral">${escapeHtml(v.pillar)}</span></td>
                  <td>${escapeHtml(v.day)}</td>
                  <td>
                    <select class="status-select" data-video-status="${escapeHtml(v.id)}" aria-label="Estado de ${escapeHtml(v.title)}">
                      ${PIPELINE_STATUSES.map((st) => `<option value="${escapeHtml(st)}" ${v.status === st ? 'selected' : ''}>${escapeHtml(st)}</option>`).join('')}
                    </select>
                  </td>
                  <td>
                    <button type="button" class="btn btn-ghost btn-xs" data-remove-video="${escapeHtml(v.id)}">Quitar</button>
                  </td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <h3>Checklist antes de grabar</h3>
            <p class="text-muted">${recDone} de ${RECORDING_CHECKLIST.length} puntos verificados</p>
          </div>
        </div>
        ${renderChecklistHtml(RECORDING_CHECKLIST)}
      </div>`;
  }

  return `
    <div class="view">
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">← Volver a Proyectos</a>
            <span>/</span>
            <span>Videos y Reels</span>
          </div>
          <div class="page-hero-grid">
            <div>
              <h1>Estrategia y Producción de Videos</h1>
              <p>Todo lo que necesitas para los Reels de <strong>${escapeHtml(ORG_INFO.handle)}</strong>: pilares ligados a Misión Nevado, guiones completos segundo a segundo, calendario semanal y seguimiento.</p>
              <div class="page-hero-meta">
                <span class="tag tag-accent">${VIDEO_SCRIPTS.length} guiones listos</span>
                <span class="tag tag-green">${state.pipeline.length} videos en lista</span>
                <span class="tag tag-neutral">Formato 9:16 vertical</span>
              </div>
            </div>
            <div class="page-hero-thumb">
              <img src="./assets/proyecto-videos.jpg" alt="Grabación de video vertical en una jornada comunitaria" />
            </div>
          </div>

          <div class="tabs-bar" role="tablist" aria-label="Secciones del proyecto de videos">
            <button type="button" role="tab" aria-selected="${tab === 'guiones' ? 'true' : 'false'}" class="tab-btn ${tab === 'guiones' ? 'active' : ''}" data-tab-group="videos" data-tab="guiones">Guiones listos</button>
            <button type="button" role="tab" aria-selected="${tab === 'estrategia' ? 'true' : 'false'}" class="tab-btn ${tab === 'estrategia' ? 'active' : ''}" data-tab-group="videos" data-tab="estrategia">Estrategia y pilares</button>
            <button type="button" role="tab" aria-selected="${tab === 'calendario' ? 'true' : 'false'}" class="tab-btn ${tab === 'calendario' ? 'active' : ''}" data-tab-group="videos" data-tab="calendario">Programación semanal</button>
            <button type="button" role="tab" aria-selected="${tab === 'produccion' ? 'true' : 'false'}" class="tab-btn ${tab === 'produccion' ? 'active' : ''}" data-tab-group="videos" data-tab="produccion">Producción y checklist</button>
          </div>
        </div>
      </section>

      <section class="tab-content">
        <div class="container">${bodyHtml}</div>
      </section>
    </div>`;
}

function renderAdoptionProject() {
  const tab = state.activeTabs.adopcion || 'fichas';
  const { species, age } = state.petFilters;
  const filteredPets = state.pets.filter((p) => {
    const matchSpecies = species === 'Todos' || p.species === species;
    const matchAge = age === 'Todas' || p.age === age;
    return matchSpecies && matchAge;
  });

  let bodyHtml = '';

  if (tab === 'fichas') {
    bodyHtml = `
      <div class="notice-banner" role="note">
        <strong>Nota:</strong> Las fichas marcadas como <em>Plantilla</em> son ejemplos editables para mostrar cómo funciona el programa. Agrega los casos reales rescatados por el equipo y copia el texto listo para publicar en Instagram.
      </div>

      <div class="filter-bar">
        <div class="filter-pills" role="group" aria-label="Filtrar por especie">
          ${['Todos', 'Perro', 'Gato']
            .map((sp) => `<button type="button" class="filter-pill ${species === sp ? 'active' : ''}" data-pet-species="${escapeHtml(sp)}">${escapeHtml(sp)}</button>`)
            .join('')}
          ${['Todas', 'Cachorro', 'Joven', 'Adulto']
            .map((ag) => `<button type="button" class="filter-pill ${age === ag ? 'active' : ''}" data-pet-age="${escapeHtml(ag)}">${escapeHtml(ag)}</button>`)
            .join('')}
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="toggle-pet-form-btn">+ Agregar ficha real</button>
      </div>

      <div class="panel mb-24" id="new-pet-panel" hidden>
        <h3>Nueva ficha de adopción</h3>
        <form id="new-pet-form" class="mt-16">
          <div class="form-grid">
            <div class="field">
              <label for="pet-name-input">Nombre del animal</label>
              <input id="pet-name-input" name="name" type="text" placeholder="Ej. Toby" required />
            </div>
            <div class="field">
              <label for="pet-species-input">Especie</label>
              <select id="pet-species-input" name="species">
                <option value="Perro">Perro</option>
                <option value="Gato">Gato</option>
              </select>
            </div>
            <div class="field">
              <label for="pet-age-input">Edad</label>
              <select id="pet-age-input" name="age">
                <option value="Cachorro">Cachorro</option>
                <option value="Joven">Joven</option>
                <option value="Adulto">Adulto</option>
              </select>
            </div>
            <div class="field">
              <label for="pet-gender-input">Sexo</label>
              <select id="pet-gender-input" name="gender">
                <option value="Macho">Macho</option>
                <option value="Hembra">Hembra</option>
              </select>
            </div>
            <div class="field">
              <label for="pet-location-input">Municipio / sector en Aragua</label>
              <input id="pet-location-input" name="location" type="text" placeholder="Ej. Cagua, Sucre" required />
            </div>
            <div class="field">
              <label for="pet-health-input">Estado de salud</label>
              <input id="pet-health-input" name="health" type="text" placeholder="Ej. Vacunado y desparasitado" />
            </div>
            <div class="field full">
              <label for="pet-personality-input">Personalidad</label>
              <input id="pet-personality-input" name="personality" type="text" placeholder="Ej. Juguetón, convive con niños y otros perros" />
            </div>
            <div class="field full">
              <label for="pet-story-input">Historia breve</label>
              <textarea id="pet-story-input" name="story" placeholder="Cuenta brevemente cómo fue rescatado y qué tipo de familia necesita."></textarea>
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-pet-form-btn">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar ficha</button>
          </div>
        </form>
      </div>

      ${
        filteredPets.length
          ? `<div class="grid-3">
              ${filteredPets
                .map(
                  (pet) => `
                  <article class="pet-card">
                    <div class="pet-card-head">
                      <div style="display:flex;align-items:center;gap:12px;">
                        <div class="pet-monogram ${pet.species === 'Gato' ? 'cat' : ''}" aria-hidden="true">${escapeHtml(pet.name.charAt(0).toUpperCase())}</div>
                        <div>
                          <h3>${escapeHtml(pet.name)}</h3>
                          <span class="text-muted">${escapeHtml(pet.location)}</span>
                        </div>
                      </div>
                      <span class="tag ${pet.isTemplate ? 'tag-gold' : 'tag-green'}">${pet.isTemplate ? 'Plantilla' : 'Real'}</span>
                    </div>
                    <div class="pet-traits">
                      <span class="tag tag-neutral">${escapeHtml(pet.species)}</span>
                      <span class="tag tag-neutral">${escapeHtml(pet.age)}</span>
                      <span class="tag tag-neutral">${escapeHtml(pet.gender)}</span>
                    </div>
                    <p>${escapeHtml(pet.story)}</p>
                    <p class="text-muted"><strong>Salud:</strong> ${escapeHtml(pet.health || 'En evaluación')}<br /><strong>Carácter:</strong> ${escapeHtml(pet.personality || 'Por completar')}</p>
                    <div class="pet-card-actions">
                      <button type="button" class="btn btn-primary btn-xs" data-copy-pet="${escapeHtml(pet.id)}">Copiar post IG</button>
                      <button type="button" class="btn btn-ghost btn-xs" data-remove-pet="${escapeHtml(pet.id)}">Eliminar</button>
                    </div>
                  </article>`
                )
                .join('')}
            </div>`
          : `<div class="panel"><p class="text-muted">No hay fichas que coincidan con ese filtro. Prueba cambiar especie o edad, o agrega una nueva ficha real.</p></div>`
      }`;
  } else if (tab === 'protocolo') {
    bodyHtml = `
      <div class="panel-header">
        <div>
          <h2>Protocolo de adopción responsable en 5 pasos</h2>
          <p class="text-muted">Flujo estandarizado para cuidar al animal y acompañar a cada familia adoptante.</p>
        </div>
      </div>
      <div class="grid-3">
        ${ADOPTION_STEPS.map(
          (st) => `
          <article class="workflow-step">
            <div class="workflow-step-num">${escapeHtml(st.step)}</div>
            <h3>${escapeHtml(st.title)}</h3>
            <p>${escapeHtml(st.desc)}</p>
          </article>`
        ).join('')}
      </div>`;
  } else {
    bodyHtml = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>Requisitos de adopción responsable</h2>
            <p class="text-muted">Úsalo como guía rápida en entrevistas por WhatsApp o DM.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="copy-adoption-req-btn">Copiar requisitos</button>
        </div>
        ${renderChecklistHtml(ADOPTION_CHECKLIST)}
      </div>`;
  }

  return `
    <div class="view">
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">← Volver a Proyectos</a>
            <span>/</span>
            <span>Adopción Responsable</span>
          </div>
          <div class="page-hero-grid">
            <div>
              <h1>Programa de Adopción Responsable</h1>
              <p>Organiza los casos rescatados en Aragua, genera publicaciones listas para <strong>${escapeHtml(ORG_INFO.handle)}</strong> y aplica un proceso seguro de entrevista y seguimiento.</p>
              <div class="page-hero-meta">
                <span class="tag tag-green">${state.pets.length} fichas activas</span>
                <span class="tag tag-neutral">Protocolo de 5 pasos</span>
              </div>
            </div>
            <div class="page-hero-thumb">
              <img src="./assets/proyecto-adopcion.jpg" alt="Cachorro y gatito listos para encontrar hogar" />
            </div>
          </div>

          <div class="tabs-bar" role="tablist" aria-label="Secciones del programa de adopción">
            <button type="button" role="tab" aria-selected="${tab === 'fichas' ? 'true' : 'false'}" class="tab-btn ${tab === 'fichas' ? 'active' : ''}" data-tab-group="adopcion" data-tab="fichas">Fichas y plantillas</button>
            <button type="button" role="tab" aria-selected="${tab === 'protocolo' ? 'true' : 'false'}" class="tab-btn ${tab === 'protocolo' ? 'active' : ''}" data-tab-group="adopcion" data-tab="protocolo">Protocolo (5 pasos)</button>
            <button type="button" role="tab" aria-selected="${tab === 'requisitos' ? 'true' : 'false'}" class="tab-btn ${tab === 'requisitos' ? 'active' : ''}" data-tab-group="adopcion" data-tab="requisitos">Requisitos y checklist</button>
          </div>
        </div>
      </section>

      <section class="tab-content">
        <div class="container">${bodyHtml}</div>
      </section>
    </div>`;
}

function renderRoutesProject() {
  const announcementText = `🐾 JORNADAS DE ATENCIÓN GRATUITA — MISIÓN NEVADO ARAGUA\n\n• Lunes: Base de Misiones Arsenal (Mario Briceño Iragorry)\n• Lunes: Francisco Linares Alcántara (al lado del ambulatorio Francisco de Miranda)\n• Martes y jueves desde las 9:00 a. m.: Comuna El Sol Nace por el Esequibo\n\nLleva a tu perro con correa y a tu gato en bolso o kennel seguro.\nConfirmación del día en Instagram: @nevadoaragua\nCoordinación Aragua: Francisco Mijares (${ORG_INFO.phone})`;

  return `
    <div class="view">
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">← Volver a Proyectos</a>
            <span>/</span>
            <span>Rutas y Jornadas</span>
          </div>
          <div class="page-hero-grid">
            <div>
              <h1>Rutas Fijas y Jornadas en Aragua</h1>
              <p>Puntos de atención reportados públicamente en Aragua, plantilla de difusión rápida y checklist operativo antes de cada salida.</p>
              <div class="page-hero-meta">
                <span class="tag tag-green">${ARAGUA_ROUTES.length} rutas documentadas</span>
                <span class="tag tag-neutral">Coordinador: ${escapeHtml(ORG_INFO.coordinator)} · ${escapeHtml(ORG_INFO.phone)}</span>
              </div>
            </div>
            <div class="page-hero-thumb">
              <img src="./assets/proyecto-rutas.jpg" alt="Atención veterinaria gratuita comunitaria" />
            </div>
          </div>
        </div>
      </section>

      <section class="tab-content">
        <div class="container">
          <div class="grid-3 mb-24">
            ${ARAGUA_ROUTES.map(
              (r) => `
              <article class="route-card">
                <span class="tag tag-green">${escapeHtml(r.municipality)}</span>
                <h3>${escapeHtml(r.place)}</h3>
                <div class="route-detail-row"><strong>Horario:</strong><span>${escapeHtml(r.schedule)}</span></div>
                <div class="route-detail-row"><strong>Servicios:</strong><span>${escapeHtml(r.services)}</span></div>
                <p class="text-muted">${escapeHtml(r.note)}</p>
              </article>`
            ).join('')}
          </div>

          <div class="grid-2">
            <div class="panel">
              <div class="panel-header">
                <h3>Anuncio listo para WhatsApp e Historias</h3>
                <button type="button" class="btn btn-primary btn-xs" id="copy-routes-announcement-btn">Copiar anuncio</button>
              </div>
              <div class="copy-box" style="margin-top:0">
                <pre>${escapeHtml(announcementText)}</pre>
              </div>
            </div>

            <div class="panel">
              <h3>Checklist antes y después de la jornada</h3>
              <p class="text-muted mb-16">Marca cada paso para no olvidar insumos ni las tomas del Reel resumen.</p>
              ${renderChecklistHtml(ROUTE_PREP_CHECKLIST)}
            </div>
          </div>
        </div>
      </section>
    </div>`;
}

function renderEducationProject() {
  return `
    <div class="view">
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">← Volver a Proyectos</a>
            <span>/</span>
            <span>Educación y Defensa</span>
          </div>
          <div class="page-hero-grid">
            <div>
              <h1>Educación, Formación y Defensa Animal</h1>
              <p>Las líneas permanentes de Misión Nevado transformadas en temas claros para talleres comunitarios, alianzas escolares y cápsulas de video.</p>
              <div class="page-hero-meta">
                <span class="tag tag-gold">${EDUCATION_PROGRAMS.length} programas oficiales</span>
                <span class="tag tag-green">Conciencia y cultura animalista</span>
              </div>
            </div>
            <div class="page-hero-thumb">
              <img src="./assets/proyecto-educacion.jpg" alt="Educación animalista con niños y jóvenes" />
            </div>
          </div>
        </div>
      </section>

      <section class="tab-content">
        <div class="container">
          <div class="grid-2 mb-24">
            ${EDUCATION_PROGRAMS.map(
              (prog) => `
              <article class="panel">
                <span class="tag tag-${escapeHtml(prog.tone)} mb-16">${escapeHtml(prog.tag)}</span>
                <h3>${escapeHtml(prog.title)}</h3>
                <p class="text-muted mt-16">${escapeHtml(prog.desc)}</p>
                <div class="copy-box">
                  <div class="copy-box-head">
                    <span>Idea rápida de Reel</span>
                  </div>
                  <pre>${escapeHtml(prog.videoIdea)}</pre>
                </div>
              </article>`
            ).join('')}
          </div>

          <div class="grid-2">
            <div class="panel">
              <h3>Acompañamiento y defensa animal</h3>
              <p class="text-muted mt-16">
                Misión Nevado promueve la atención a casos de maltrato o abandono, el acompañamiento jurídico y el trabajo coordinado con cuerpos policiales, instancias municipales, estadales y el sistema de justicia.
              </p>
              <ul class="project-card-highlights mt-16">
                <li>Recopilar fecha, sector exacto y evidencia respetuosa</li>
                <li>Canalizar con el comité comunal o autoridad competente</li>
                <li>Mantener comunicación clara sin exponer datos privados</li>
              </ul>
            </div>

            <div class="panel">
              <h3>Voluntariado y registro oficial</h3>
              <p class="text-muted mt-16">
                Suma médicos veterinarios, auxiliares, estudiantes, fotógrafos, editores y voceros comunitarios a la red de Aragua.
              </p>
              <div class="hero-actions mt-16" style="margin-bottom:0">
                <a href="${ORG_INFO.officialUrl}registro/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Registro Misión Nevado</a>
                <a href="#/videos" class="btn btn-secondary btn-sm">Ver ideas de Reels</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>`;
}

function updateNav(route) {
  document.querySelectorAll('[data-route]').forEach((el) => {
    const isActive = el.getAttribute('data-route') === route;
    el.classList.toggle('active', isActive);
    if (isActive) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
}

function render() {
  const route = getRoute();
  const app = document.getElementById('app');
  if (!app) return;

  updateNav(route);

  if (route === 'videos') {
    document.title = 'Proyecto Videos y Reels — Misión Nevado Aragua';
    app.innerHTML = renderVideosProject();
  } else if (route === 'adopcion') {
    document.title = 'Programa de Adopción — Misión Nevado Aragua';
    app.innerHTML = renderAdoptionProject();
  } else if (route === 'rutas') {
    document.title = 'Rutas Fijas en Aragua — Misión Nevado Aragua';
    app.innerHTML = renderRoutesProject();
  } else if (route === 'educacion') {
    document.title = 'Educación y Defensa Animal — Misión Nevado Aragua';
    app.innerHTML = renderEducationProject();
  } else {
    document.title = 'Misión Nevado Aragua — Portal de Proyectos (@nevadoaragua)';
    app.innerHTML = renderHome();
  }

  bindEvents(route);
}

function bindEvents(route) {
  // Tabs
  document.querySelectorAll('[data-tab-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.getAttribute('data-tab-group');
      const tab = btn.getAttribute('data-tab');
      state.activeTabs[group] = tab;
      saveState();
      render();
    });
  });

  // Checklists
  document.querySelectorAll('[data-check-id]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const id = cb.getAttribute('data-check-id');
      state.checks[id] = cb.checked;
      saveState();
      const label = cb.closest('.check-item');
      if (label) label.classList.toggle('done', cb.checked);
      if (route === 'videos' && state.activeTabs.videos === 'produccion') render();
    });
  });

  // Script selector & copy buttons
  document.querySelectorAll('[data-script-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedScriptId = btn.getAttribute('data-script-id');
      saveState();
      render();
    });
  });

  const activeScript = VIDEO_SCRIPTS.find((s) => s.id === state.selectedScriptId) || VIDEO_SCRIPTS[0];
  document.getElementById('copy-full-script-btn')?.addEventListener('click', () => {
    const text = [
      `GUION: ${activeScript.title} (${activeScript.duration})`,
      `Portada: ${activeScript.coverText}`,
      '',
      ...activeScript.scenes.map(
        (sc) => `[${sc.time}]\nToma: ${sc.shot}\nVoz: ${sc.audio}\nTexto: ${sc.overlay.replaceAll('\n', ' / ')}\n`
      ),
      `COPY:\n${activeScript.caption}`,
      '',
      activeScript.hashtags,
    ].join('\n');
    copyText(text, 'Guion completo copiado');
  });

  document.getElementById('copy-caption-btn')?.addEventListener('click', () => {
    copyText(`${activeScript.caption}\n\n${activeScript.hashtags}`, 'Copy y hashtags copiados');
  });

  document.getElementById('copy-hashtags-btn')?.addEventListener('click', () => {
    copyText(activeScript.hashtags, 'Hashtags copiados');
  });

  // Pipeline controls
  const newVideoPanel = document.getElementById('new-video-panel');
  document.getElementById('toggle-video-form-btn')?.addEventListener('click', () => {
    if (!newVideoPanel) return;
    newVideoPanel.hidden = !newVideoPanel.hidden;
    if (!newVideoPanel.hidden) document.getElementById('vid-title-input')?.focus();
  });
  document.getElementById('cancel-video-form-btn')?.addEventListener('click', () => {
    if (newVideoPanel) newVideoPanel.hidden = true;
  });

  document.getElementById('new-video-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value.trim();
    if (!title) return;
    state.pipeline.unshift({
      id: `vid-${Date.now()}`,
      title,
      pillar: form.pillar.value,
      day: form.day.value.trim() || 'Por definir',
      status: 'Idea',
    });
    saveState();
    showToast('Idea agregada al tablero');
    render();
  });

  document.querySelectorAll('[data-video-status]').forEach((sel) => {
    sel.addEventListener('change', () => {
      const id = sel.getAttribute('data-video-status');
      const target = state.pipeline.find((v) => v.id === id);
      if (target) {
        target.status = sel.value;
        saveState();
        showToast(`Estado actualizado: ${sel.value}`);
      }
    });
  });

  document.querySelectorAll('[data-remove-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-remove-video');
      state.pipeline = state.pipeline.filter((v) => v.id !== id);
      saveState();
      showToast('Video eliminado de la lista');
      render();
    });
  });

  // Adoption filters & form
  document.querySelectorAll('[data-pet-species]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.petFilters.species = btn.getAttribute('data-pet-species');
      saveState();
      render();
    });
  });

  document.querySelectorAll('[data-pet-age]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.petFilters.age = btn.getAttribute('data-pet-age');
      saveState();
      render();
    });
  });

  const newPetPanel = document.getElementById('new-pet-panel');
  document.getElementById('toggle-pet-form-btn')?.addEventListener('click', () => {
    if (!newPetPanel) return;
    newPetPanel.hidden = !newPetPanel.hidden;
    if (!newPetPanel.hidden) document.getElementById('pet-name-input')?.focus();
  });
  document.getElementById('cancel-pet-form-btn')?.addEventListener('click', () => {
    if (newPetPanel) newPetPanel.hidden = true;
  });

  document.getElementById('new-pet-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim();
    const location = f.location.value.trim();
    if (!name || !location) return;
    state.pets.unshift({
      id: `pet-${Date.now()}`,
      name,
      species: f.species.value,
      age: f.age.value,
      gender: f.gender.value,
      location,
      health: f.health.value.trim() || 'Por evaluar',
      personality: f.personality.value.trim() || 'Por describir',
      story: f.story.value.trim() || 'En espera de un hogar responsable en Aragua.',
      isTemplate: false,
    });
    saveState();
    showToast('Ficha de adopción agregada');
    render();
  });

  document.querySelectorAll('[data-copy-pet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-copy-pet');
      const pet = state.pets.find((p) => p.id === id);
      if (!pet) return;
      const cleanName = pet.name.replace(' (Plantilla)', '');
      const text = `🐾 ${cleanName} busca una familia responsable en Aragua.\n\n• Especie: ${pet.species} (${pet.gender})\n• Edad: ${pet.age}\n• Ubicación: ${pet.location}\n• Salud: ${pet.health}\n• Personalidad: ${pet.personality}\n\n${pet.story}\n\nComenta "ADOPTAR" o escríbenos al DM de @nevadoaragua para iniciar el proceso.\n\n#AdopcionResponsable #MisionNevado #NevadoAragua #Aragua`;
      copyText(text, `Post de ${cleanName} copiado`);
    });
  });

  document.querySelectorAll('[data-remove-pet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-remove-pet');
      state.pets = state.pets.filter((p) => p.id !== id);
      saveState();
      showToast('Ficha eliminada');
      render();
    });
  });

  document.getElementById('copy-adoption-req-btn')?.addEventListener('click', () => {
    const text = [
      'Requisitos de Adopción Responsable — Misión Nevado Aragua (@nevadoaragua)',
      '',
      ...ADOPTION_CHECKLIST.map((r, i) => `${i + 1}. ${r.title}: ${r.desc}`),
    ].join('\n');
    copyText(text, 'Requisitos de adopción copiados');
  });

  document.getElementById('copy-routes-announcement-btn')?.addEventListener('click', () => {
    const text = `🐾 JORNADAS DE ATENCIÓN GRATUITA — MISIÓN NEVADO ARAGUA\n\n• Lunes: Base de Misiones Arsenal (Mario Briceño Iragorry)\n• Lunes: Francisco Linares Alcántara (al lado del ambulatorio Francisco de Miranda)\n• Martes y jueves desde las 9:00 a. m.: Comuna El Sol Nace por el Esequibo\n\nLleva a tu perro con correa y a tu gato en bolso o kennel seguro.\nConfirmación del día en Instagram: @nevadoaragua\nCoordinación Aragua: ${ORG_INFO.coordinator} (${ORG_INFO.phone})`;
    copyText(text, 'Anuncio de rutas copiado');
  });
}

// Mobile menu toggle
const menuBtn = document.getElementById('menu-toggle-btn');
const mobileNav = document.getElementById('mobile-nav');
if (menuBtn && mobileNav) {
  menuBtn.addEventListener('click', () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    menuBtn.setAttribute('aria-expanded', String(isHidden));
  });
  mobileNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

window.addEventListener('hashchange', () => {
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

render();
