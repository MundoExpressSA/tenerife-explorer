/* ===== RESTAURANTS PAGE ===== */

window.TEPages = window.TEPages || {};
window.TEPages.restaurants = {
  filter: 'all',
  data: [],

  render() {
    this.data = window.TEData.restaurants || [];
    return `
      <div class="fade-in">
        <h1 class="section-title">🍽️ Gastronomía</h1>
        <p class="section-subtitle">Restaurantes, bares y platos típicos canarios</p>

        <div class="search-bar">
          <input type="text" class="input" id="restSearch" placeholder="Buscar restaurante..." />
          <select class="input" id="restFilter" style="max-width:160px">
            <option value="all">Todos</option>
            <option value="canario">Canario</option>
            <option value="espanol">Español</option>
            <option value="internacional">Internacional</option>
            <option value="mexicano">Mexicano</option>
            <option value="japones">Japonés</option>
          </select>
        </div>

        <div id="restGrid" class="card-grid">
          ${this.renderRestaurants(this.data)}
        </div>
      </div>
    `;
  },

  renderRestaurants(items) {
    if (!items.length) return '<div class="text-center text-muted" style="padding:40px">No se encontraron restaurantes</div>';
    return items.map(r => `
      <div class="card rest-card" data-id="${r.id}" style="cursor:pointer">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
          <span style="font-size:36px">${r.image}</span>
          <div style="flex:1">
            <strong style="font-size:16px">${r.name}</strong>
            <div class="flex items-center gap-2 text-sm" style="margin-top:2px">
              <span style="color:#f59e0b">${window.TEComponents.stars(r.rating)}</span>
              <span class="text-muted">${r.rating}</span>
              <span class="badge">${r.category}</span>
              <span class="badge">${r.price}</span>
            </div>
          </div>
        </div>
        <p class="text-muted text-sm" style="line-height:1.5">${r.description}</p>
        <div style="margin-top:8px">
          <span class="text-dim text-xs">📍 ${r.location}</span>
        </div>
        <div class="flex gap-1" style="margin-top:8px;flex-wrap:wrap">
          ${r.specialties.map(s => `<span class="badge badge-amber">${s}</span>`).join(' ')}
        </div>
      </div>
    `).join('');
  },

  init() {
    const search = document.getElementById('restSearch');
    const filter = document.getElementById('restFilter');
    if (!search || !filter) return;

    const apply = () => {
      const q = search.value.toLowerCase().trim();
      const cat = filter.value;
      let filtered = this.data;
      if (cat !== 'all') filtered = filtered.filter(r => r.category === cat);
      if (q) filtered = filtered.filter(r => r.name.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.specialties.some(s => s.toLowerCase().includes(q)));
      document.getElementById('restGrid').innerHTML = this.renderRestaurants(filtered);
    };

    search.addEventListener('input', apply);
    filter.addEventListener('change', apply);

    document.querySelectorAll('.rest-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.id);
        const rest = this.data.find(r => r.id === id);
        if (!rest) return;
        window.TEComponents.openModal(rest.name, `
          <div style="text-align:center;font-size:48px;margin-bottom:12px">${rest.image}</div>
          <p style="line-height:1.7;color:var(--text-muted);margin-bottom:12px">${rest.description}</p>
          <div class="info-grid">
            <div class="info-item"><strong>📍 Ubicación</strong><span>${rest.location}</span></div>
            <div class="info-item"><strong>⭐ Valoración</strong><span>${rest.rating}/5</span></div>
            <div class="info-item"><strong>💰 Precio</strong><span>${rest.price}</span></div>
            <div class="info-item"><strong>🍽️ Tipo</strong><span>${rest.category}</span></div>
          </div>
          <div style="margin-top:12px">
            <strong>Especialidades:</strong>
            <div class="flex gap-1" style="margin-top:6px;flex-wrap:wrap">
              ${rest.specialties.map(s => `<span class="badge badge-amber">${s}</span>`).join(' ')}
            </div>
          </div>
        `);
      });
    });
  }
};
