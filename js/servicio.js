/**
 * Plantilla de servicio por especialidad: servicio.html?tipo=<id>
 * Una sola página sirve las 12 especialidades (ninguna termina en el 404).
 */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function init() {
    var D = window.ChapaData;
    if (!D) return;
    var tipo = new URLSearchParams(location.search).get('tipo') || 'electricidad';
    var s = D.servicio(tipo) || D.servicio('electricidad');
    var urlTecnicos = 'tecnicos.html?servicio=' + s.id;

    document.title = s.titulo + ' | Chapa Tu Técnico';
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', s.bajada + ' Precio desde S/ ' + s.precioDesde + '. Pago protegido y 30 días de garantía.');
    var canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute('href', 'https://chapatutecnico.pe/servicio.html?tipo=' + s.id);

    document.getElementById('srv-crumb').textContent = s.nombre;
    document.getElementById('srv-kicker').innerHTML = '<span aria-hidden="true">' + s.icono + '</span> ' + esc(s.nombre);
    document.getElementById('srv-title').textContent = s.titulo;
    document.getElementById('srv-bajada').textContent = s.bajada;
    document.getElementById('srv-precio').textContent = 'S/ ' + s.precioDesde;
    var img = document.getElementById('srv-img');
    img.src = s.imagen;
    img.alt = 'Técnico de ' + s.nombre.toLowerCase() + ' de Chapa Tu Técnico trabajando';
    ['srv-cta', 'srv-techs-link'].forEach(function (id) { document.getElementById(id).href = urlTecnicos; });

    // Qué incluye: con foto si el servicio la tiene; si no, tarjeta con icono (nunca una foto que no corresponde).
    document.getElementById('srv-incluye').innerHTML = s.incluye.map(function (it) {
      var visual = it.img
        ? '<img src="' + it.img + '" alt="" width="400" height="300" loading="lazy">'
        : '<div class="srv-icon-tile" aria-hidden="true">' + s.icono + '</div>';
      return '<article class="detail-card">' + visual +
        '<h3>' + esc(it.t) + '</h3><p>' + esc(it.d) + '</p>' +
        '<a href="' + urlTecnicos + '" class="btn-solicitar-detail" aria-label="Solicitar ' + esc(it.t.toLowerCase()) + '">Solicitar</a></article>';
    }).join('');

    // Vista previa de técnicos (máx. 3), ordenados: disponibles hoy primero, luego por calificación.
    var tecs = D.tecnicosDe(s.id).slice().sort(function (a, b) {
      return (a.estado === 'hoy' ? 0 : 1) - (b.estado === 'hoy' ? 0 : 1) || b.rating - a.rating;
    }).slice(0, 3);
    document.getElementById('srv-techs').innerHTML = tecs.map(function (t) {
      return '<a class="srv-tech" href="tecnico.html?id=' + t.id + '">' +
        '<img src="' + t.avatar + '" alt="" width="64" height="64" loading="lazy">' +
        '<span><strong>' + esc(t.nombre) + '</strong>' +
        '<span class="srv-tech-meta">★ ' + t.rating.toFixed(1) + ' · ' + t.resenas + ' reseñas</span>' +
        '<span class="srv-tech-meta">' + (t.estado === 'hoy' ? '🟢 Disponible hoy' : '🕒 Disponible mañana') + ' · desde S/ ' + t.precioDesde + '</span></span></a>';
    }).join('');

    document.getElementById('srv-faq').innerHTML = D.faq.map(function (f) {
      return '<details class="srv-faq-item"><summary>' + esc(f.p) + '</summary><p>' + esc(f.r) + '</p></details>';
    }).join('');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
