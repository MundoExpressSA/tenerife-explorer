/* ===== TRANSLATOR PAGE ===== */

window.TEPages = window.TEPages || {};
window.TEPages.translator = {
  fromLang: 'es',
  toLang: 'en',
  activeCategory: 'basico',

  render() {
    const t = window.TETranslator;
    return `
      <div class="fade-in">
        <h1 class="section-title">🌐 Traductor Instantáneo</h1>
        <p class="section-subtitle">Traduce frases útiles entre español, inglés, francés y alemán</p>

        <!-- Language Selectors -->
        <div class="translator-grid" style="margin-bottom:16px">
          <div>
            <label class="text-sm text-muted" style="display:block;margin-bottom:6px">Idioma de origen</label>
            <select class="input" id="fromLang">
              ${t.languages.map(l => `<option value="${l.code}" ${l.code === this.fromLang ? 'selected' : ''}>${l.flag} ${l.name}</option>`).join('')}
            </select>
          </div>
          <div style="display:flex;align-items:flex-end;justify-content:center">
            <button class="swap-btn" id="swapLangs" aria-label="Intercambiar idiomas">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            </button>
          </div>
          <div>
            <label class="text-sm text-muted" style="display:block;margin-bottom:6px">Idioma de destino</label>
            <select class="input" id="toLang">
              ${t.languages.map(l => `<option value="${l.code}" ${l.code === this.toLang ? 'selected' : ''}>${l.flag} ${l.name}</option>`).join('')}
            </select>
          </div>
        </div>

        <!-- Categories -->
        <div class="tag-group" id="transCategories">
          ${t.categories.map(c => `
            <button class="tag ${c.id === this.activeCategory ? 'active' : ''}" data-cat="${c.id}">${c.name}</button>
          `).join('')}
        </div>

        <!-- Phrase List -->
        <div id="phraseList" class="card-grid">
          ${this.renderPhrases()}
        </div>

        <!-- Quick Translator -->
        <div class="card" style="margin-top:16px">
          <h4 style="font-size:15px;font-weight:700;margin-bottom:8px">✏️ Traducción rápida</h4>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <input type="text" class="input" id="quickText" placeholder="Escribe aquí para traducir..." style="flex:1;min-width:160px" />
            <select class="input" id="quickFrom" style="max-width:120px">
              ${t.languages.map(l => `<option value="${l.code}">${l.flag}</option>`).join('')}
            </select>
            <select class="input" id="quickTo" style="max-width:120px">
              ${t.languages.map(l => `<option value="${l.code}">${l.flag}</option>`).join('')}
            </select>
          </div>
          <div id="quickResult" class="translator-output" style="margin-top:8px;min-height:50px">La traducción aparecerá aquí...</div>
        </div>
      </div>
    `;
  },

  renderPhrases() {
    const t = window.TETranslator;
    const phrases = t.phrases[this.activeCategory] || [];
    if (!phrases.length) return '<div class="text-muted text-center" style="padding:20px">No hay frases en esta categoría</div>';
    return phrases.map(p => `
      <div class="card phrase-card" style="cursor:pointer;min-height:100px">
        <div style="font-size:15px;font-weight:600;margin-bottom:6px">${p[this.fromLang]}</div>
        <div class="flex items-center gap-2">
          <span class="badge badge-accent">→</span>
          <span style="font-size:14px;color:var(--accent)">${p[this.toLang]}</span>
        </div>
        <div class="text-dim text-xs" style="margin-top:6px">Click para copiar</div>
      </div>
    `).join('');
  },

  init() {
    const t = window.TETranslator;
    const from = document.getElementById('fromLang');
    const to = document.getElementById('toLang');
    const swap = document.getElementById('swapLangs');
    const cats = document.getElementById('transCategories');
    const quickText = document.getElementById('quickText');
    const quickFrom = document.getElementById('quickFrom');
    const quickTo = document.getElementById('quickTo');
    const quickResult = document.getElementById('quickResult');

    if (from) from.addEventListener('change', () => { this.fromLang = from.value; this.refresh(); });
    if (to) to.addEventListener('change', () => { this.toLang = to.value; this.refresh(); });
    if (swap) swap.addEventListener('click', () => {
      const tmp = from.value; from.value = to.value; to.value = tmp;
      this.fromLang = from.value; this.toLang = to.value; this.refresh();
    });

    // Category filters
    if (cats) cats.addEventListener('click', (e) => {
      const btn = e.target.closest('.tag');
      if (!btn || btn.dataset.cat === undefined) return;
      document.querySelectorAll('#transCategories .tag').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      this.activeCategory = btn.dataset.cat;
      this.refresh();
    });

    // Click to copy phrase
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.phrase-card');
      if (!card) return;
      const text = card.querySelector('[style*="color:var(--accent)"]')?.textContent || '';
      if (text) {
        navigator.clipboard.writeText(text).then(() => {
          window.TEComponents.toast('✅ Copiado al portapapeles', 'success');
        }).catch(() => {});
      }
    });

    // Quick translate
    const doQuick = () => {
      const q = quickText.value.trim().toLowerCase();
      const qf = quickFrom.value;
      const qt = quickTo.value;
      if (!q) { quickResult.textContent = 'Escribe algo para traducir...'; return; }
      // Search all phrases
      for (const cat of Object.values(t.phrases)) {
        const found = cat.find(p => {
          const sourceText = p[qf];
          return sourceText && typeof sourceText === 'string' && sourceText.toLowerCase().includes(q);
        });
        if (found) {
          const sourceText = found[qf] || '';
          const targetText = found[qt] || '';
          quickResult.innerHTML = `<strong>${sourceText}</strong> → <span style="color:var(--accent)">${targetText}</span>`;
          return;
        }
      }
      quickResult.innerHTML = 'Traducción no disponible en la base de datos.';
    };

    if (quickText) quickText.addEventListener('input', doQuick);
    if (quickFrom) quickFrom.addEventListener('change', doQuick);
    if (quickTo) quickTo.addEventListener('change', doQuick);
  },

  refresh() {
    const list = document.getElementById('phraseList');
    if (list) list.innerHTML = this.renderPhrases();
  }
};
