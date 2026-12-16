/* =========================================================
   1. REFERENCIAS AL DOM
   ========================================================= */
const $ = (id) => document.getElementById(id);

// Inicio y proyectos
const featuredGrid = $('featured-grid');
const allProjectsGrid = $('all-projects-grid');
const allProjectsCounter = $('all-projects-counter');
const featuredFilterContainer = $('featured-filter-container');
const allFilterContainer = $('all-filter-container');

// Galería (ilustraciones y animaciones)
const galleryGrid = $('gallery-grid');
const galleryCounter = $('gallery-counter');
const galleryFilterContainer = $('gallery-filter-container');

// Botón y panel de filtros (Inicio, Proyectos y Galería)
const advancedFilterToggle = $('advanced-filter-toggle');
const advancedFilterPanel = $('advanced-filter-panel');
const activeAdvancedCount = $('active-advanced-count');
const sortDateSelect = $('sort-date-select');
const filterChipSelect = $('filter-chip-select');
const filterToolSelect = $('filter-tool-select');
const resetAdvancedFiltersBtn = $('reset-advanced-filters');

// Ventana de proyecto
const modal = $('project-modal');
const modalBody = $('modal-body');
const closeModal = $('close-modal');

// Sobre mí, CV, comisiones y perfiles
const techGrid = $('tech-grid');
const softSkillsList = $('soft-skills-list');
const cvStudiesList = $('cv-studies-list');
const cvExperienceList = $('cv-experience-list');
const cvDiplomadosList = $('cv-diplomas-list');
const printCvBtn = $('print-cv-btn');
const pricingTableBody = $('pricing-table-body');
const paymentMethodsGrid = $('payment-methods-grid');
const profilesGrid = $('profiles-grid');
const commCarouselTrack = $('comm-carousel-track');
const commCarouselDots = $('comm-carousel-dots');
const commCarouselPrev = $('comm-carousel-prev');
const commCarouselNext = $('comm-carousel-next');

// Contacto
const contactForm = $('contact-message-form');
const senderNameInput = $('sender-name');
const messageSubjectInput = $('message-subject');
const preferredChannelSelect = $('preferred-channel');
const senderContactInput = $('sender-contact');
const messageBodyInput = $('message-body');
const acceptTermsInput = $('accept-terms-checkbox');
const formFeedback = $('form-feedback');

// Navegación e idioma
const menuToggle = $('menu-toggle');
const navMenu = $('nav-menu');
const langToggle = $('lang-toggle');


/* =========================================================
   2. ESTADO
   ========================================================= */
const TRADUCCIONES_ACTIVAS = true; // false = la página queda solo en español y se oculta el botón EN/ES

let currentLang = TRADUCCIONES_ACTIVAS ? (localStorage.getItem('portfolioLang') || 'es') : 'es';
let currentFeaturedFilter = 'general';
let currentAllFilter = 'all';
let currentGalleryFilter = 'all';
// Orden por defecto: los proyectos por calificación y la galería por fecha (más reciente primero)
const DEFAULT_SORT = galleryGrid ? 'desc' : 'score';
let currentDateSort = DEFAULT_SORT; // 'score' = mejor calificado primero, 'desc' = más reciente, 'asc' = más antiguo
let currentChipFilter = 'all';
let currentToolFilter = 'all';
let currentCarouselIndex = 0;

let activeModalList = [];
let activeModalIndex = -1;
let activeVersionImgs = null; // imágenes de la galería con versiones abierta en el modal
let activeModalTitle = '';

// Cada ventana que se puede cerrar con Escape registra aquí una función que devuelve true si cerró algo
const escapeHandlers = [];
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') escapeHandlers.some((cerrar) => cerrar());
});


/* =========================================================
   3. UTILIDADES
   ========================================================= */

// Traductor: acepta una clave del diccionario o un objeto { es: "...", en: "..." }
function t(objOrKey) {
  if (typeof objOrKey === 'object' && objOrKey !== null) {
    const val = objOrKey[currentLang] || objOrKey.es;
    return Array.isArray(val) ? val.join(' · ') : val;
  }
  const dict = (typeof traducciones !== 'undefined' && traducciones[currentLang]) || null;
  return (dict && dict[objOrKey]) || objOrKey;
}

function toArray(val) {
  if (Array.isArray(val)) return val;
  return val ? [val] : [];
}

// Lista que puede venir como array o como { es: [...], en: [...] }
function localizedList(value) {
  const raw = value && typeof value === 'object' && !Array.isArray(value)
    ? (value[currentLang] || value.es)
    : value;
  return toArray(raw);
}

// Ruta de imagen según el idioma: acepta "ruta.png" o { es: "ruta.png", en: "ruta_en.png" }
// Si la imagen en inglés no carga (o está vacía), se muestra la de español
function imgAttrs(value) {
  const src = t(value);
  const original = typeof value === 'object' && value !== null ? value.es : src;
  const fallback = src !== original ? ` onerror="this.onerror=null;this.src='${original}'"` : '';
  return `src="${src}"${fallback}`;
}

