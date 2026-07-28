/* ===== TENERIFE EXPLORER - Reusable Components ===== */

window.TEComponents = {

  // Show a toast notification
  toast(message, type = 'info') {
    const colors = {
      info: 'rgba(14,165,233,0.9)',
      success: 'rgba(16,185,129,0.9)',
      error: 'rgba(244,67,54,0.9)',
      warning: 'rgba(245,158,11,0.9)'
    };
    const el = document.createElement('div');
    el.textContent = message;
    Object.assign(el.style, {
      position: 'fixed',
      left: '50%',
      bottom: '24px',
      transform: 'translateX(-50%) translateY(20px)',
      zIndex: 9999,
      padding: '12px 20px',
      borderRadius: '12px',
      background: colors[type] || colors.info,
      color: '#fff',
      fontSize: '14px',
      fontWeight: '600',
      backdropFilter: 'blur(8px)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      opacity: '0',
      transition: 'all 0.3s ease',
      maxWidth: '90%',
      textAlign: 'center'
    });
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateX(-50%) translateY(0)';
    });
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(() => el.remove(), 300);
    }, 2500);
  },

  // Open a modal
  openModal(title, contentHTML) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-content" style="position:relative">
        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">&times;</button>
        <h3>${title}</h3>
        <div style="margin-top:12px">${contentHTML}</div>
    `;
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });
    document.body.appendChild(overlay);
  },

  // Render star rating
  stars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
  },

  // Format date to relative
  timeAgo(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Hoy';
    if (diff === 1) return 'Ayer';
    if (diff < 7) return `Hace ${diff} días`;
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  },

  // Create an HTML skeleton loader
  skeleton(count = 3, height = '200px') {
    return Array(count).fill('<div class="skeleton" style="height:' + height + ';margin-bottom:12px"></div>').join('');
  },

  // Render a card grid from data
  renderCards(data, renderFn) {
    if (!data || data.length === 0) {
      return '<div class="text-center text-muted" style="padding:40px"><p>No hay resultados</p></div>';
    }
    return '<div class="card-grid fade-in">' + data.map(renderFn).join('') + '</div>';
  },

  // Tag filter component
  tagFilters(tags, activeTag, onChange) {
    return '<div class="tag-group">' +
      tags.map(t =>
        `<button class="tag ${t.id === activeTag ? 'active' : ''}" data-tag="${t.id}">${t.name}</button>`
      ).join('') +
    '</div>';
  }
};
