/* ===== TENERIFE EXPLORER - Main Application ===== */

(function () {
  'use strict';

  // --- PWA Install ---
  let deferredPrompt = null;
  const installBtn = document.getElementById('installBtn');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) installBtn.style.display = 'flex';
  });

  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      if (result.outcome === 'accepted') {
        installBtn.style.display = 'none';
        window.TEComponents.toast('✅ App instalada', 'success');
      }
      deferredPrompt = null;
    });
  }

  window.addEventListener('appinstalled', () => {
    if (installBtn) installBtn.style.display = 'none';
  });

  // --- Register Service Worker ---
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    });
  }

  // --- Sidebar Toggle ---
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const menuToggle = document.getElementById('menuToggle');
  const sidebarClose = document.getElementById('sidebarClose');

  function openSidebar() {
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // Close sidebar on nav click (mobile)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) closeSidebar();
    });
  });

  // --- Page Title Mapping ---
  const pageTitles = {
    home: 'Inicio',
    places: 'Lugares de Interés',
    restaurants: 'Gastronomía',
    events: 'Eventos',
    translator: 'Traductor',
    forum: 'Foro',
    emergency: 'Emergencias',
    assistant: 'Asistente IA',
    itinerary: 'Planificador'
  };

  // --- Router ---
  const content = document.getElementById('pageContent');
  const pageTitleEl = document.getElementById('pageTitle');

  function navigate(page) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.dataset.page === page) link.classList.add('active');
    });

    // Update title
    pageTitleEl.textContent = pageTitles[page] || 'Inicio';

    // Show loading
    content.innerHTML = `
      <div class="loading-screen">
        <div class="spinner"></div>
        <p class="text-muted text-sm">Cargando ${pageTitles[page] || ''}...</p>
      </div>
    `;

    // Load page
    const pageModule = window.TEPages && window.TEPages[page];
    if (!pageModule) {
      content.innerHTML = `
        <div class="fade-in" style="text-align:center;padding:60px">
          <span style="font-size:64px">🔍</span>
          <h2 style="margin-top:12px">Página no encontrada</h2>
          <p class="text-muted">La página que buscas no existe.</p>
          <a href="#/" class="btn btn-primary" style="margin-top:16px">Volver al inicio</a>
        </div>
      `;
      return;
    }

    // Small delay for smooth transition
    setTimeout(() => {
      content.innerHTML = pageModule.render();
      if (typeof pageModule.init === 'function') {
        // Run init after DOM is rendered
        requestAnimationFrame(() => pageModule.init());
      }
    }, 200);
  }

  // --- Hash Router ---
  function handleHash() {
    const hash = window.location.hash.replace('#/', '').replace('#', '') || 'home';
    navigate(hash);
  }

  window.addEventListener('hashchange', handleHash);
  window.addEventListener('load', handleHash);

  // --- Intercept nav-link clicks for cleaner routing ---
  document.addEventListener('click', (e) => {
    const link = e.target.closest('.nav-link');
    if (link) {
      e.preventDefault();
      const page = link.dataset.page || 'home';
      window.location.hash = page === 'home' ? '#/' : `#/${page}`;
    }
  });

  // --- Footer year ---
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- Keyboard shortcut: Ctrl+K to focus search ---
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      const input = document.querySelector('input[type="text"].input, input[type="search"].input, input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="file"])');
      if (input) input.focus();
    }
  });

  // --- Network status ---
  window.addEventListener('offline', () => {
    window.TEComponents.toast('📡 Sin conexión. Modo offline activado.', 'warning');
  });
  window.addEventListener('online', () => {
    window.TEComponents.toast('📡 Conexión restaurada.', 'success');
  });

  console.log('🌴 Tenerife Explorer v1.0 — Mundo Express S.A.');
  console.log('📱 App instalable. Abre menú > Instalar app.');
})();