// Lo que filtra el embudo: las obras en la Galería y los proyectos en el resto de páginas
function filterableItems() {
  if (galleryGrid) return typeof obrasGaleria !== 'undefined' ? obrasGaleria : [];
  return typeof proyectos !== 'undefined' ? proyectos : [];
}

function matchesCategory(p, filtro) {
  return toArray(p.categoria).includes(filtro);
}

function cleanStrings(list) {
  return list.map((s) => String(s).trim()).filter(Boolean);
}

function getProjectChips(p) {
  return cleanStrings(localizedList(p.chips));
}

// Programas o técnicas (si el proyecto no los indica, se usan sus etiquetas)
function getProjectTools(p) {
  return p.programas ? cleanStrings(localizedList(p.programas)) : getProjectChips(p);
}

// fechaISO ("AAAA-MM") o texto de fecha convertido a número para poder ordenar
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


/* =========================================================
   4. IDIOMA (textos fijos del HTML)
   ========================================================= */
function applyStaticTranslations() {
  document.documentElement.lang = currentLang;

  if (!TRADUCCIONES_ACTIVAS) {
    if (langToggle) langToggle.style.display = 'none';
    return;
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const translated = t(el.dataset.i18n);
    if (el.tagName === 'TITLE') {
      document.title = translated;
    } else {
      el.innerHTML = translated;
    }
  });

  // data-i18n-xxx => atributo xxx traducido
  const atributos = {
    'data-i18n-placeholder': 'placeholder',
    'data-i18n-aria': 'aria-label',
    'data-i18n-alt': 'alt',
    'data-i18n-title': 'title'
  };
  Object.entries(atributos).forEach(([marca, atributo]) => {
    document.querySelectorAll(`[${marca}]`).forEach((el) => {
      el.setAttribute(atributo, t(el.getAttribute(marca)));
    });
  });

  document.querySelectorAll('[data-i18n-asunto]').forEach((el) => {
    el.setAttribute('href', 'contacto.html?asunto=' + encodeURIComponent(t(el.dataset.i18nAsunto)));
  });

  if (langToggle) langToggle.textContent = currentLang === 'es' ? 'EN' : 'ES';
}


/* =========================================================
   5. NAVEGACIÓN
   ========================================================= */

// Al cargar: va a la sección del enlace (#demo-reel, #portfolio...) o, si no hay, al inicio
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

function irAlDestinoDelEnlace() {
  if (location.hash) {
    let destino = null;
    try {
      destino = document.querySelector(location.hash);
    } catch (err) {
      destino = null;
    }
    if (destino) {
      destino.scrollIntoView();
      return;
    }
  }
  window.scrollTo(0, 0);
}
window.addEventListener('load', () => setTimeout(irAlDestinoDelEnlace, 0));

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

if (printCvBtn) printCvBtn.addEventListener('click', () => window.print());


/* =========================================================
   6. CONTACTO
   ========================================================= */
const ENDPOINT_ENVIO = 'https://formsubmit.co/ajax/karidash2002@gmail.com';

function prefillSubjectFromUrl() {
  if (!messageSubjectInput) return;
  const asunto = new URLSearchParams(window.location.search).get('asunto');
  if (asunto && !messageSubjectInput.value) messageSubjectInput.value = asunto;
}

function showFormFeedback(msg) {
  if (!formFeedback) return;
  formFeedback.textContent = msg;
  formFeedback.classList.remove('hidden');
}

function getFormData() {
  return {
    name: senderNameInput ? senderNameInput.value.trim() : '',
    subject: messageSubjectInput ? messageSubjectInput.value.trim() : '',
    channel: preferredChannelSelect ? preferredChannelSelect.value : '',
    contactDetail: senderContactInput ? senderContactInput.value.trim() : '',
    body: messageBodyInput ? messageBodyInput.value.trim() : ''
  };
}

async function sendContactForm() {
  const data = getFormData();

  if (!data.name || !data.subject || !data.channel || !data.contactDetail || !data.body) {
    showFormFeedback(t('msg_missing_fields'));
    return;
  }

  if (acceptTermsInput && !acceptTermsInput.checked) {
    showFormFeedback(t('terms_required'));
    acceptTermsInput.focus();
    return;
  }

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;
  showFormFeedback(t('msg_sending'));

  try {
    const res = await fetch(ENDPOINT_ENVIO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: data.name,
        subject: data.subject,
        preferred_channel: data.channel,
        contact: data.contactDetail,
        message: data.body,
        terms_accepted: 'yes',
        language: currentLang,
        _subject: `Nuevo mensaje del portafolio: ${data.subject}`,
        _template: 'table',
        _captcha: 'false'
      })
    });
    const result = await res.json().catch(() => ({}));
    const rechazado = result.success === false || result.success === 'false';

    if (res.ok && !rechazado) {
      contactForm.reset();
      showFormFeedback(t('msg_endpoint_sent'));
    } else {
      console.warn('No se pudo enviar el formulario:', result.message || res.status);
      showFormFeedback(t('msg_endpoint_error'));
    }
  } catch (err) {
    console.warn('No se pudo enviar el formulario:', err);
    showFormFeedback(t('msg_endpoint_error'));
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    sendContactForm();
  });
}


