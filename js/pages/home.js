/* ===== HOME PAGE ===== */

window.TEPages = window.TEPages || {};
window.TEPages.home = {
  render() {
    const data = window.TEData;
    return `
      <div class="fade-in">
        <section class="hero-section" style="background: linear-gradient(135deg, rgba(14,165,233,0.12), rgba(139,92,246,0.08), rgba(6,182,212,0.05)); min-height:420px;">
          <div style="position:absolute;top:10%;right:5%;font-size:120px;opacity:0.06;pointer-events:none;font-weight:900">TE</div>
          <div style="position:absolute;bottom:10%;left:5%;font-size:80px;opacity:0.04;pointer-events:none;">🌊</div>
          <span class="badge badge-accent" style="margin-bottom:8px;width:fit-content">🌴 Guía turística oficial</span>
          <h1 class="hero-title">
            <span style="background:linear-gradient(135deg,#0ea5e9,#06b6d4,#8b5cf6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;color:transparent">
              Descubre Tenerife
            </span><br>
            como un local
          </h1>
          <p class="hero-desc">
            Playas volcánicas, gastronomía canaria, eventos culturales, traductor instantáneo y asistente IA — todo lo que necesitas para disfrutar al máximo de la isla.
          </p>
          <div class="flex gap-3" style="margin-top:18px;flex-wrap:wrap">
            <a href="#/lugares" class="btn btn-primary">Explorar la isla</a>
            <a href="#/itinerario" class="btn">Planificar viaje</a>
          </div>
        </section>

        <!-- Quick Access Cards -->
        <div class="card-grid" style="margin-bottom:24px">
          ${this.quickCard('#/lugares', '🏖️', 'Lugares de Interés', 'Playas, naturaleza, monumentos y atracciones', 'from-sky-500 to-cyan-600')}
          ${this.quickCard('#/restaurantes', '🍽️', 'Gastronomía', 'Restaurantes, bares y platos típicos canarios', 'from-amber-500 to-orange-600')}
          ${this.quickCard('#/eventos', '📅', 'Eventos', 'Festivales, conciertos y actividades locales', 'from-fuchsia-500 to-purple-600')}
          ${this.quickCard('#/traductor', '🌐', 'Traductor', 'Traduce frases entre 4 idiomas al instante', 'from-emerald-500 to-teal-600')}
          ${this.quickCard('#/foro', '💬', 'Foro', 'Comparte experiencias con otros turistas', 'from-rose-500 to-pink-600')}
          ${this.quickCard('#/asistente', '🤖', 'Asistente IA', 'Recomendaciones personalizadas con IA', 'from-violet-500 to-indigo-600')}
        </div>

        <!-- Stats Row -->
        <div class="info-grid">
          <div class="info-item flex items-center gap-3">
            <span style="font-size:32px">🏔️</span>
            <div><strong>${data.places.length}+ Lugares</strong><span>Playas, montañas y cultura</span></div>
          </div>
          <div class="info-item flex items-center gap-3">
            <span style="font-size:32px">🍽️</span>
            <div><strong>${data.restaurants.length} Restaurantes</strong><span>Gastronomía local e internacional</span></div>
          </div>
          <div class="info-item flex items-center gap-3">
            <span style="font-size:32px">🎉</span>
            <div><strong>${data.events.length} Eventos</strong><span>Festivales y actividades</span></div>
          </div>
          <div class="info-item flex items-center gap-3">
            <span style="font-size:32px">💡</span>
            <div><strong>4 Idiomas</strong><span>Traductor y asistente IA</span></div>
          </div>
        </div>

        <!-- Forum Highlights -->
        <div style="margin-top:28px">
          <h2 class="section-title">Último en el foro</h2>
          <p class="section-subtitle">Lo que comparten los viajeros</p>
          <div class="card-grid">
            ${data.forumPosts.slice(0, 4).map(p => `
              <div class="forum-post" onclick="window.location='#/foro'">
                <h4>${p.title}</h4>
                <p>${p.content.substring(0, 100)}${p.content.length > 100 ? '...' : ''}</p>
                <div class="forum-meta">
                  <span>👤 ${p.author}</span>
                  <span>❤️ ${p.likes}</span>
                  <span>${window.TEComponents.timeAgo(p.date)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  quickCard(link, icon, title, desc, color) {
    return `
      <a href="${link}" class="card" style="min-height:140px;display:flex;flex-direction:column;justify-content:center">
        <span style="font-size:36px;margin-bottom:8px">${icon}</span>
        <strong style="font-size:16px">${title}</strong>
        <span class="text-muted text-sm" style="margin-top:4px">${desc}</span>
      </a>
    `;
  },

  init() {
    // Any home-specific JS
  }
};
