/**
 * Perfil público del técnico: tecnico.html?id=<id>
 * Aquí se decide la confianza: verificación, reseñas y precio antes del primer contacto.
 */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function set(id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; }

  function init() {
    var D = window.ChapaData;
    if (!D) return;
    var t = D.tecnico(new URLSearchParams(location.search).get('id')) || D.tecnico(D.tecnicoDemoId);
    var s = D.servicio(t.servicio);
    var nombreCorto = t.nombre.split(' ')[0];

    document.title = t.nombre + ', ' + s.oficio + ' verificado | Chapa Tu Técnico';
    set('tp-nombre', t.nombre);
    set('tp-crumb-nombre', t.nombre);
    set('tp-titulo', t.titulo + ' · ' + s.nombre);
    set('tp-rating', t.rating.toFixed(1));
    set('tp-resenas', t.resenas);
    set('tp-respuesta', t.respuesta);
    set('tp-descripcion', t.descripcion);
    set('tp-anios', t.anios);
    set('tp-trabajos', t.resenas);
    set('tp-precio', 'S/ ' + t.precioDesde);
    set('tp-estado', t.estado === 'hoy' ? '🟢 Disponible hoy' : '🕒 Disponible mañana');
    document.getElementById('tp-estado').classList.toggle('is-amber', t.estado !== 'hoy');

    var avatar = document.getElementById('tp-avatar');
    avatar.src = t.avatar;
    avatar.alt = 'Foto de ' + t.nombre;

    var crumbS = document.getElementById('tp-crumb-servicio');
    crumbS.textContent = s.nombre;
    crumbS.href = 'servicio.html?tipo=' + s.id;
    document.getElementById('tp-crumb-tecnicos').href = 'tecnicos.html?servicio=' + s.id;
    document.getElementById('tp-otros').href = 'tecnicos.html?servicio=' + s.id;
    var cta = document.getElementById('tp-cta');
    cta.href = 'solicitud.html?tecnico=' + t.id;
    cta.textContent = 'Solicitar a ' + nombreCorto;

    document.getElementById('tp-especialidades').innerHTML = s.incluye.map(function (i) {
      return '<span class="tp-chip">' + s.icono + ' ' + esc(i.t) + '</span>';
    }).join('');
    document.getElementById('tp-distritos').innerHTML = t.distritos.map(function (d) {
      return '<span class="tp-chip">📍 ' + esc(d) + '</span>';
    }).join('');
    document.getElementById('tp-lista-resenas').innerHTML = t.resenasDestacadas.map(function (r) {
      return '<article class="tp-review">' +
        '<div class="tp-stars" aria-label="' + r.estrellas + ' de 5 estrellas">' + '★★★★★'.slice(0, r.estrellas) + '<span style="color:#3b5068">' + '★★★★★'.slice(r.estrellas) + '</span></div>' +
        '<p style="margin:6px 0 4px">"' + esc(r.texto) + '"</p>' +
        '<p class="flow-small">' + esc(r.autor) + ' · ' + esc(r.distrito) + ' · ' + esc(s.nombre) + '</p></article>';
    }).join('');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
