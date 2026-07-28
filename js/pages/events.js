/* ===== EVENTS PAGE ===== */

window.TEPages = window.TEPages || {};
window.TEPages.events = {
  filter: 'all',
  data: [],

  render() {
    this.data = window.TEData.events || [];
    return `
      <div class="fade-in">
        <h1 class="section-title">📅 Eventos y Actividades</h1>
        <p class="section-subtitle">Festivales, conciertos, deportes y más en Tenerife</p>

        <div class="search-bar">
          <input type="text" class="input" id="eventSearch" placeholder="Buscar evento..." />
          <select class="input" id="eventFilter" style="max-width:160px">
            <option value="all">Todos</option>
            <option value="festival">Festivales</option>
            <option value="cultural">Cultural</option>
            <option value="musica">Música</option>
            <option value="deporte">Deporte</option>
          </select>
        </div>

        <div id="eventGrid" class="card-grid">
          ${this.renderEvents(this.data)}
        </div>
      </div>
    `;
  },

  renderEvents(items) {
    if (!items.length) return '<div class="text-center text-muted" style="padding:40px">No se encontraron eventos</div>';
    return items.map(e => `
      <div class="card event-card" data-id="${e.id}" style="cursor:pointer">
        <div class="flex items-center gap-3" style="margin-bottom:10px">
          <span style="font-size:36px">${e.image}</span>
          <div style="flex:1">
            <strong style="font-size:16px">${e.name}</strong>
            <span class="badge" style="margin-left:6px">${e.category}</span>
          </div>
        </div>
        <p class="text-muted text-sm" style="line-height:1.5">${e.description}</p>
        <div class="info-grid" style="margin-top:8px">
          <div class="info-item"><strong>📅 Fecha</strong><span>${e.date}</span></div>
          <div class="info-item"><strong>⏰ Horario</strong><span>${e.time}</span></div>
        </div>
        <div class="text-muted text-sm" style="margin-top:8px">📍 ${e.location}</div>
      </div>
    `).join('');
  },

  init() {
    const search = document.getElementById('eventSearch');
    const filter = document.getElementById('eventFilter');
    if (!search || !filter) return;

    const apply = () => {
      const q = search.value.toLowerCase().trim();
      const cat = filter.value;
      let filtered = this.data;
      if (cat !== 'all') filtered = filtered.filter(e => e.category === cat);
      if (q) filtered = filtered.filter(e => e.name.toLowerCase().includes(q) || e.description.toLowerCase().includes(q) || e.location.toLowerCase().includes(q));
      document.getElementById('eventGrid').innerHTML = this.renderEvents(filtered);
    };

    search.addEventListener('input', apply);
    filter.addEventListener('change', apply);

    document.querySelectorAll('.event-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.id);
        const ev = this.data.find(e => e.id === id);
        if (!ev) return;
        window.TEComponents.openModal(ev.name, `
          <div style="text-align:center;font-size:48px;margin-bottom:12px">${ev.image}</div>
          <p style="line-height:1.7;color:var(--text-muted);margin-bottom:12px">${ev.description}</p>
          <div class="info-grid">
            <div class="info-item"><strong>📅 Fecha</strong><span>${ev.date}</span></div>
            <div class="info-item"><strong>⏰ Horario</strong><span>${ev.time}</span></div>
            <div class="info-item" style="grid-column:span 2"><strong>📍 Ubicación</strong><span>${ev.location}</span></div>
          </div>
          <div style="margin-top:12px">
            <a href="#/itinerario" class="btn btn-primary btn-sm">➕ Añadir a mi itinerario</a>
          </div>
        `);
      });
    });
  }
};
