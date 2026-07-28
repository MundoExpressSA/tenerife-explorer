/* ===== EMERGENCY PAGE ===== */

window.TEPages = window.TEPages || {};
window.TEPages.emergency = {
  data: [
    { icon: '🚑', name: 'Emergencias General', detail: '112', desc: 'Número único de emergencias (Policía, Ambulancia, Bomberos)' },
    { icon: '🏥', name: 'Hospital Universitario de Canarias', detail: '922 678 000', desc: 'C/ Ofra, s/n, La Laguna' },
    { icon: '🏥', name: 'Hospital de La Candelaria', detail: '922 602 000', desc: 'Ctra. del Rosario, 145, Santa Cruz' },
    { icon: '🏥', name: 'Hospital Costa Adeje', detail: '922 756 000', desc: 'Urgencias 24h, Costa Adeje' },
    { icon: '💊', name: 'Farmacia de Guardia', detail: 'Consulta en cada municipio', desc: 'Las farmacias rotan guardias 24h. Busca la más cercana' },
    { icon: '👮', name: 'Policía Nacional', detail: '091', desc: 'Comisarías en todas las ciudades principales' },
    { icon: '👮', name: 'Policía Local', detail: '092', desc: 'Asistencia municipal inmediata' },
    { icon: '🚒', name: 'Bomberos', detail: '080', desc: 'Emergencias de incendios y rescates' },
    { icon: '🆘', name: 'Protección Civil', detail: '112', desc: 'Emergencias y rescates en montaña y playa' },
    { icon: '🚗', name: 'Asistencia en Carretera', detail: '900 300 333', desc: 'Asistencia en autopistas y carreteras TF' }
  ],

  render() {
    return `
      <div class="fade-in">
        <h1 class="section-title">🆘 Emergencias</h1>
        <p class="section-subtitle">Teléfonos, hospitales y consejos de seguridad para tu visita</p>

        <div class="hero-section" style="background:linear-gradient(135deg,rgba(244,63,94,0.12),rgba(239,68,68,0.08));min-height:200px;margin-bottom:20px">
          <div style="text-align:center">
            <span style="font-size:48px">🆘</span>
            <h2 style="font-size:clamp(24px,4vw,32px);font-weight:900;margin-top:4px">Teléfono único: <span style="color:var(--coral)">112</span></h2>
            <p style="color:var(--text-muted)">Válido para toda la Unión Europea. Gratuito y disponible 24/7.</p>
          </div>
        </div>

        <div id="emergencyGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px">
          ${this.data.map(e => `
            <div class="emergency-card" onclick="navigator.clipboard.writeText('${e.detail.replace(/[^0-9]/g, '')}').then(()=>window.TEComponents.toast('Número copiado','success')).catch(()=>{})" style="cursor:pointer">
              <div class="emergency-icon" style="background:rgba(244,63,94,0.12);font-size:24px">${e.icon}</div>
              <div class="em-detail" style="flex:1">
                <strong>${e.name}</strong>
                <span>${e.detail}</span>
                <span class="text-dim text-xs" style="margin-top:2px">${e.desc}</span>
              </div>
              <span style="color:var(--text-dim)" title="Copiar">📋</span>
            </div>
          `).join('')}
        </div>

        <!-- Safety Tips -->
        <div style="margin-top:28px">
          <h2 class="section-title">Consejos de Seguridad</h2>
          <p class="section-subtitle">Recomendaciones para una visita segura y tranquila</p>
          <div class="card-grid">
            <div class="card">
              <strong style="font-size:16px">🪪 Documentación</strong>
              <p class="text-muted text-sm" style="margin-top:6px;line-height:1.6">Lleva siempre contigo una copia del pasaporte o DNI. Guarda los originales en la caja fuerte del hotel.</p>
            </div>
            <div class="card">
              <strong style="font-size:16px">🌡️ Protección solar</strong>
              <p class="text-muted text-sm" style="margin-top:6px;line-height:1.6">El sol en Canarias es fuerte incluso en invierno. Usa protector solar, sombrero y bebe agua con frecuencia.</p>
            </div>
            <div class="card">
              <strong style="font-size:16px">🏊 Bandera en playas</strong>
              <p class="text-muted text-sm" style="margin-top:6px;line-height:1.6">Respeta las banderas: verde (baño seguro), amarilla (precaución), roja (prohibido bañarse).</p>
            </div>
            <div class="card">
              <strong style="font-size:16px">🥾 Senderismo</strong>
              <p class="text-muted text-sm" style="margin-top:6px;line-height:1.6">No hagas senderismo solo. Lleva agua, calzado adecuado y avisa a alguien de tu ruta. El tiempo cambia rápido.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  init() {}
};