/* =========================================================
   7. TÉRMINOS Y CONDICIONES (ventana emergente)
   ========================================================= */
function initTermsModal() {
  if (!document.querySelector('[data-open-terms]') && !contactForm) return;

  const termsModal = document.createElement('div');
  termsModal.id = 'terms-modal';
  termsModal.className = 'terms-modal-backdrop hidden';
  termsModal.setAttribute('role', 'dialog');
  termsModal.setAttribute('aria-modal', 'true');
  termsModal.setAttribute('aria-labelledby', 'terms-modal-title');
  termsModal.innerHTML = `
    <div class="terms-modal-box">
      <div class="terms-modal-header">
        <h3 id="terms-modal-title"></h3>
        <button type="button" id="close-terms-modal-btn" class="terms-modal-close">✕</button>
      </div>
      <div class="terms-modal-body"></div>
      <div class="terms-modal-footer">
        <button type="button" id="accept-and-close-terms-btn" class="btn-secondary"></button>
        <button type="button" id="close-terms-modal-footer-btn" class="btn-primary"></button>
      </div>
    </div>
  `;
  document.body.appendChild(termsModal);

  const closeBtn = termsModal.querySelector('#close-terms-modal-btn');
  const acceptBtn = termsModal.querySelector('#accept-and-close-terms-btn');
  const closeFooterBtn = termsModal.querySelector('#close-terms-modal-footer-btn');

  function refreshText() {
    termsModal.querySelector('#terms-modal-title').textContent = t('terms_modal_title');
    closeBtn.setAttribute('aria-label', t('terms_close_aria'));
    termsModal.querySelector('.terms-modal-body').innerHTML = t('terms_html');
    acceptBtn.textContent = t('terms_accept_close');
    closeFooterBtn.textContent = t('terms_close');
  }

  function open() {
    refreshText();
    termsModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    termsModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  window.abrirTerminos = open; // por si se quiere abrir desde otro script

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-terms]')) open();
  });

  closeBtn.addEventListener('click', close);
  closeFooterBtn.addEventListener('click', close);
  termsModal.addEventListener('click', (e) => {
    if (e.target === termsModal) close();
  });

  acceptBtn.addEventListener('click', () => {
    if (acceptTermsInput) acceptTermsInput.checked = true;
    if (formFeedback) formFeedback.classList.add('hidden');
    close();
  });

  escapeHandlers.push(() => {
    if (termsModal.classList.contains('hidden')) return false;
    close();
    return true;
  });
}
initTermsModal();


/* =========================================================
   8. CARRUSEL DE COMISIONES (solo imágenes, circular)
   ========================================================= */
function buildSlideArticle(item, realIndex, isActive) {
  return `
    <article class="carousel-slide ${isActive ? 'is-active' : ''}" data-real-index="${realIndex}">
      <img ${imgAttrs(item.imagen)} alt="${t(item.titulo)}" loading="lazy">
    </article>
  `;
}

