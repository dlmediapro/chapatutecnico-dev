/**
 * Paso 4 · Técnico en camino (seguimiento.html)
 * Solo informa el estado (ya se pagó en el Paso 3). Lo que marca el técnico es lo que ve el cliente.
 */
(function () {
  'use strict';

  var ORDEN = ['Confirmada', 'EnCamino', 'EnServicio', 'Finalizada'];
  var METODO = { yape: 'Yape', plin: 'Plin', tarjeta: 'tarjeta', efectivo: 'efectivo al terminar' };

  function init() {
    var D = window.ChapaData, F = window.ChapaFlujo;
    if (!D || !F) return;
    if (!F.sesion()) { F.pedirLogin('Para ver el seguimiento de tu servicio'); return; }

    var r = F.reservaOCrear();
    // Si aún no se confirmó la reserva, el paso correcto es el 3.
    if (ORDEN.indexOf(r.estado) < 0 && r.estado !== 'Calificada') { location.replace('reserva.html'); return; }
    if (r.estado === 'Finalizada' || r.estado === 'Calificada') { location.replace('finalizado.html'); return; }
    if (r.estado === 'Confirmada') r = F.guardarReserva({ estado: 'EnCamino' });

    var t = D.tecnico(r.tecnicoId);
    var s = D.servicio(t.servicio);
    var corto = t.nombre.split(' ')[0];
    var efectivo = r.metodoPago === 'efectivo';

    document.getElementById('seg-avatar').src = t.avatar;
    document.getElementById('seg-tecnico').textContent = t.nombre;
    document.getElementById('seg-tecnico-meta').textContent = t.titulo + ' · ★ ' + t.rating.toFixed(1);
    document.getElementById('seg-llamar').setAttribute('aria-label', 'Llamar a ' + t.nombre);
    document.getElementById('seg-codigo').textContent = r.codigo;
    document.getElementById('seg-servicio').textContent = s.nombre + (r.problema && r.problema.chips ? ' · ' + r.problema.chips.join(', ') : '');
    document.getElementById('seg-direccion').textContent = r.direccion;
    document.getElementById('seg-pago').textContent = D.soles(r.monto) + ' · ' + (METODO[r.metodoPago] || 'Yape');
    var badge = document.getElementById('seg-pago-badge');
    badge.textContent = efectivo ? 'Pagas ' + D.soles(r.monto) + ' en efectivo al terminar' : '✓ Pagado ' + D.soles(r.monto) + ' · pago protegido';
    badge.classList.toggle('is-amber', efectivo);

    function pintar() {
      var i = ORDEN.indexOf(r.estado);
      document.querySelectorAll('#seg-timeline li').forEach(function (li, idx) {
        li.className = idx < i ? 'is-done' : (idx === i ? 'is-current' : '');
        if (idx === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
      var titulo = document.getElementById('seg-titulo');
      var detalle = document.getElementById('seg-detalle');
      var eta = document.getElementById('seg-eta');
      var dir = (r.direccion || '').split(',')[0];
      if (r.estado === 'EnCamino') {
        titulo.textContent = corto + ' está en camino';
        detalle.textContent = 'Llega en unos 20 minutos a ' + dir + '.';
        eta.textContent = 'Llegando en aprox. 20 min';
      } else if (r.estado === 'EnServicio') {
        titulo.textContent = corto + ' llegó y está trabajando';
        detalle.textContent = 'Cuando termine, te pediremos confirmar que todo quedó bien.';
        eta.textContent = 'En tu domicilio';
      }
      var cancelable = r.estado === 'Confirmada';
      document.getElementById('seg-cancelar').hidden = r.estado === 'EnServicio';
      document.getElementById('seg-cancelar-nota').textContent = cancelable
        ? 'Gratis hasta que el técnico salga.'
        : (r.estado === 'EnCamino' ? 'El técnico ya salió: si cancelas ahora se cobra la visita (S/ 30).' : '');
    }
    pintar();

    document.getElementById('seg-demo-siguiente').addEventListener('click', function () {
      var i = ORDEN.indexOf(r.estado);
      var sig = ORDEN[Math.min(i + 1, ORDEN.length - 1)];
      r = F.guardarReserva({ estado: sig });
      if (sig === 'Finalizada') { location.href = 'finalizado.html'; return; }
      pintar();
    });

    document.getElementById('seg-cancelar').addEventListener('click', function () {
      var cobro = r.estado === 'EnCamino' ? ' Como el técnico ya salió, se cobrará la visita (S/ 30).' : '';
      if (!window.confirm('¿Cancelar el servicio ' + r.codigo + '?' + cobro)) return;
      F.guardarReserva({ estado: 'Cancelada', canceladaEn: new Date().toISOString() });
      location.href = 'cuenta.html';
    });

    initMapa(corto);
  }

  function initMapa(nombre) {
    var el = document.getElementById('tracking-map');
    if (!el || typeof L === 'undefined') return;
    var origen = [-12.1221, -77.0315], tecnico = [-12.1285, -77.0195], destino = [-12.1385, -77.0142];
    var ruta = [origen, [-12.1245, -77.0270], [-12.1270, -77.0230], tecnico, [-12.1320, -77.0175], destino];
    var map = L.map(el, { center: tecnico, zoom: 14, scrollWheelZoom: false, zoomControl: false });
    // OpenStreetMap: no requiere clave; la atribución es obligatoria.
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    var linea = L.polyline(ruta, { color: '#22c55e', weight: 5, opacity: 0.95 }).addTo(map);
    var icono = function (cls, html, size, anchor) { return L.divIcon({ className: 'custom-map-icon ' + cls, html: html, iconSize: size, iconAnchor: anchor }); };
    L.marker(destino, { keyboard: false, interactive: false, icon: icono('map-icon-dest', '<div class="dest-icon-inner"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg></div>', [36, 36], [18, 32]) }).addTo(map);
    L.marker(tecnico, { keyboard: false, interactive: false, icon: icono('map-icon-tech', '<div class="tech-marker-wrapper"><div class="tech-name-pill">' + nombre + '</div><div class="tech-van-bubble"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 8h-3V4H1v13h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zm-5 1v3H3V6h12v3zm-9 9c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm12 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm1-6h-3V9.5h2.5l2 2.5V12z"/></svg></div></div>', [80, 56], [40, 48]) }).addTo(map);
    map.fitBounds(linea.getBounds(), { padding: [40, 40], maxZoom: 15 });
    setTimeout(function () { map.invalidateSize(); }, 200);
    window.addEventListener('resize', function () { map.invalidateSize(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
