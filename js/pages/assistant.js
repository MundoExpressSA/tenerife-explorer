/* ===== AI ASSISTANT PAGE ===== */

window.TEPages = window.TEPages || {};
window.TEPages.assistant = {
  messages: [],

  render() {
    this.messages = [
      { role: 'bot', text: '👋 ¡Hola! Soy tu asistente de Tenerife. Puedo ayudarte con recomendaciones de lugares, restaurantes, eventos y responder tus preguntas sobre la isla. ¿Qué te gustaría saber?' }
    ];
    return `
      <div class="fade-in">
        <h1 class="section-title">🤖 Asistente Tenerife</h1>
        <p class="section-subtitle">Concierge IA con datos reales de la app — pregúntame lo que quieras</p>

        <div class="chat-container">
          <div class="chat-header">
            <h3>🤖 Asistente de Tenerife</h3>
            <p>Recomendaciones personalizadas con datos reales</p>
          </div>
          <div class="chat-messages" id="chatMessages">
            ${this.messages.map(m => this.renderMsg(m)).join('')}
          </div>
          <div class="chat-input-area">
            <input type="text" class="input" id="chatInput" placeholder="Ej: ¿Qué playas me recomiendas?" />
            <button class="btn btn-primary" id="chatSend">Enviar</button>
          </div>
        </div>
      </div>
    `;
  },

  renderMsg(m) {
    if (m.role === 'user') {
      return `<div class="chat-msg user">${m.text}</div>`;
    }
    return `
      <div class="chat-msg bot">
        <span class="msg-label">Asistente</span>
        ${m.text}
      </div>
    `;
  },

  addMessage(role, text) {
    this.messages.push({ role, text });
    const container = document.getElementById('chatMessages');
    if (container) {
      container.insertAdjacentHTML('beforeend', this.renderMsg({ role, text }));
      container.scrollTop = container.scrollHeight;
    }
  },

  processQuery(query) {
    const q = query.toLowerCase().trim();
    const data = window.TEData;
    let response = '';

    // Detect intent
    if (q.includes('playa') || q.includes('playas') || q.includes('arena')) {
      const playas = data.places.filter(p => p.category === 'playas');
      response = `🏖️ **Playas recomendadas:**\n\n${playas.map(p => `• ${p.name} — ${p.description.split('.')[0]}. ⭐ ${p.rating}`).join('\n')}`;
    }
    else if (q.includes('restaurante') || q.includes('comer') || q.includes('comida') || q.includes('cenar') || q.includes('almorzar')) {
      const precio = q.includes('barato') || q.includes('económico') ? '$' : q.includes('caro') ? '$$$' : null;
      let rests = data.restaurants;
      if (precio) rests = rests.filter(r => r.price === precio);
      response = `🍽️ **Recomendaciones gastronómicas:**\n\n${rests.slice(0, 5).map(r => `• ${r.name} (${r.price}) — ${r.specialties.slice(0, 2).join(', ')}. ⭐ ${r.rating}`).join('\n')}`;
      if (rests.length === 0) response = 'No encontré restaurantes con ese criterio. Prueba con otro filtro.';
    }
    else if (q.includes('evento') || q.includes('fiesta') || q.includes('festival') || q.includes('concierto') || q.includes('qué hacer')) {
      const eventos = data.events;
      response = `📅 **Eventos destacados:**\n\n${eventos.slice(0, 5).map(e => `• ${e.name} — ${e.date}. ${e.description.split('.')[0]}.`).join('\n')}`;
    }
    else if (q.includes('teide') || q.includes('volcán') || q.includes('montaña')) {
      const teide = data.places.find(p => p.name.toLowerCase().includes('teide'));
      response = `🏔️ **Teide:**\n\n${teide ? teide.description : 'El Teide es el pico más alto de España (3.718m), Patrimonio de la Humanidad.'}\n\n💡 Consejo: Lleva abrigo, reserva el teleférico y ve al atardecer para ver las estrellas.`;
    }
    else if (q.includes('itinerario') || q.includes('plan') || q.includes('viaje') || q.includes('días')) {
      const days = q.match(/\d+/);
      const numDays = days ? parseInt(days[0]) : 3;
      response = `📋 **Itinerario sugerido de ${numDays} días en Tenerife:**\n\n`;
      for (let i = 1; i <= numDays; i++) {
        const dayPlans = [
          '🌅 Mañana: Visita playa o lugar natural | 🍽️ Almuerzo canario | 🌆 Tarde: Cultura o compras',
          '🏔️ Mañana: Excursión al Teide o montaña | 🥘 Comida tradicional | 🛍️ Tarde: Pueblos y relax',
          '🐋 Mañana: Avistamiento de ballenas | 🌮 Comida mexicana o japonesa | 🌃 Tarde: Eventos o compras'
        ];
        response += `**Día ${i}:** ${dayPlans[(i - 1) % dayPlans.length]}\n\n`;
      }
      response += 'Puedes personalizarlo en la sección "Itinerario".';
    }
    else if (q.includes('gofio') || q.includes('papas') || q.includes('mojo') || q.includes('canario') || q.includes('típico')) {
      const canarios = data.restaurants.filter(r => r.category === 'canario');
      response = `🇮🇨 **Gastronomía canaria:**\n\nPlatos típicos: papas arrugadas con mojo, conejo en salmorejo, gofio escaldado, pescado fresco.\n\n**Restaurantes recomendados:**\n${canarios.slice(0, 3).map(r => `• ${r.name} — ${r.specialties.slice(0, 2).join(', ')}`).join('\n')}`;
    }
    else if (q.includes('masca') || q.includes('senderismo') || q.includes('ruta')) {
      response = `🥾 **Senderismo en Tenerife:**\n\n• **Masca**: Barranco espectacular (2h bajada, 3h subida). Lleva agua y calzado.\n• **Teide**: Rutas de diferente dificultad alrededor del volcán.\n• **Anaga**: Bosque de laurisilva, rutas señalizadas.\n• **Montaña de Guaza**: Senderismo suave con vistas panorámicas.`;
    }
    else if (q.includes('gracias')) {
      response = '😊 ¡De nada! Disfruta de Tenerife. Si necesitas algo más, aquí estoy.';
    }
    else if (q.includes('hola') || q.includes('buenas') || q.includes('hey')) {
      response = '👋 ¡Hola! ¿En qué puedo ayudarte? Puedo recomendarte playas, restaurantes, eventos, rutas de senderismo y más. Pregúntame lo que necesites.';
    }
    else {
      // Generic fallback - search across all data
      const results = [];
      const places = data.places.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
      const rests = data.restaurants.filter(r => r.name.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.specialties.some(s => s.toLowerCase().includes(q)));
      const events = data.events.filter(e => e.name.toLowerCase().includes(q) || e.description.toLowerCase().includes(q));
      
      if (places.length) results.push(`🏖️ **Lugares:** ${places.slice(0, 3).map(p => p.name).join(', ')}`);
      if (rests.length) results.push(`🍽️ **Restaurantes:** ${rests.slice(0, 3).map(r => r.name).join(', ')}`);
      if (events.length) results.push(`📅 **Eventos:** ${events.slice(0, 3).map(e => e.name).join(', ')}`);
      
      if (results.length) response = results.join('\n\n');
      else response = `🤔 No encontré información exacta sobre "${query}". Puedo ayudarte con:\n\n• Recomendaciones de playas 🏖️\n• Restaurantes y gastronomía 🍽️\n• Eventos y actividades 📅\n• Itinerarios de viaje 📋\n• Senderismo y rutas 🥾\n• Consejos de seguridad 🆘\n\n¿Sobre qué tema te gustaría preguntar?`;
    }

    this.addMessage('bot', response);
  },

  init() {
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSend');

    const send = () => {
      const text = input?.value?.trim();
      if (!text) return;
      this.addMessage('user', text);
      input.value = '';
      this.processQuery(text);
    };

    if (sendBtn) sendBtn.addEventListener('click', send);
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') send();
      });
    }

    // Suggested questions (only add once)
    const suggestions = ['¿Qué playas me recomiendas?', 'Busco restaurantes canarios', '¿Qué eventos hay?', 'Plan para 3 días en Tenerife'];
    setTimeout(() => {
      const chatMsgs = document.getElementById('chatMessages');
      if (chatMsgs && chatMsgs.children.length <= 1) {
        // Check if suggestions already exist to prevent duplicates
        const existingSuggestions = chatMsgs.parentElement.querySelector('.suggestions-bar');
        if (existingSuggestions) return;
        
        const div = document.createElement('div');
        div.className = 'suggestions-bar';
        div.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;padding:8px 16px';
        div.innerHTML = suggestions.map(s => `<button class="tag" data-suggestion="${s}">${s}</button>`).join(' ');
        chatMsgs.parentElement.querySelector('.chat-header')?.after(div);
        
        div.addEventListener('click', (e) => {
          const btn = e.target.closest('.tag');
          if (!btn) return;
          const text = btn.dataset.suggestion;
          if (input) input.value = text;
          sendBtn?.click();
        });
      }
    }, 100);
  }
};
