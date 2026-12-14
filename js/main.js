const featuredGrid = document.getElementById('featured-grid');
const allProjectsGrid = document.getElementById('all-projects-grid');
const allProjectsCounter = document.getElementById('all-projects-counter');
const featuredSubtitle = document.getElementById('featured-subtitle');
const techGrid = document.getElementById('tech-grid');
const softSkillsList = document.getElementById('soft-skills-list');
const pricingTableBody = document.getElementById('pricing-table-body');
const paymentMethodsGrid = document.getElementById('payment-methods-grid');
const profilesGrid = document.getElementById('profiles-grid');

const cvStudiesList = document.getElementById('cv-studies-list');
const cvExperienceList = document.getElementById('cv-experience-list');
const cvDiplomadosList = document.getElementById('cv-diplomas-list');
const printCvBtn = document.getElementById('print-cv-btn');

const commCarouselTrack = document.getElementById('comm-carousel-track');
const commCarouselDots = document.getElementById('comm-carousel-dots');
const commCarouselCounter = document.getElementById('comm-carousel-counter');
const commCarouselPrev = document.getElementById('comm-carousel-prev');
const commCarouselNext = document.getElementById('comm-carousel-next');

const contactForm = document.getElementById('contact-message-form');
const senderNameInput = document.getElementById('sender-name');
const messageSubjectInput = document.getElementById('message-subject');
const preferredChannelSelect = document.getElementById('preferred-channel');
const senderContactInput = document.getElementById('sender-contact');
const paymentPreferenceSelect = document.getElementById('payment-preference');
const messageBodyInput = document.getElementById('message-body');
const copyMessageBtn = document.getElementById('copy-message-btn');
const formFeedback = document.getElementById('form-feedback');

const featuredFilterBtns = document.querySelectorAll('#featured-filter-container .filter-btn');
const allFilterBtns = document.querySelectorAll('#all-filter-container .filter-btn');

// Controles del botón y panel de filtros avanzados en Todos los Proyectos
const advancedFilterToggle = document.getElementById('advanced-filter-toggle');
const advancedFilterPanel = document.getElementById('advanced-filter-panel');
const activeAdvancedCount = document.getElementById('active-advanced-count');
const sortDateSelect = document.getElementById('sort-date-select');
const filterChipSelect = document.getElementById('filter-chip-select');
const filterToolSelect = document.getElementById('filter-tool-select');
const resetAdvancedFiltersBtn = document.getElementById('reset-advanced-filters');

const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const langToggle = document.getElementById('lang-toggle');

const TRADUCCIONES_ACTIVAS = true; // Cambiar a true si se quiere usar traducciones dinámicas

let currentLang = TRADUCCIONES_ACTIVAS ? (localStorage.getItem('portfolioLang') || 'es') : 'es';
let currentFeaturedFilter = 'general';
let currentAllFilter = 'all';
let currentDateSort = 'desc'; // 'desc' = más reciente primero, 'asc' = más antigua primero
let currentChipFilter = 'all';
let currentToolFilter = 'all';
let currentCarouselIndex = 0;

let activeModalList = [];
let activeModalIndex = -1;

/* ---------- Utilidades ---------- */

// Traductor
function t(objOrKey) {
  if (typeof objOrKey === 'object' && objOrKey !== null) {
    const val = objOrKey[currentLang] || objOrKey.es;
    return Array.isArray(val) ? val.join(' · ') : val;
  }
  const dict = (typeof traducciones !== 'undefined' && traducciones[currentLang]) || null;
  return (dict && dict[objOrKey]) || objOrKey;
}

// Devuelve siempre un array (para chips u otros campos que pueden ser string o array)
function toArray(val) {
  if (Array.isArray(val)) return val;
  return val ? [val] : [];
}

// Funciona si categoria es string o array de strings
function matchesCategory(p, filtro) {
  const cats = Array.isArray(p.categoria) ? p.categoria : [p.categoria];
  return cats.includes(filtro);
}

// Obtiene los chips de un proyecto como array de strings
function getProjectChips(p) {
  if (!p.chips) return [];
  const raw = typeof p.chips === 'object' && !Array.isArray(p.chips)
    ? (p.chips[currentLang] || p.chips.es)
    : p.chips;
  return toArray(raw).map(s => String(s).trim()).filter(Boolean);
}

// Obtiene los programas utilizados en un proyecto (usa p.programas si existe; si no, toma chips)
function getProjectTools(p) {
  if (p.programas) {
    const raw = typeof p.programas === 'object' && !Array.isArray(p.programas)
      ? (p.programas[currentLang] || p.programas.es)
      : p.programas;
    return toArray(raw).map(s => String(s).trim()).filter(Boolean);
  }
  return getProjectChips(p);
}