function updateCarouselPosition() {
  if (!commCarouselTrack || typeof ejemplosComisiones === 'undefined' || ejemplosComisiones.length === 0) return;
  const total = ejemplosComisiones.length;
  currentCarouselIndex = ((currentCarouselIndex % total) + total) % total;

  // Ventana de diapositivas visibles: la actual en el centro y vecinas a los lados
  const alrededor = total === 1 ? 0 : (total === 2 ? 1 : 2);
  const slides = [];
  for (let offset = -alrededor; offset <= alrededor; offset += 1) {
    const idx = ((currentCarouselIndex + offset) % total + total) % total;
    slides.push(buildSlideArticle(ejemplosComisiones[idx], idx, offset === 0));
  }
  commCarouselTrack.innerHTML = slides.join('');
  commCarouselTrack.style.transform = `translateX(-${alrededor * 100}%)`;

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

    commCarouselDots.querySelectorAll('.carousel-dot').forEach((dot) => {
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

// Imagen ampliada: se abre desde el carrusel de comisiones y permite pasar a las demás con las flechas
const lightbox = { el: null, items: [], index: 0, onChange: null };

function showLightboxImage(index) {
  const total = lightbox.items.length;
  lightbox.index = ((index % total) + total) % total;
  const { src, alt } = lightbox.items[lightbox.index];
  const img = lightbox.el.querySelector('.lightbox-img');
  img.src = src;
  img.alt = alt;
  if (lightbox.onChange) lightbox.onChange(lightbox.index);
}

function closeLightbox() {
  if (!lightbox.el || lightbox.el.classList.contains('hidden')) return false;
  lightbox.el.classList.add('hidden');
  lightbox.el.querySelector('.lightbox-img').removeAttribute('src');
  document.body.style.overflow = '';
  return true;
}

function ensureLightbox() {
  if (lightbox.el) return;
  const el = document.createElement('div');
  el.id = 'image-lightbox';
  el.className = 'lightbox hidden';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.innerHTML = `
    <button type="button" class="lightbox-close">✕</button>
    <button type="button" class="lightbox-nav lightbox-prev">&lsaquo;</button>
    <img class="lightbox-img" alt="">
    <button type="button" class="lightbox-nav lightbox-next">&rsaquo;</button>
  `;
  document.body.appendChild(el);
  lightbox.el = el;

  // Las flechas pasan de imagen; cualquier otro clic (fondo, imagen o X) cierra
  el.addEventListener('click', (e) => {
    if (e.target.closest('.lightbox-prev')) return showLightboxImage(lightbox.index - 1);
    if (e.target.closest('.lightbox-next')) return showLightboxImage(lightbox.index + 1);
    closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (el.classList.contains('hidden') || lightbox.items.length < 2) return;
    if (e.key === 'ArrowLeft') showLightboxImage(lightbox.index - 1);
    if (e.key === 'ArrowRight') showLightboxImage(lightbox.index + 1);
  });

  escapeHandlers.push(closeLightbox);
}

// items: [{ src, alt }]; onChange(index) se llama al cambiar de imagen
function openLightbox(items, index, onChange) {
  if (!items.length) return;
  ensureLightbox();
  lightbox.items = items;
  lightbox.onChange = onChange || null;

  lightbox.el.querySelector('.lightbox-close').setAttribute('aria-label', t('aria_close'));
  lightbox.el.querySelector('.lightbox-prev').setAttribute('aria-label', t('aria_carousel_prev'));
  lightbox.el.querySelector('.lightbox-next').setAttribute('aria-label', t('aria_carousel_next'));
  lightbox.el.querySelectorAll('.lightbox-nav').forEach((btn) => { btn.hidden = items.length < 2; });

  lightbox.el.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  showLightboxImage(index);
}

// Clic en la imagen central: se amplía. Clic en una vecina: pasa a ser la central
if (commCarouselTrack) {
  commCarouselTrack.addEventListener('click', (e) => {
    const slide = e.target.closest('.carousel-slide');
    if (!slide || typeof ejemplosComisiones === 'undefined') return;
    const idx = Number(slide.dataset.realIndex);

    if (slide.classList.contains('is-active')) {
      const items = ejemplosComisiones.map((item) => ({ src: t(item.imagen), alt: t(item.titulo) }));
      openLightbox(items, idx, (i) => {
        currentCarouselIndex = i;
        updateCarouselPosition();
      });
    } else {
      currentCarouselIndex = idx;
      updateCarouselPosition();
    }
  });
}


/* =========================================================
   9. CV, HABILIDADES, PRECIOS Y PERFILES
   ========================================================= */
function renderCvItems(container, items) {
  if (!container || !Array.isArray(items)) return;
  container.innerHTML = items.map((item) => `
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

function renderSkills() {
  if (techGrid && typeof habilidadesTecnicas !== 'undefined') {
    techGrid.innerHTML = habilidadesTecnicas.map((grupo) => `
      <div class="tech-card">
        <h4>${t(grupo.area)}</h4>
        <div class="tags">
          ${grupo.items.map((skill) => `<span>${t(skill)}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  if (softSkillsList && typeof habilidadesBlandas !== 'undefined') {
    softSkillsList.innerHTML = habilidadesBlandas.map((skill) => `
      <li>
        <strong>${t(skill.titulo)}</strong>
        <span>${t(skill.desc)}</span>
      </li>
    `).join('');
  }
}

function renderPricingTable() {
  if (pricingTableBody && typeof tablaPrecios !== 'undefined') {
    pricingTableBody.innerHTML = tablaPrecios.map((row) => `
      <tr>
        <td><strong>${t(row.servicio)}</strong></td>
        <td>${t(row.incluye)}</td>
        <td>${t(row.tiempo)}</td>
        <td><span class="price-badge">${row.precio}</span></td>
      </tr>
    `).join('');
  }

  if (paymentMethodsGrid && typeof metodosPago !== 'undefined') {
    paymentMethodsGrid.innerHTML = metodosPago.map((m) => `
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

  const isContactPage = profilesGrid.dataset.page === 'contacto' || window.location.pathname.includes('contacto');
  const listaVisible = isContactPage
    ? perfilesProfesionales.filter((p) => !toArray(p.excluirEn).includes('contacto'))
    : perfilesProfesionales;

  profilesGrid.innerHTML = listaVisible.map((perfil) => `
    <a href="${perfil.url}" target="_blank" rel="noopener noreferrer" class="profile-link-card">
      <strong>${perfil.nombre}</strong>
      <span>${t(perfil.desc)}</span>
    </a>
  `).join('');
}


/* =========================================================
   10. PROYECTOS: DESTACADOS Y LISTADO
   ========================================================= */
function getProjectScore(p) {
  return typeof p.puntaje === 'number' ? p.puntaje : 0;
}

function getPrimaryCategory(p) {
  return toArray(p.categoria)[0];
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
    return ranked.filter((p) => matchesCategory(p, filtro)).slice(0, n);
  }

  // General: primero los fijados a mano
  const result = ranked.filter((p) => p.fijarDestacado).slice(0, n);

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

// Para ver el ranking en la consola del navegador: verRankingDestacados()
window.verRankingDestacados = function () {
  if (typeof proyectos === 'undefined') return;
  const elegidos = getFeaturedProjects('general');
  console.table([...proyectos].sort(compareByScore).map((p) => ({
    id: p.id,
    proyecto: t(p.titulo),
    clase: getPrimaryCategory(p),
    puntaje: getProjectScore(p),
    'Top 3 general': elegidos.includes(p) ? '✓' : ''
  })));
};

// La portada de la tarjeta es siempre la misma, sin importar el idioma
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
    const idx = listContext.findIndex((item) => item.id === proyecto.id);
    openProjectModal(proyecto, listContext, idx >= 0 ? idx : 0);
  });
  return card;
}

function renderFeaturedProjects(filtro = currentFeaturedFilter) {
  if (!featuredGrid || typeof proyectos === 'undefined') return;
  currentFeaturedFilter = filtro;
  featuredGrid.innerHTML = '';

  const featuredLabel = $('featured-current-label');
  const activeFilterBtn = document.querySelector(`#featured-filter-container .filter-btn[data-filter="${filtro}"]`);
  if (featuredLabel && activeFilterBtn) {
    featuredLabel.textContent = filtro === 'general'
      ? 'Top 3'
      : `Top 3 · ${activeFilterBtn.textContent.trim()}`;
  }

  const top = getFeaturedProjects(filtro);
  top.forEach((proyecto) => featuredGrid.appendChild(createProjectCard(proyecto, top)));
}

// Llena los selectores de etiquetas y programas con lo que existe en los proyectos
function populateAdvancedFilterOptions() {
  const items = filterableItems();
  if (items.length === 0) return;

  const chipsSet = new Set();
  const toolsSet = new Set();
  items.forEach((p) => {
    getProjectChips(p).forEach((chip) => chipsSet.add(chip));
    getProjectTools(p).forEach((tool) => toolsSet.add(tool));
  });

  const fillSelect = (select, valores, textoTodos, actual) => {
    if (!select) return;
    const ordenados = [...valores].sort((a, b) => a.localeCompare(b, currentLang));
    select.innerHTML = `<option value="all">${textoTodos}</option>` +
      ordenados.map((v) => `<option value="${v}">${v}</option>`).join('');
    select.value = actual;
  };

  fillSelect(filterChipSelect, chipsSet, t('opt_all_tags'), currentChipFilter);
  fillSelect(filterToolSelect, toolsSet, t('opt_all_tools'), currentToolFilter);
  if (sortDateSelect) sortDateSelect.value = currentDateSort;
}

function updateAdvancedBadge() {
  if (!activeAdvancedCount) return;
  const activos = [
    currentChipFilter !== 'all',
    currentToolFilter !== 'all',
    currentDateSort !== DEFAULT_SORT
  ].filter(Boolean).length;

  activeAdvancedCount.textContent = String(activos);
  activeAdvancedCount.classList.toggle('hidden', activos === 0);
}

// Orden elegido en el embudo; si dos fechas empatan se respeta el orden por id (así una serie queda en orden)
function sortItems(lista) {
  return lista.sort((a, b) => {
    if (currentDateSort === 'score') return compareByScore(a, b);
    const diff = getProjectTimestamp(a) - getProjectTimestamp(b);
    if (diff !== 0) return currentDateSort === 'asc' ? diff : -diff;
    return a.id - b.id;
  });
}

// Etiqueta y programa elegidos en el embudo
function applyAdvancedFilters(lista) {
  let resultado = lista;
  if (currentChipFilter !== 'all') {
    resultado = resultado.filter((p) => getProjectChips(p).includes(currentChipFilter));
  }
  if (currentToolFilter !== 'all') {
    resultado = resultado.filter((p) => getProjectTools(p).includes(currentToolFilter));
  }
  return resultado;
}

function renderAllProjects(filtro = currentAllFilter) {
  if (!allProjectsGrid || typeof proyectos === 'undefined') return;
  currentAllFilter = filtro;
  allProjectsGrid.innerHTML = '';

  let filtrados = filtro === 'all'
    ? [...proyectos]
    : proyectos.filter((p) => matchesCategory(p, filtro));

  filtrados = sortItems(applyAdvancedFilters(filtrados));
  updateAdvancedBadge();

  if (allProjectsCounter) {
    const total = filtrados.length;
    allProjectsCounter.textContent = currentLang === 'es'
      ? `${total} ${total === 1 ? 'proyecto' : 'proyectos'}`
      : `${total} ${total === 1 ? 'project' : 'projects'}`;
  }

  if (filtrados.length === 0) {
    const mensaje = currentLang === 'es'
      ? 'No hay proyectos con estos filtros. Prueba quitando alguno.'
      : 'No projects match these filters. Try removing one.';
    allProjectsGrid.innerHTML = `<p class="projects-empty">${mensaje}</p>`;
    return;
  }

  filtrados.forEach((proyecto) => allProjectsGrid.appendChild(createProjectCard(proyecto, filtrados)));
}

// Botones de categoría: el primero ("Todos" o "Top 3") y una categoría de categoriasProyectos
// por cada una que tenga al menos un proyecto. Devuelve el filtro que queda activo.
function renderCategoryButtons(container, primeraClave, primerValor, actual) {
  if (!container || typeof proyectos === 'undefined') return actual;

  const categorias = (typeof categoriasProyectos !== 'undefined' ? categoriasProyectos : [])
    .filter((c) => proyectos.some((p) => matchesCategory(p, c.id)));
  const botones = [
    { value: primerValor, label: t(primeraClave) },
    ...categorias.map((c) => ({ value: c.id, label: t(c.nombre) }))
  ];
  const activo = botones.some((b) => b.value === actual) ? actual : primerValor;

  container.innerHTML = botones.map((b) => `
    <button type="button" class="filter-btn ${b.value === activo ? 'active' : ''}" data-filter="${b.value}">${b.label}</button>
  `).join('');
  return activo;
}

// Clic en un botón de categoría (uno activo a la vez)
function bindCategoryContainer(container, render) {
  if (!container) return;
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    container.querySelectorAll('.filter-btn.active').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    render(btn.dataset.filter);
  });
}
bindCategoryContainer(featuredFilterContainer, renderFeaturedProjects);
bindCategoryContainer(allFilterContainer, renderAllProjects);

// Vuelve a dibujar la lista de la página con los filtros actuales
function renderFilteredLists() {
  renderAllProjects(currentAllFilter);
  renderGallery(currentGalleryFilter);
}

// Selectores de orden, etiqueta y programa
function bindSelect(select, onChange) {
  if (!select) return;
  select.addEventListener('change', () => {
    onChange(select.value);
    renderFilteredLists();
  });
}
bindSelect(sortDateSelect, (v) => { currentDateSort = v; });
bindSelect(filterChipSelect, (v) => { currentChipFilter = v; });
bindSelect(filterToolSelect, (v) => { currentToolFilter = v; });

if (resetAdvancedFiltersBtn) {
  resetAdvancedFiltersBtn.addEventListener('click', () => {
    currentDateSort = DEFAULT_SORT;
    currentChipFilter = 'all';
    currentToolFilter = 'all';
    populateAdvancedFilterOptions();
    renderFilteredLists();
  });
}

// Panel del embudo (Inicio, Proyectos y Galería): se abre con el botón y se cierra al elegir, al hacer clic fuera o con Escape
function initFilterPanel() {
  if (!advancedFilterToggle || !advancedFilterPanel) return;

  const cerrar = () => {
    advancedFilterPanel.classList.add('hidden');
    advancedFilterToggle.setAttribute('aria-expanded', 'false');
  };

  advancedFilterToggle.addEventListener('click', () => {
    const oculto = advancedFilterPanel.classList.toggle('hidden');
    advancedFilterToggle.setAttribute('aria-expanded', String(!oculto));
  });

  document.addEventListener('click', (e) => {
    if (advancedFilterPanel.classList.contains('hidden')) return;
    if (advancedFilterPanel.contains(e.target) || advancedFilterToggle.contains(e.target)) return;
    cerrar();
  });

  advancedFilterPanel.addEventListener('click', (e) => {
    if (e.target.closest('.filter-btn')) cerrar();
  });

  escapeHandlers.push(() => {
    if (advancedFilterPanel.classList.contains('hidden')) return false;
    cerrar();
    advancedFilterToggle.focus();
    return true;
  });
}
initFilterPanel();


/* =========================================================
   11. GALERÍA (ilustraciones y animaciones, como una cuadrícula tipo Instagram)
   ========================================================= */
const ICON_VIDEO = '<svg class="gallery-badge" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const ICON_MULTIPLE = '<svg class="gallery-badge" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11h-2V5H8z"/></svg>';

// Obras del tipo elegido, con los filtros y el orden del embudo
function getGalleryItems(filtro) {
  if (typeof obrasGaleria === 'undefined') return [];
  const lista = filtro === 'all' ? [...obrasGaleria] : obrasGaleria.filter((o) => o.tipo === filtro);
  return sortItems(applyAdvancedFilters(lista));
}

function createGalleryTile(obra, listContext) {
  const titulo = t(obra.titulo);
  const cantidadImagenes = localizedList(obra.galeria).length + toArray(obra.galeriaProceso).length;
  const icono = obra.mediaUrl ? ICON_VIDEO : (cantidadImagenes > 1 ? ICON_MULTIPLE : '');

  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'gallery-tile';
  tile.setAttribute('aria-label', titulo);
  tile.innerHTML = `
    <img src="${obra.thumbnail}" alt="${titulo}" loading="lazy">
    ${icono}
    <span class="gallery-overlay">
      <span class="gallery-overlay-title">${titulo}</span>
      <span class="gallery-overlay-type">${obra.etiqueta ? t(obra.etiqueta) : ''}</span>
    </span>
  `;
  tile.addEventListener('click', () => {
    const idx = listContext.findIndex((item) => item.id === obra.id);
    openProjectModal(obra, listContext, idx >= 0 ? idx : 0);
  });
  return tile;
}

function renderGallery(filtro = currentGalleryFilter) {
  if (!galleryGrid) return;
  currentGalleryFilter = filtro;
  const obras = getGalleryItems(filtro);
  galleryGrid.innerHTML = '';
  updateAdvancedBadge();

  if (galleryCounter) {
    galleryCounter.textContent = currentLang === 'es'
      ? `${obras.length} ${obras.length === 1 ? 'obra' : 'obras'}`
      : `${obras.length} ${obras.length === 1 ? 'piece' : 'pieces'}`;
  }

  if (obras.length === 0) {
    const mensaje = currentLang === 'es'
      ? 'No hay obras con estos filtros. Prueba quitando alguno.'
      : 'No pieces match these filters. Try removing one.';
    galleryGrid.innerHTML = `<p class="gallery-empty">${mensaje}</p>`;
    return;
  }

  obras.forEach((obra) => galleryGrid.appendChild(createGalleryTile(obra, obras)));
}

bindCategoryContainer(galleryFilterContainer, renderGallery);


/* =========================================================
   12. VENTANA DE PROYECTO (también se usa para abrir las obras de la galería)
   ========================================================= */

// Galería con versiones: una imagen principal grande y debajo las demás en fila pequeña
function buildVersionsHTML(imgs, mainIndex, alt) {
  const miniaturas = imgs.map((src, i) => i === mainIndex ? '' : `
    <button type="button" class="modal-version-thumb" data-index="${i}" aria-label="${alt} (${i + 1})">
      <img ${imgAttrs(src)} alt="" loading="lazy">
    </button>`).join('');

  return `
    <img class="modal-version-main" ${imgAttrs(imgs[mainIndex])} alt="${alt}">
    <div class="modal-version-row">${miniaturas}</div>`;
}

// Modelo 3D de Sketchfab con, si existen, imágenes de referencia o proceso debajo
function buildSketchfabGallery(p, title) {
  const embed = Array.isArray(p.embedUrl) ? p.embedUrl[0] : p.embedUrl;
  const sketchfabSrc = embed || p.sketchfabUrl || '';
  const proceso = toArray(p.galeriaProceso);

  // Si todavía no hay URL del modelo, se muestra la portada en su lugar
  const viewer = sketchfabSrc
    ? `<iframe class="modal-sketchfab-iframe" title="${title}" allowfullscreen
         allow="autoplay; fullscreen; xr-spatial-tracking" src="${sketchfabSrc}"></iframe>`
    : `<img src="${p.thumbnail}" alt="${title}" style="width:100%; border-radius:10px;">`;

  const procesoHTML = proceso
    .map((src) => `<img ${imgAttrs(src)} alt="${title}" loading="lazy" class="modal-proceso-img">`)
    .join('');

  return {
    className: `modal-gallery-col modal-sketchfab-col ${proceso.length ? 'has-proceso' : ''}`,
    html: viewer + procesoHTML
  };
}

// Video / tráiler arriba (si existe) y galería, proceso y storyboard debajo
function buildMediaGallery(p, title) {
  const videoSrc = p.mediaUrl ? t(p.mediaUrl) : '';
  const trailerHTML = videoSrc
    ? `<video class="modal-video" controls autoplay muted loop playsinline src="${videoSrc}"></video>`
    : '';

  let imgs = [
    ...localizedList(p.galeria),
    ...toArray(p.galeriaProceso),
    ...(p.imagenStoryboard ? [p.imagenStoryboard] : [])
  ].filter(Boolean);
  if (imgs.length === 0 && !videoSrc) imgs = [p.thumbnail];

  // Con un solo elemento (un video o una imagen) se centra en la columna en vez de quedar arriba
  const solo = videoSrc ? imgs.length === 0 : imgs.length === 1;
  const conVersiones = Boolean(p.versiones) && imgs.length > 1;
  activeVersionImgs = conVersiones ? imgs : null;

  const galleryHTML = conVersiones
    ? `<div class="modal-versions">${buildVersionsHTML(imgs, 0, title)}</div>`
    : imgs.map((src) => `<img ${imgAttrs(src)} alt="${title}" loading="lazy">`).join('');

  return {
    className: `modal-gallery-col ${videoSrc ? 'modal-video-col' : ''} ${solo ? 'modal-media-solo' : ''}`,
    html: trailerHTML + galleryHTML
  };
}

function openProjectModal(p, listContext = proyectos, index = 0) {
  if (!modal || !modalBody) return;
  activeModalList = listContext;
  activeModalIndex = index;
  activeVersionImgs = null;
  activeModalTitle = t(p.titulo);

  const hasPrev = index > 0;
  const hasNext = index >= 0 && index < listContext.length - 1;
  const prevLabel = currentLang === 'es' ? 'Anterior' : 'Previous';
  const nextLabel = currentLang === 'es' ? 'Siguiente' : 'Next';

  const chips = getProjectChips(p);
  const chipsHTML = (chips.length ? chips : (p.etiqueta ? [t(p.etiqueta)] : []))
    .map((chip) => `<span class="modal-chip">${chip}</span>`)
    .join('');

  const linkBtn = p.linkExterno
    ? `<p style="margin-top:0.5rem;"><a href="${p.linkExterno}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-small">${t('btn_project_link')}</a></p>`
    : '';
  const scriptHTML = p.guionTexto ? `<pre class="script-box">${t(p.guionTexto)}</pre>` : '';

  const gallery = p.tipoContenido === 'sketchfab'
    ? buildSketchfabGallery(p, activeModalTitle)
    : buildMediaGallery(p, activeModalTitle);

  modalBody.innerHTML = `
    <div class="modal-split-body">
      <div class="${gallery.className}">${gallery.html}</div>
      <div class="modal-info-col">
        <h2 class="modal-project-title">${activeModalTitle}</h2>
        <p class="modal-project-desc">${t(p.detalles)}</p>
        ${scriptHTML}
        <div class="modal-chips">${chipsHTML}</div>
        ${linkBtn}
      </div>
    </div>
    <div class="modal-footer-bar">
      <button type="button" class="modal-nav-btn" id="modal-prev-btn" aria-label="${prevLabel}" ${hasPrev ? '' : 'disabled'}>&lsaquo;</button>
      <span class="modal-date-label">${p.fecha ? t(p.fecha) : ''}</span>
      <button type="button" class="modal-nav-btn" id="modal-next-btn" aria-label="${nextLabel}" ${hasNext ? '' : 'disabled'}>&rsaquo;</button>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function cerrarModal() {
  if (!modal || !modalBody) return;
  modal.classList.add('hidden');
  modalBody.innerHTML = ''; // también detiene videos y visores 3D
  document.body.classList.remove('modal-open');
}

if (modal && modalBody) {
  // Un solo manejador para los botones anterior/siguiente y las miniaturas de versiones
  modalBody.addEventListener('click', (e) => {
    const navBtn = e.target.closest('.modal-nav-btn');
    if (navBtn) {
      const paso = navBtn.id === 'modal-prev-btn' ? -1 : 1;
      const destino = activeModalList[activeModalIndex + paso];
      if (destino) openProjectModal(destino, activeModalList, activeModalIndex + paso);
      return;
    }

    const miniatura = e.target.closest('.modal-version-thumb');
    if (miniatura && activeVersionImgs) {
      const caja = miniatura.closest('.modal-versions');
      caja.innerHTML = buildVersionsHTML(activeVersionImgs, Number(miniatura.dataset.index), activeModalTitle);
    }
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) cerrarModal();
  });

  if (closeModal) closeModal.addEventListener('click', cerrarModal);

  escapeHandlers.push(() => {
    if (modal.classList.contains('hidden')) return false;
    cerrarModal();
    return true;
  });
}


/* =========================================================
   13. EFECTOS
   ========================================================= */

// Demo Reel: se silencia al salir de pantalla y recupera el sonido si el usuario ya lo había activado
function initDemoReelAutoMute() {
  const reelVideo = $('demo-reel-video');
  if (!reelVideo || !('IntersectionObserver' in window)) return;

  let userTouchedAudio = false;

  reelVideo.addEventListener('volumechange', () => {
    if (!reelVideo.muted && reelVideo.volume > 0) userTouchedAudio = true;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        reelVideo.muted = true;
      } else if (userTouchedAudio) {
        reelVideo.muted = false;
        reelVideo.play().catch(() => {});
      }
    });
  }, { threshold: 0.25 }); // visible cuando al menos el 25% del video está en pantalla

  observer.observe(reelVideo);
}
initDemoReelAutoMute();

// Aparición suave de las secciones al bajar
function initScrollReveal() {
  const reducirMovimiento = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducirMovimiento || !('IntersectionObserver' in window)) return;

  // Contenedores cuyos hijos aparecen uno tras otro, en vez de aparecer el contenedor entero
  const SE_DIVIDEN = '.commissions-grid, .cv-sections-stack, .contact-layout';
  const DURACION_MS = 700;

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

  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      const el = entrada.target;
      observer.unobserve(el);
      el.classList.add('is-visible');

      // Al terminar se quita todo para que el elemento vuelva a ser normal (hover, sombras, etc.)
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
}
initScrollReveal();


/* =========================================================
   14. ARRANQUE Y CAMBIO DE IDIOMA
   ========================================================= */
function renderAllViews() {
  applyStaticTranslations();
  currentFeaturedFilter = renderCategoryButtons(featuredFilterContainer, 'f_top3', 'general', currentFeaturedFilter);
  currentAllFilter = renderCategoryButtons(allFilterContainer, 'f_all', 'all', currentAllFilter);
  populateAdvancedFilterOptions();
  renderFeaturedProjects(currentFeaturedFilter);
  renderAllProjects(currentAllFilter);
  renderGallery();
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
    currentChipFilter = 'all'; // las etiquetas y programas cambian de nombre según el idioma
    currentToolFilter = 'all';
    renderAllViews();
  });
}