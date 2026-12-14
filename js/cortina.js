(function initWelcomeCurtain() {
  const reducirMovimiento = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducirMovimiento) return;

  const STORAGE_KEY = 'patataKaliWelcomeSeen';
  let yaVista = false;
  try {
    yaVista = Boolean(sessionStorage.getItem(STORAGE_KEY));
    sessionStorage.setItem(STORAGE_KEY, '1');
  } catch (err) {
    yaVista = false;
  }
  if (yaVista) return;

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
        <div class="welcome-chibi-slot" id="welcome-chibi-slot" aria-hidden="true"></div>
        <div class="welcome-bar-fill"></div>
      </div>
    </div>
  `;

  document.documentElement.classList.add('welcome-locked');
  document.body.appendChild(overlay);

  function irAlDestinoDelEnlace() {
    if (!location.hash) return;
    let destino = null;
    try {
      destino = document.querySelector(location.hash);
    } catch (err) {
      return;
    }
    if (destino) destino.scrollIntoView();
  }

  let cerrado = false;
  function cerrarBienvenida() {
    if (cerrado) return;
    cerrado = true;
    document.documentElement.classList.remove('welcome-locked');
    irAlDestinoDelEnlace();
    overlay.classList.add('is-leaving');
    setTimeout(() => {
      overlay.remove();
    }, 750);
  }

  setTimeout(cerrarBienvenida, 2800);
})();