// Convierte fechaISO o fecha de texto a timestamp numérico para ordenar ascendente/descendente
function getProjectTimestamp(p) {
  if (p.fechaISO) {
    const parsed = Date.parse(p.fechaISO);
    if (!Number.isNaN(parsed)) return parsed;
  }
  const rawFecha = typeof p.fecha === 'object' && p.fecha !== null
    ? (p.fecha.es || p.fecha.en || '')
    : (p.fecha || '');
  const parsedFallback = Date.parse(rawFecha);
  return Number.isNaN(parsedFallback) ? 0 : parsedFallback;
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLang;

  if (!TRADUCCIONES_ACTIVAS) {
    if (langToggle) langToggle.style.display = 'none';
    return;
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const translated = t(key);
    if (el.tagName === 'TITLE') {
      document.title = translated;
    } else {
      el.innerHTML = translated;
    }
  });

  // Atributos traducibles
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    el.setAttribute('alt', t(el.dataset.i18nAlt));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.setAttribute('title', t(el.dataset.i18nTitle));
  });
  document.querySelectorAll('[data-i18n-asunto]').forEach(el => {
    el.setAttribute('href', 'contacto.html?asunto=' + encodeURIComponent(t(el.dataset.i18nAsunto)));
  });

  if (langToggle) {
    langToggle.textContent = currentLang === 'es' ? 'EN' : 'ES';
  }
}

// Pantalla de bienvenida
(function initWelcomeCurtain() {
  const reducirMovimiento = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducirMovimiento) return;

  // Detecta si estamos en la página de inicio (index.html o raíz)
  const path = window.location.pathname.toLowerCase();
  const esInicio = path === '/' || path.endsWith('/index.html') || path.endsWith('index.html');
  if (!esInicio) return;

  const STORAGE_KEY = 'patataKaliWelcomeSeen';
  if (sessionStorage.getItem(STORAGE_KEY)) return;
  sessionStorage.setItem(STORAGE_KEY, '1');

  const overlay = document.createElement('div');
  overlay.id = 'welcome-curtain';
  overlay.className = 'welcome-curtain';
  overlay.setAttribute('aria-hidden', 'false');

  overlay.innerHTML = `
    <div class="welcome-spark s1">✦</div>
    <div class="welcome-spark s2">✦</div>
    <div class="welcome-spark s3">✦</div>
    <div class="welcome-curtain-inner">
      <span class="welcome-badge">@Karidream075</span>
      <h2 class="welcome-title">Patata <span>Kali</span></h2>
      <div class="welcome-bar-track" aria-label="Welcome progress">
        <!-- Futuro espacio para personaje chibi caminando sobre la barra -->
        <div class="welcome-chibi-slot" id="welcome-chibi-slot" aria-hidden="true"></div>
        <div class="welcome-bar-fill"></div>
      </div>
    </div>
  `;

  document.documentElement.classList.add('welcome-locked');
  document.body.appendChild(overlay);

  let cerrado = false;
  function cerrarBienvenida() {
    if (cerrado) return;
    cerrado = true;
    overlay.classList.add('is-leaving');
    document.documentElement.classList.remove('welcome-locked');
    setTimeout(() => {
      overlay.remove();
    }, 750);
  }

  // Duración más pausada para apreciar la bienvenida antes de abrir
  setTimeout(cerrarBienvenida, 2800);
})();

// Forzar inicio arriba de la página al cargar
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.addEventListener('load', () => {
  window.scrollTo(0, 0);
});

// Menú móvil

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

if (printCvBtn) {
  printCvBtn.addEventListener('click', () => {
    window.print();
  });
}

// Contacto

function prefillSubjectFromUrl() {
  if (!messageSubjectInput) return;
  const params = new URLSearchParams(window.location.search);
  const asuntoParam = params.get('asunto');
  if (asuntoParam && !messageSubjectInput.value) {
    messageSubjectInput.value = asuntoParam;
  }
}

function showFormFeedback(msg) {
  if (!formFeedback) return;
  formFeedback.textContent = msg;
  formFeedback.classList.remove('hidden');
}

function buildFormattedMessage() {
  const name = senderNameInput ? senderNameInput.value.trim() : '';
  const subject = messageSubjectInput ? messageSubjectInput.value.trim() : '';
  const channel = preferredChannelSelect ? preferredChannelSelect.value : '';
  const contactDetail = senderContactInput ? senderContactInput.value.trim() : '';
  const paymentPref = paymentPreferenceSelect ? paymentPreferenceSelect.value : '';
  const body = messageBodyInput ? messageBodyInput.value.trim() : '';

  const text = [
    `${t('msg_to')}: patata Kali (@Karidream075)`,
    `${t('msg_name')}: ${name}`,
    `${t('msg_subject')}: ${subject}`,
    `${t('msg_channel')}: ${channel}`,
    `${t('msg_contact')}: ${contactDetail}`,
    `${t('msg_payment')}: ${paymentPref}`,
    ``,
    `${t('msg_body')}:`,
    body
  ].join('\n');

  return { name, subject, channel, contactDetail, paymentPref, body, text };
}

