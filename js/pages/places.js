/* ===== PLACES PAGE ===== */

window.TEPages = window.TEPages || {};
window.TEPages.places = {
  filter: 'all',
  data: [],

  render() {
    this.data = window.TEData.places || [];
    return `
      <div class="fade-in">
        <h1 class="section-title">🏖️ Lugares de Interés</h1>
        <p class="section-subtitle">Playas, naturaleza, cultura y ocio en Tenerife</p>

        <div class="search-bar">
          <input type="text" class="input" id="placesSearch" placeholder="Buscar lugar..." />
          <select class="input" id="placesFilter" style="max-width:160px">
            <option value="all">Todas las categorías</option>
            <option value="playas">Playas</option>
            <option value="naturaleza">Naturaleza</option>
            <option value="cultura">Cultura</option>
            <option value="ocio">Ocio</option>
          </select>
        </div>

        <div id="placesGrid" class="card-grid">
          ${this.renderPlaces(this.data)}
        </div>
      </div>
    `;
  },

  renderPlaces(items) {
    if (!items.length) return '<div class="text-center text-muted" style="padding:40px">No se encontraron lugares</div>';
    return items.map(p => `
      <div class="card place-card" data-id="${p.id}" style="cursor:pointer">
        <div class="card-img-placeholder">${p.image}</div>
        <div style="margin-top:10px">
          <div class="flex items-center justify-between">
            <strong style="font-size:16px">${p.name}</strong>
            <span class="badge badge-accent">${this.getCategoryName(p.category)}</span>
          </div>
          <p class="text-muted text-sm" style="margin-top:6px;line-height:1.5">${p.description}</p>
          <div class="flex items-center gap-2 text-sm" style="margin-top:8px">
            <span style="color:#f59e0b">${window.TEComponents.stars(p.rating)}</span>
            <span class="text-muted">${p.rating}</span>
            <span class="text-dim">•</span>
            <span class="text-muted">📍 ${p.location}</span>
          </div>
          <div class="text-sm text-dim" style="margin-top:6px;padding:8px 10px;background:rgba(255,255,255,0.03);border-radius:8px">
            💡 ${p.tips}
          </div>
        </div>
      </div>
    `).join('');
  },

  getCategoryName(cat) {
    const names = { playas: 'Playa', naturaleza: 'Naturaleza', cultura: 'Cultura', ocio: 'Ocio' };
    return names[cat] || cat;
  },

  init() {
    const search = document.getElementById('placesSearch');
    const filter = document.getElementById('placesFilter');
    if (!search || !filter) return;

    const apply = () => {
      const q = search.value.toLowerCase().trim();
      const cat = filter.value;
      let filtered = this.data;
      if (cat !== 'all') filtered = filtered.filter(p => p.category === cat);
      if (q) filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
      document.getElementById('placesGrid').innerHTML = this.renderPlaces(filtered);
    };

    search.addEventListener('input', apply);
    filter.addEventListener('change', apply);

    // Click to show more detail
    document.querySelectorAll('.place-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.id);
        const place = this.data.find(p => p.id === id);
        if (!place) return;
        window.TEComponents.openModal(place.name, `
          <div style="text-align:center;font-size:60px;margin-bottom:12px">${place.image}</div>
          <p style="line-height:1.7;color:var(--text-muted);margin-bottom:12px">${place.description}</p>
          <div class="info-grid">
            <div class="info-item"><strong>📍 Ubicación</strong><span>${place.location}</span></div>
            <div class="info-item"><strong>⭐ Valoración</strong><span>${place.rating} / 5</span></div>
            <div class="info-item" style="grid-column:span 2"><strong>💡 Consejo</strong><span>${place.tips}</span></div>
          </div>
        `);
      });
    });
  }
};
