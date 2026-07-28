/* ===== ITINERARY PLANNER PAGE ===== */

window.TEPages = window.TEPages || {};
window.TEPages.itinerary = {
  days: 3,
  preferences: 'mix',

  render() {
    return `
      <div class="fade-in">
        <h1 class="section-title">📋 Planificador de Itinerarios</h1>
        <p class="section-subtitle">Crea un plan personalizado según tus días y preferencias</p>

        <div class="card" style="margin-bottom:20px">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px">
            <div>
              <label class="text-sm text-muted" style="display:block;margin-bottom:6px">📅 Duración del viaje</label>
              <select class="input" id="itDays">
                <option value="1">1 día</option>
                <option value="2">2 días</option>
                <option value="3" selected>3 días</option>
                <option value="4">4 días</option>
                <option value="5">5 días</option>
                <option value="7">1 semana</option>
              </select>
            </div>
            <div>
              <label class="text-sm text-muted" style="display:block;margin-bottom:6px">🎯 Estilo de viaje</label>
              <select class="input" id="itStyle">
                <option value="aventura">Aventura / Naturaleza</option>
                <option value="cultura">Cultura / Historia</option>
                <option value="relax">Relax / Playas</option>
                <option value="mix" selected>Mixto (todo un poco)</option>
              </select>
            </div>
            <div>
              <label class="text-sm text-muted" style="display:block;margin-bottom:6px">&nbsp;</label>
              <button class="btn btn-primary w-full" id="generateItinerary">✨ Generar Itinerario</button>
            </div>
          </div>
        </div>

        <div id="itineraryResult">
          <div class="text-center text-muted" style="padding:40px">
            <span style="font-size:48px">🗺️</span>
            <p style="margin-top:12px">Configura los parámetros y pulsa "Generar Itinerario"</p>
          </div>
        </div>
      </div>
    `;
  },

  generate() {
    const days = parseInt(document.getElementById('itDays').value);
    const style = document.getElementById('itStyle').value;
    const data = window.TEData;

    const placeCategories = {
      aventura: ['naturaleza', 'ocio'],
      cultura: ['cultura'],
      relax: ['playas', 'ocio'],
      mix: ['playas', 'naturaleza', 'cultura', 'ocio']
    };

    const mealsByStyle = {
      aventura: ['canario', 'espanol'],
      cultura: ['canario', 'espanol', 'internacional'],
      relax: ['internacional', 'mexicano', 'japones'],
      mix: ['canario', 'espanol', 'internacional', 'mexicano', 'japones']
    };

    const categories = placeCategories[style] || placeCategories.mix;
    const mealCats = mealsByStyle[style] || mealsByStyle.mix;

    let html = `<div class="fade-in"><h2 class="section-title">Tu Itinerario de ${days} días en Tenerife</h2>`;
    html += `<p class="section-subtitle">Estilo: ${style} | Generado con datos reales de la app</p>`;

    const usedPlaces = [];
    const usedRests = [];

    for (let d = 1; d <= days; d++) {
      const availPlaces = data.places.filter(p => categories.includes(p.category) && !usedPlaces.includes(p.id));
      const availRests = data.restaurants.filter(r => mealCats.includes(r.category) && !usedRests.includes(r.id));

      // Pick morning activity
      const morningPlace = availPlaces.length > 0 ? availPlaces[d % availPlaces.length] : data.places[d % data.places.length];
      if (morningPlace) usedPlaces.push(morningPlace.id);

      // Pick afternoon activity
      const afternoonPlace = availPlaces.filter(p => p.id !== morningPlace?.id);
      const afternoon = afternoonPlace.length > 0 ? afternoonPlace[(d + 1) % afternoonPlace.length] : data.places[(d + 2) % data.places.length];
      if (afternoon && !usedPlaces.includes(afternoon.id)) usedPlaces.push(afternoon.id);

      // Pick restaurants
      const lunch = availRests.length > 0 ? availRests[d % availRests.length] : data.restaurants[d % data.restaurants.length];
      if (lunch && !usedRests.includes(lunch.id)) usedRests.push(lunch.id);
      const dinner = availRests.filter(r => r.id !== lunch?.id);
      const dinnerRest = dinner.length > 0 ? dinner[(d + 1) % dinner.length] : data.restaurants[(d + 2) % data.restaurants.length];
      if (dinnerRest && !usedRests.includes(dinnerRest.id)) usedRests.push(dinnerRest.id);

      html += `
        <div class="itinerary-day">
          <h4>📅 Día ${d}</h4>
          <div style="display:grid;gap:10px">
            <div style="display:flex;gap:8px;align-items:flex-start">
              <span>🌅</span>
              <div><strong>Mañana:</strong> ${morningPlace ? `${morningPlace.name} — ${morningPlace.description.split('.')[0]}. 📍 ${morningPlace.location}` : 'Tiempo libre para explorar'}</div>
            </div>
            <div style="display:flex;gap:8px;align-items:flex-start">
              <span>🍽️</span>
              <div><strong>Almuerzo:</strong> ${lunch ? `${lunch.name} (${lunch.price}) — ${lunch.specialties.slice(0, 2).join(', ')}` : 'Comida libre'}</div>
            </div>
            <div style="display:flex;gap:8px;align-items:flex-start">
              <span>🌆</span>
              <div><strong>Tarde:</strong> ${afternoon ? `${afternoon.name} — ${afternoon.description.split('.')[0]}. 📍 ${afternoon.location}` : 'Tiempo libre o descanso'}</div>
            </div>
            <div style="display:flex;gap:8px;align-items:flex-start">
              <span>🌃</span>
              <div><strong>Cena:</strong> ${dinnerRest ? `${dinnerRest.name} (${dinnerRest.price}) — ${dinnerRest.specialties.slice(0, 2).join(', ')}` : 'Cena libre'}</div>
            </div>
          </div>
          ${d < days ? '<div class="divider"></div>' : ''}
        </div>
      `;
    }

    // Add a map note
    html += `
      <div class="card" style="margin-top:12px">
        <div class="flex items-center gap-3">
          <span style="font-size:24px">💡</span>
          <div>
            <strong>Consejo</strong>
            <p class="text-muted text-sm">Para moverte entre lugares, alquila un coche o usa las guaguas (autobuses). El tiempo de conducción entre el sur y el norte es de aproximadamente 1 hora.</p>
          </div>
        </div>
      </div>
    </div>`;

    document.getElementById('itineraryResult').innerHTML = html;
    window.TEComponents.toast('✅ Itinerario generado con datos reales', 'success');
  },

  init() {
    const btn = document.getElementById('generateItinerary');
    if (btn) btn.addEventListener('click', () => this.generate());
  }
};