if (copyMessageBtn) {
  copyMessageBtn.addEventListener('click', async () => {
    const data = buildFormattedMessage();
    try {
      await navigator.clipboard.writeText(data.text);
      showFormFeedback(t('msg_copied'));
    } catch {
      showFormFeedback(data.text);
    }
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = buildFormattedMessage();

    if (!data.name || !data.subject || !data.channel || !data.contactDetail || !data.body) {
      showFormFeedback(t('msg_missing_fields'));
      return;
    }

    const cfg = typeof configuracionContacto !== 'undefined' ? configuracionContacto : {};

    if (cfg.endpointEnvio) {
      try {
        const res = await fetch(cfg.endpointEnvio, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            name: data.name,
            subject: data.subject,
            preferred_channel: data.channel,
            contact: data.contactDetail,
            payment_method: data.paymentPref,
            message: data.body
          })
        });
        if (res.ok) {
          showFormFeedback(t('msg_endpoint_sent'));
          contactForm.reset();
          return;
        }
        showFormFeedback(t('msg_endpoint_error'));
      } catch {
        showFormFeedback(t('msg_endpoint_error'));
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(data.text);
    } catch {
      // Si el navegador bloquea el portapapeles, el texto igual se muestra abajo
    }
    showFormFeedback(t('msg_ready_copy') + data.text);
  });
}

// Carrusel circular

function buildSlideArticle(item, realIndex, isActive) {
  return `
    <article class="carousel-slide ${isActive ? 'is-active' : ''}" data-real-index="${realIndex}">
      <img src="${item.imagen}" alt="${t(item.titulo)}" loading="lazy">
      <div class="carousel-slide-info">
        <span class="card-tag">${t(item.etiqueta)}</span>
        <h3>${t(item.titulo)}</h3>
        <div class="carousel-price-row">
          <span class="price-badge">${item.precio}</span>
          <span class="meta-note">${t(item.tiempo)}</span>
        </div>
        <p>${t(item.descripcion)}</p>
        <a href="contacto.html?asunto=${encodeURIComponent(t('subject_commission') + ': ' + t(item.titulo) + ' (' + item.precio + ')')}" class="btn-primary btn-small">
          ${t('btn_request_comm')}
        </a>
      </div>
    </article>
  `;
}

function updateCarouselPosition() {
  if (!commCarouselTrack || typeof ejemplosComisiones === 'undefined' || ejemplosComisiones.length === 0) return;
  const total = ejemplosComisiones.length;
  currentCarouselIndex = ((currentCarouselIndex % total) + total) % total;

  if (total === 1) {
    commCarouselTrack.innerHTML = buildSlideArticle(ejemplosComisiones[0], 0, true);
    commCarouselTrack.style.transform = 'translateX(0%)';
  } else if (total === 2) {
    const prevIdx = (currentCarouselIndex - 1 + total) % total;
    const nextIdx = (currentCarouselIndex + 1) % total;
    commCarouselTrack.innerHTML = [
      buildSlideArticle(ejemplosComisiones[prevIdx], prevIdx, false),
      buildSlideArticle(ejemplosComisiones[currentCarouselIndex], currentCarouselIndex, true),
      buildSlideArticle(ejemplosComisiones[nextIdx], nextIdx, false)
    ].join('');
    commCarouselTrack.style.transform = 'translateX(-100%)';
  } else {
    const windowSlides = [];
    for (let offset = -2; offset <= 2; offset += 1) {
      const idx = ((currentCarouselIndex + offset) % total + total) % total;
      windowSlides.push(buildSlideArticle(ejemplosComisiones[idx], idx, offset === 0));
    }
    commCarouselTrack.innerHTML = windowSlides.join('');
    commCarouselTrack.style.transform = 'translateX(-200%)';
  }

  if (commCarouselCounter) {
    commCarouselCounter.textContent = `${currentCarouselIndex + 1} / ${total}`;
  }

  if (commCarouselDots) {
    commCarouselDots.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentCarouselIndex);
    });
  }
}

function renderCommissionsCarousel() {
  if (!commCarouselTrack || typeof ejemplosComisiones === 'undefined' || ejemplosComisiones.length === 0) return;

  if (commCarouselDots) {
    const dotLabel = currentLang === 'es' ? 'Ir al ejemplo' : 'Go to example';
    commCarouselDots.innerHTML = ejemplosComisiones.map((_, idx) => `
      <button type="button" class="carousel-dot ${idx === currentCarouselIndex ? 'active' : ''}" aria-label="${dotLabel} ${idx + 1}" data-slide="${idx}"></button>
    `).join('');

    commCarouselDots.querySelectorAll('.carousel-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        currentCarouselIndex = Number(dot.dataset.slide) || 0;
        updateCarouselPosition();
      });
    });
  }

  updateCarouselPosition();
}

if (commCarouselPrev) {
  commCarouselPrev.addEventListener('click', () => {
    currentCarouselIndex -= 1;
    updateCarouselPosition();
  });
}

if (commCarouselNext) {
  commCarouselNext.addEventListener('click', () => {
    currentCarouselIndex += 1;
    updateCarouselPosition();
  });
}

