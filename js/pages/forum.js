/* ===== FORUM PAGE ===== */

window.TEPages = window.TEPages || {};
window.TEPages.forum = {
  data: [],
  filter: 'all',

  render() {
    this.data = window.TEData.forumPosts || [];
    return `
      <div class="fade-in">
        <div class="flex items-center justify-between" style="margin-bottom:4px">
          <h1 class="section-title">💬 Foro Comunitario</h1>
        </div>
        <p class="section-subtitle">Comparte experiencias, consejos y preguntas con otros viajeros</p>

        <div class="search-bar">
          <input type="text" class="input" id="forumSearch" placeholder="Buscar en el foro..." />
          <select class="input" id="forumFilter" style="max-width:160px">
            <option value="all">Todos</option>
            <option value="lugares">Lugares</option>
            <option value="gastronomia">Gastronomía</option>
            <option value="playas">Playas</option>
            <option value="ocio">Ocio</option>
            <option value="consejos">Consejos</option>
            <option value="app">App</option>
          </select>
          <button class="btn btn-primary" id="newPostBtn">+ Nueva</button>
        </div>

        <div id="forumGrid">
          ${this.renderPosts(this.data)}
        </div>
      </div>
    `;
  },

  renderPosts(items) {
    if (!items.length) return '<div class="text-center text-muted" style="padding:40px">No hay publicaciones</div>';
    return items.map(p => `
      <div class="forum-post" style="margin-bottom:12px" data-id="${p.id}">
        <div class="flex items-center justify-between">
          <h4>${p.title}</h4>
          <span class="badge">${p.category}</span>
        </div>
        <p>${p.content}</p>
        <div class="forum-meta">
          <span>👤 ${p.author}</span>
          <span>❤️ ${p.likes}</span>
          <span>🗓️ ${window.TEComponents.timeAgo(p.date)}</span>
        </div>
      </div>
    `).join('');
  },

  init() {
    const search = document.getElementById('forumSearch');
    const filter = document.getElementById('forumFilter');
    const newBtn = document.getElementById('newPostBtn');

    const apply = () => {
      const q = search.value.toLowerCase().trim();
      const cat = filter.value;
      let filtered = this.data;
      if (cat !== 'all') filtered = filtered.filter(p => p.category === cat);
      if (q) filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q) || p.author.toLowerCase().includes(q));
      document.getElementById('forumGrid').innerHTML = this.renderPosts(filtered);
    };

    if (search) search.addEventListener('input', apply);
    if (filter) filter.addEventListener('change', apply);

    if (newBtn) {
      newBtn.addEventListener('click', () => {
        window.TEComponents.openModal('Nueva publicación', `
          <div style="display:flex;flex-direction:column;gap:10px">
            <input class="input" id="newPostTitle" placeholder="Título de la publicación" />
            <select class="input" id="newPostCategory">
              <option value="lugares">Lugares</option>
              <option value="gastronomia">Gastronomía</option>
              <option value="playas">Playas</option>
              <option value="ocio">Ocio</option>
              <option value="consejos">Consejos</option>
              <option value="app">App</option>
            </select>
            <textarea class="input" id="newPostContent" placeholder="Escribe tu experiencia, pregunta o recomendación..." rows="4"></textarea>
            <button class="btn btn-primary" id="submitPostBtn">Publicar</button>
          </div>
        `);

        // Handle submit
        const submitFn = () => {
          const title = document.getElementById('newPostTitle')?.value?.trim();
          const content = document.getElementById('newPostContent')?.value?.trim();
          const cat = document.getElementById('newPostCategory')?.value || 'consejos';
          if (!title || !content) { window.TEComponents.toast('Completa todos los campos', 'error'); return; }
          
          const newPost = {
            id: this.data.length + 1,
            author: 'Tú',
            title,
            content,
            date: new Date().toISOString().split('T')[0],
            likes: 0,
            category: cat
          };
          this.data.unshift(newPost);
          window.TEData.forumPosts = this.data;
          document.getElementById('forumGrid').innerHTML = this.renderPosts(this.data);
          document.querySelector('.modal-overlay')?.remove();
          window.TEComponents.toast('✅ Publicación creada', 'success');
        };

        setTimeout(() => {
          document.getElementById('submitPostBtn')?.addEventListener('click', submitFn);
        }, 50);
      });
    }
  }
};