// Modal dinamico con los terminos y servicios (esta un chingo de largo)
(function initTermsModalDynamic() {
  function ensureModalElement() {
    let modal = document.getElementById('terms-modal');
    if (modal) return modal;

    // Crea el modal una sola vez si no existe en el DOM
    modal = document.createElement('div');
    modal.id = 'terms-modal';
    modal.className = 'terms-modal-backdrop hidden';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'terms-modal-title');

    modal.innerHTML = `
      <div class="terms-modal-box">
        <div class="terms-modal-header">
          <h3 id="terms-modal-title">${t('terms_modal_title')}</h3>
          <button type="button" id="close-terms-modal-btn" class="terms-modal-close" aria-label="${t('terms_close_aria')}">✕</button>
        </div>
        <div class="terms-modal-body">${t('terms_html')}</div>
        <div class="terms-modal-footer">
          <button type="button" id="accept-and-close-terms-btn" class="btn-secondary">${t('terms_accept_close')}</button>
          <button type="button" id="close-terms-modal-footer-btn" class="btn-primary">${t('terms_close')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    return modal;
  }

  const acceptTermsCheckbox = document.getElementById('accept-terms-checkbox');
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const openTriggers = document.querySelectorAll('[data-open-terms]');

  if (!openTriggers.length && !contactForm) return;

  const termsModal = ensureModalElement();
  const closeTermsBtn = document.getElementById('close-terms-modal-btn');
  const closeTermsFooterBtn = document.getElementById('close-terms-modal-footer-btn');
  const acceptAndCloseBtn = document.getElementById('accept-and-close-terms-btn');

  // Función global por si quieres llamarla desde cualquier otro script con window.abrirTerminos()
  function refreshTermsText() {
    termsModal.querySelector('#terms-modal-title').textContent = t('terms_modal_title');
    closeTermsBtn.setAttribute('aria-label', t('terms_close_aria'));
    termsModal.querySelector('.terms-modal-body').innerHTML = t('terms_html');
    acceptAndCloseBtn.textContent = t('terms_accept_close');
    closeTermsFooterBtn.textContent = t('terms_close');
  }

  window.abrirTerminos = function openTermsModal() {
    refreshTermsText();
    termsModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  function closeTermsModal() {
    termsModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-terms]')) window.abrirTerminos();
  });

  if (closeTermsBtn) closeTermsBtn.addEventListener('click', closeTermsModal);
  if (closeTermsFooterBtn) closeTermsFooterBtn.addEventListener('click', closeTermsModal);

  if (acceptAndCloseBtn) {
    acceptAndCloseBtn.addEventListener('click', () => {
      if (acceptTermsCheckbox) acceptTermsCheckbox.checked = true;
      if (formFeedback) formFeedback.classList.add('hidden');
      closeTermsModal();
    });
  }

  termsModal.addEventListener('click', (e) => {
    if (e.target === termsModal) closeTermsModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !termsModal.classList.contains('hidden')) {
      closeTermsModal();
    }
  });

  if (contactForm && acceptTermsCheckbox) {
    contactForm.addEventListener('submit', (e) => {
      if (!acceptTermsCheckbox.checked) {
        e.preventDefault();
        e.stopImmediatePropagation();

        if (formFeedback) {
          formFeedback.textContent = t('terms_required');
          formFeedback.classList.remove('hidden');
        }

        acceptTermsCheckbox.focus();
      }
    }, true);
  }
})();

// CV
function renderCvItems(container, items) {
  if (!container || !Array.isArray(items)) return;
  container.innerHTML = items.map(item => `
    <article class="cv-item-card">
      <span class="cv-item-period">${t(item.periodo)}</span>
      <h3>${t(item.titulo)}</h3>
      <span class="cv-item-org">${t(item.organizacion)}</span>
      <p class="cv-item-desc">${t(item.descripcion)}</p>
    </article>
  `).join('');
}

function renderCvPage() {
  if (typeof cvEstudios !== 'undefined') renderCvItems(cvStudiesList, cvEstudios);
  if (typeof cvExperiencia !== 'undefined') renderCvItems(cvExperienceList, cvExperiencia);
  if (typeof cvDiplomados !== 'undefined') renderCvItems(cvDiplomadosList, cvDiplomados);
}

//Proyectos
function createProjectCard(proyecto, listContext) {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.innerHTML = `
    <img src="${proyecto.thumbnail}" alt="${t(proyecto.titulo)}" loading="lazy">
    <div class="card-info">
      <span class="card-tag">${t(proyecto.etiqueta)}</span>
      <h3>${t(proyecto.titulo)}</h3>
      <p>${t(proyecto.resumen)}</p>
    </div>
  `;
  card.addEventListener('click', () => {
    const idx = listContext.findIndex(item => item.id === proyecto.id);
    openProjectModal(proyecto, listContext, idx >= 0 ? idx : 0);
  });
  return card;
}

// Demo Reel
(function initDemoReelAutoMute() {
  const reelVideo = document.getElementById('demo-reel-video');
  if (!reelVideo || !('IntersectionObserver' in window)) return;

  let userTouchedAudio = false;

  // Registra si el usuario cambia el volumen/mute manualmente desde los controles
  reelVideo.addEventListener('volumechange', () => {
    if (!reelVideo.muted && reelVideo.volume > 0) {
      userTouchedAudio = true;
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          // Si el usuario baja y ya no ve el video, se silencia
          reelVideo.muted = true;
        } else if (userTouchedAudio) {
          // Si vuelve a estar visible y el usuario ya había activado sonido antes, intenta restaurarlo
          reelVideo.muted = false;
          reelVideo.play().catch(() => {});
        }
      });
    },
    {
      threshold: 0.25 // Se considera visible cuando al menos el 25% del video está en pantalla
    }
  );

  observer.observe(reelVideo);
})();

// Sistema de destacados
function getProjectScore(p) {
  return typeof p.puntaje === 'number' ? p.puntaje : 0;
}

function getPrimaryCategory(p) {
  return Array.isArray(p.categoria) ? p.categoria[0] : p.categoria;
}

// Mayor puntaje primero; si empatan, el más reciente
function compareByScore(a, b) {
  return getProjectScore(b) - getProjectScore(a)
    || (b.fechaISO || '').localeCompare(a.fechaISO || '')
    || a.id - b.id;
}

function getFeaturedProjects(filtro) {
  const cfg = typeof configDestacados !== 'undefined'
    ? configDestacados
    : { cantidad: 3, diversificar: true };
  const n = cfg.cantidad || 3;
  const ranked = [...proyectos].sort(compareByScore);

  // Por área: los mejores de esa categoría
  if (filtro !== 'general') {
    return ranked.filter(p => matchesCategory(p, filtro)).slice(0, n);
  }

  // General: primero los fijados a mano
  const result = ranked.filter(p => p.fijarDestacado).slice(0, n);

  // Luego el mejor de cada clase (primera categoría) que aún no esté representada
  if (cfg.diversificar) {
    const covered = new Set(result.map(getPrimaryCategory));
    for (const p of ranked) {
      if (result.length >= n) break;
      const clase = getPrimaryCategory(p);
      if (!result.includes(p) && !covered.has(clase)) {
        result.push(p);
        covered.add(clase);
      }
    }
  }

  // Si faltan, se completa con los siguientes mejores
  for (const p of ranked) {
    if (result.length >= n) break;
    if (!result.includes(p)) result.push(p);
  }

  return result.sort(compareByScore);
}

window.verRankingDestacados = function () {
  if (typeof proyectos === 'undefined') return;
  const elegidos = getFeaturedProjects('general');
  console.table([...proyectos].sort(compareByScore).map(p => ({
    id: p.id,
    proyecto: t(p.titulo),
    clase: getPrimaryCategory(p),
    puntaje: getProjectScore(p),
    'Top 3 general': elegidos.includes(p) ? '✓' : ''
  })));
};

function renderFeaturedProjects(filtro = currentFeaturedFilter) {
  if (!featuredGrid || typeof proyectos === 'undefined') return;
  currentFeaturedFilter = filtro;
  featuredGrid.innerHTML = '';

  if (featuredSubtitle) {
    featuredSubtitle.textContent = t(filtro === 'general' ? 'featured_sub_general' : 'featured_sub_skill');
  }

  const featuredLabel = document.getElementById('featured-current-label');
  const activeFilterBtn = document.querySelector(`#featured-filter-container .filter-btn[data-filter="${filtro}"]`);
  if (featuredLabel && activeFilterBtn) {
    featuredLabel.textContent = filtro === 'general'
      ? 'Top 3'
      : `Top 3 · ${activeFilterBtn.textContent.trim()}`;
  }

  const top = getFeaturedProjects(filtro);
  top.forEach(proyecto => {
    featuredGrid.appendChild(createProjectCard(proyecto, top));
  });
}

// Filtros avanzados
function populateAdvancedFilterOptions() {
  if (typeof proyectos === 'undefined') return;

  const chipsSet = new Set();
  const toolsSet = new Set();

  proyectos.forEach(p => {
    getProjectChips(p).forEach(chip => chipsSet.add(chip));
    getProjectTools(p).forEach(tool => toolsSet.add(tool));
  });

  if (filterChipSelect) {
    const sortedChips = [...chipsSet].sort((a, b) => a.localeCompare(b, currentLang));
    filterChipSelect.innerHTML = `<option value="all">${t('opt_all_tags')}</option>` +
      sortedChips.map(chip => `<option value="${chip}">${chip}</option>`).join('');
    filterChipSelect.value = currentChipFilter;
  }

  if (filterToolSelect) {
    const sortedTools = [...toolsSet].sort((a, b) => a.localeCompare(b, currentLang));
    filterToolSelect.innerHTML = `<option value="all">${t('opt_all_tools')}</option>` +
      sortedTools.map(tool => `<option value="${tool}">${tool}</option>`).join('');
    filterToolSelect.value = currentToolFilter;
  }

  if (sortDateSelect) {
    sortDateSelect.value = currentDateSort;
  }
}

function updateAdvancedBadge() {
  if (!activeAdvancedCount) return;
  let activeCount = 0;
  if (currentChipFilter !== 'all') activeCount += 1;
  if (currentToolFilter !== 'all') activeCount += 1;
  if (currentDateSort !== 'desc') activeCount += 1;

  activeAdvancedCount.textContent = String(activeCount);
  activeAdvancedCount.classList.toggle('hidden', activeCount === 0);
}

function renderAllProjects(filtro = currentAllFilter) {
  if (!allProjectsGrid || typeof proyectos === 'undefined') return;
  currentAllFilter = filtro;
  allProjectsGrid.innerHTML = '';

  let filtrados = filtro === 'all'
    ? [...proyectos]
    : proyectos.filter(p => matchesCategory(p, filtro));

  if (currentChipFilter !== 'all') {
    filtrados = filtrados.filter(p => getProjectChips(p).includes(currentChipFilter));
  }

  if (currentToolFilter !== 'all') {
    filtrados = filtrados.filter(p => getProjectTools(p).includes(currentToolFilter));
  }

  // Ordenar por fecha ascendente o descendente; si empatan, conserva orden por id
  filtrados.sort((a, b) => {
    const diff = getProjectTimestamp(a) - getProjectTimestamp(b);
    if (diff !== 0) {
      return currentDateSort === 'asc' ? diff : -diff;
    }
    return currentDateSort === 'asc' ? a.id - b.id : b.id - a.id;
  });

  updateAdvancedBadge();

  if (allProjectsCounter) {
    allProjectsCounter.textContent = currentLang === 'es'
      ? `${filtrados.length} ${filtrados.length === 1 ? 'proyecto' : 'proyectos'}`
      : `${filtrados.length} ${filtrados.length === 1 ? 'project' : 'projects'}`;
  }

  filtrados.forEach(proyecto => {
    allProjectsGrid.appendChild(createProjectCard(proyecto, filtrados));
  });
}

if (advancedFilterToggle && advancedFilterPanel) {
  advancedFilterToggle.addEventListener('click', () => {
    const isHidden = advancedFilterPanel.classList.toggle('hidden');
    advancedFilterToggle.setAttribute('aria-expanded', String(!isHidden));
  });
}

if (sortDateSelect) {
  sortDateSelect.addEventListener('change', () => {
    currentDateSort = sortDateSelect.value;
    renderAllProjects(currentAllFilter);
  });
}

if (filterChipSelect) {
  filterChipSelect.addEventListener('change', () => {
    currentChipFilter = filterChipSelect.value;
    renderAllProjects(currentAllFilter);
  });
}

if (filterToolSelect) {
  filterToolSelect.addEventListener('change', () => {
    currentToolFilter = filterToolSelect.value;
    renderAllProjects(currentAllFilter);
  });
}

if (resetAdvancedFiltersBtn) {
  resetAdvancedFiltersBtn.addEventListener('click', () => {
    currentDateSort = 'desc';
    currentChipFilter = 'all';
    currentToolFilter = 'all';
    if (sortDateSelect) sortDateSelect.value = 'desc';
    if (filterChipSelect) filterChipSelect.value = 'all';
    if (filterToolSelect) filterToolSelect.value = 'all';
    renderAllProjects(currentAllFilter);
  });
}

// Habilidades, precios y perfiles

function renderSkills() {
  if (techGrid && typeof habilidadesTecnicas !== 'undefined') {
    techGrid.innerHTML = habilidadesTecnicas.map(grupo => `
      <div class="tech-card">
        <h4>${t(grupo.area)}</h4>
        <div class="tags">
          ${grupo.items.map(skill => `<span>${t(skill)}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  if (softSkillsList && typeof habilidadesBlandas !== 'undefined') {
    softSkillsList.innerHTML = habilidadesBlandas.map(skill => `
      <li>
        <strong>${t(skill.titulo)}</strong>
        <span>${t(skill.desc)}</span>
      </li>
    `).join('');
  }
}

function renderPricingTable() {
  if (pricingTableBody && typeof tablaPrecios !== 'undefined') {
    pricingTableBody.innerHTML = tablaPrecios.map(row => `
      <tr>
        <td><strong>${t(row.servicio)}</strong></td>
        <td>${t(row.incluye)}</td>
        <td>${t(row.tiempo)}</td>
        <td><span class="price-badge">${row.precio}</span></td>
      </tr>
    `).join('');
  }

  if (paymentMethodsGrid && typeof metodosPago !== 'undefined') {
    paymentMethodsGrid.innerHTML = metodosPago.map(m => `
      <article class="payment-card">
        <h3>${t(m.titulo)}</h3>
        <p>${t(m.desc)}</p>
        <span class="meta-note">${t(m.nota)}</span>
      </article>
    `).join('');
  }
}

function renderProfiles() {
  if (!profilesGrid || typeof perfilesProfesionales === 'undefined') return;

  const pageAttr = profilesGrid.dataset.page || '';
  const isContactPage = pageAttr === 'contacto' || window.location.pathname.includes('contacto');

  const listaVisible = isContactPage
    ? perfilesProfesionales.filter(p => !(Array.isArray(p.excluirEn) && p.excluirEn.includes('contacto')))
    : perfilesProfesionales;

  profilesGrid.innerHTML = listaVisible.map(perfil => `
    <a href="${perfil.url}" target="_blank" rel="noopener noreferrer" class="profile-link-card">
      <strong>${perfil.nombre}</strong>
      <span>${t(perfil.desc)}</span>
    </a>
  `).join('');
}

// Modal
function openProjectModal(p, listContext = proyectos, index = 0) {
  if (!modal || !modalBody) return;
  activeModalList = listContext;
  activeModalIndex = index;

  const hasPrev = activeModalIndex > 0;
  const hasNext = activeModalIndex >= 0 && activeModalIndex < activeModalList.length - 1;
  const dateLabel = p.fecha ? t(p.fecha) : '';
  const linkBtn = p.linkExterno
    ? `<p style="margin-top:0.5rem;"><a href="${p.linkExterno}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-small">${t('btn_project_link')}</a></p>`
    : '';

  const rawChips = p.chips ? (p.chips[currentLang] || p.chips.es) : null;
  const chipsList = toArray(rawChips).length > 0
    ? toArray(rawChips)
    : toArray(p.etiqueta && (p.etiqueta[currentLang] || p.etiqueta.es));
  const chipsHTML = chipsList
    .map(chip => `<span class="modal-chip">${chip}</span>`)
    .join('');

  const prevLabel = currentLang === 'es' ? 'Anterior' : 'Previous';
  const nextLabel = currentLang === 'es' ? 'Siguiente' : 'Next';

  let contentHTML = '';

  if (p.tipoContenido === 'sketchfab') {
    const embed = Array.isArray(p.embedUrl) ? p.embedUrl[0] : p.embedUrl;
    const sketchfabSrc = embed || p.sketchfabUrl || '';

    // Si todavía no hay URL del modelo, se muestra el thumbnail en su lugar
    const viewerHTML = sketchfabSrc
      ? `<iframe
            class="modal-sketchfab-iframe"
            title="${t(p.titulo)}"
            allowfullscreen
            allow="autoplay; fullscreen; xr-spatial-tracking"
            src="${sketchfabSrc}">
          </iframe>`
      : `<img src="${p.thumbnail}" alt="${t(p.titulo)}" style="width:100%; border-radius:10px;">`;

    contentHTML = `
      <div class="modal-split-body">
        <div class="modal-gallery-col modal-sketchfab-col">
          ${viewerHTML}
        </div>
        <div class="modal-info-col">
          <h2 class="modal-project-title">${t(p.titulo)}</h2>
          <p class="modal-project-desc">${t(p.detalles)}</p>
          <div class="modal-chips">${chipsHTML}</div>
          ${linkBtn}
        </div>
      </div>`;
  } else if (p.tipoContenido === 'animacion') {
    const storyboardImg = p.imagenStoryboard
      ? `<img src="${p.imagenStoryboard}" alt="Storyboard" loading="lazy">`
      : '';
    contentHTML = `
      <div class="modal-split-body">
        <div class="modal-gallery-col modal-video-col">
          <video class="modal-video" controls autoplay muted loop playsinline src="${p.mediaUrl}"></video>
          ${storyboardImg}
        </div>
        <div class="modal-info-col">
          <h2 class="modal-project-title">${t(p.titulo)}</h2>
          <p class="modal-project-desc">${t(p.detalles)}</p>
          ${p.guionTexto ? `<pre class="script-box">${t(p.guionTexto)}</pre>` : ''}
          <div class="modal-chips">${chipsHTML}</div>
          ${linkBtn}
        </div>
      </div>`;
  } else {
    const imgs = (p.galeria && p.galeria.length > 0)
      ? p.galeria
      : [p.mediaUrl || p.thumbnail];

    const galleryHTML = imgs
      .map(src => `<img src="${src}" alt="${t(p.titulo)}" loading="lazy">`)
      .join('');

    contentHTML = `
      <div class="modal-split-body">
        <div class="modal-gallery-col">
          ${galleryHTML}
        </div>
        <div class="modal-info-col">
          <h2 class="modal-project-title">${t(p.titulo)}</h2>
          <p class="modal-project-desc">${t(p.detalles)}</p>
          <div class="modal-chips">${chipsHTML}</div>
          ${linkBtn}
        </div>
      </div>`;
  }

  modalBody.innerHTML = `
    ${contentHTML}
    <div class="modal-footer-bar">
      <button type="button" class="modal-nav-btn" id="modal-prev-btn" aria-label="${prevLabel}" ${hasPrev ? '' : 'disabled'}>&lsaquo;</button>
      <span class="modal-date-label">${dateLabel}</span>
      <button type="button" class="modal-nav-btn" id="modal-next-btn" aria-label="${nextLabel}" ${hasNext ? '' : 'disabled'}>&rsaquo;</button>
    </div>
  `;

  const prevBtn = document.getElementById('modal-prev-btn');
  const nextBtn = document.getElementById('modal-next-btn');

  if (prevBtn && hasPrev) {
    prevBtn.addEventListener('click', () => {
      const prevProj = activeModalList[activeModalIndex - 1];
      openProjectModal(prevProj, activeModalList, activeModalIndex - 1);
    });
  }

  if (nextBtn && hasNext) {
    nextBtn.addEventListener('click', () => {
      const nextProj = activeModalList[activeModalIndex + 1];
      openProjectModal(nextProj, activeModalList, activeModalIndex + 1);
    });
  }

  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function cerrarModal() {
  if (!modal || !modalBody) return;
  modal.classList.add('hidden');
  modalBody.innerHTML = ''; // también detiene videos y visores 3D
  document.body.classList.remove('modal-open');
}

if (closeModal) {
  closeModal.addEventListener('click', cerrarModal);
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) cerrarModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
    cerrarModal();
  }
});

// Más Filtros

featuredFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const activeBtn = document.querySelector('#featured-filter-container .filter-btn.active');
    if (activeBtn) activeBtn.classList.remove('active');
    btn.classList.add('active');
    renderFeaturedProjects(btn.dataset.filter);
  });
});

allFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const activeBtn = document.querySelector('#all-filter-container .filter-btn.active');
    if (activeBtn) activeBtn.classList.remove('active');
    btn.classList.add('active');
    renderAllProjects(btn.dataset.filter);
  });
});

//Pagina de inicio
(function initInicio() {
  const toggle = document.getElementById('advanced-filter-toggle');
  const panel = document.getElementById('advanced-filter-panel');
  const label = document.getElementById('featured-current-label');

  // Menú de categorías del embudo
  if (toggle && panel) {
    const cerrarPanel = () => {
      panel.classList.add('hidden');
      toggle.setAttribute('aria-expanded', 'false');
    };

    // Clic fuera del menú lo cierra
    document.addEventListener('click', (e) => {
      if (panel.classList.contains('hidden')) return;
      if (panel.contains(e.target) || toggle.contains(e.target)) return;
      cerrarPanel();
    });

    // Escape lo cierra
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.classList.contains('hidden')) {
        cerrarPanel();
        toggle.focus();
      }
    });

    // Al elegir una categoría: se actualiza la etiqueta y se cierra el menú
    panel.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (label) {
          label.textContent = btn.dataset.filter === 'general'
            ? 'Top 3'
            : `Top 3 · ${btn.textContent.trim()}`;
        }
        cerrarPanel();
      });
    });
  }

  window.addEventListener('load', () => {
    if (!location.hash) return;
    const destino = document.querySelector(location.hash);
    if (destino) setTimeout(() => destino.scrollIntoView(), 0);
  });
})();

//Animación de aparición al bajar
(function initScrollReveal() {
  const reducirMovimiento = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducirMovimiento || !('IntersectionObserver' in window)) return;

  // Contenedores cuyos hijos aparecen uno tras otro, en vez de aparecer el contenedor entero
  const SE_DIVIDEN = '.commissions-grid, .cv-sections-stack, .contact-layout';

  const objetivos = new Set();
  document.querySelectorAll('main > *, .section-container > *').forEach((el) => {
    if (el.matches(SE_DIVIDEN)) {
      [...el.children].forEach((hijo, i) => {
        hijo.style.setProperty('--reveal-delay', `${i * 0.1}s`);
        objetivos.add(hijo);
      });
    } else {
      objetivos.add(el);
    }
  });
  if (objetivos.size === 0) return;

  const DURACION_MS = 700;

  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      const el = entrada.target;
      observer.unobserve(el);
      el.classList.add('is-visible');

      // Al terminar, se quita todo para que el elemento vuelva a ser normal (hover, sombras, etc.)
      const retraso = (parseFloat(getComputedStyle(el).transitionDelay) || 0) * 1000;
      setTimeout(() => {
        el.classList.remove('reveal', 'is-visible');
        el.style.removeProperty('--reveal-delay');
      }, DURACION_MS + retraso + 100);
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });

  objetivos.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
})();


function renderAllViews() {
  applyStaticTranslations();
  populateAdvancedFilterOptions();
  renderFeaturedProjects(currentFeaturedFilter);
  renderAllProjects(currentAllFilter);
  renderSkills();
  renderCvPage();
  renderCommissionsCarousel();
  renderPricingTable();
  renderProfiles();
}

prefillSubjectFromUrl();
renderAllViews();

if (langToggle && TRADUCCIONES_ACTIVAS) {
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    localStorage.setItem('portfolioLang', currentLang);
    currentChipFilter = 'all';
    currentToolFilter = 'all';
    renderAllViews();
  });
}
