/**
 * Lista de técnicos por especialidad: tecnicos.html?servicio=<id>
 * Filtros: distrito, disponible hoy y búsqueda. Estado vacío siempre con salida.
 */
(function () {
  'use strict';

  var ESTRELLA = '<svg class="estrella-svg" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  function init() {
    var D = window.ChapaData;
    if (!D) return;
    var params = new URLSearchParams(location.search);
    var s = D.servicio(params.get('servicio')) || D.servicio('electricidad');
    var todos = D.tecnicosDe(s.id).slice().sort(function (a, b) {
      return (a.estado === 'hoy' ? 0 : 1) - (b.estado === 'hoy' ? 0 : 1) || b.rating - a.rating;
    });
    var estado = { distrito: 'todos', hoy: false, q: '' };

    var plural = s.oficio.charAt(0).toUpperCase() + s.oficio.slice(1) + (/[aeiou]$/.test(s.oficio) ? 's' : 'es');
    if (s.oficio.indexOf(' ') > -1) plural = 'Técnicos de ' + s.nombre.toLowerCase();
    document.title = plural + ' disponibles en Lima | Chapa Tu Técnico';
    document.getElementById('tecnicos-title').textContent = plural + ' disponibles en Lima';
    var crumb = document.getElementById('crumb-servicio');
    crumb.textContent = s.nombre;
    crumb.href = 'servicio.html?tipo=' + s.id;

    var select = document.getElementById('tecnicos-servicio');
    select.innerHTML = D.servicios.map(function (x) {
      return '<option value="' + x.id + '"' + (x.id === s.id ? ' selected' : '') + '>' + esc(x.nombre) + '</option>';
    }).join('');
    select.addEventListener('change', function () { location.href = 'tecnicos.html?servicio=' + select.value; });

    // Chips de distrito a partir de los técnicos de esta especialidad.
    var distritos = [];
    todos.forEach(function (t) { t.distritos.forEach(function (d) { if (distritos.indexOf(d) < 0) distritos.push(d); }); });
    distritos = distritos.slice(0, 6);
    var chips = document.getElementById('tecnicos-chips');
    chips.innerHTML = '<span class="filter-chip-label">Distrito:</span>' +
      '<button type="button" class="filter-chip active" data-district="todos" aria-pressed="true">Todos</button>' +
      distritos.map(function (d) { return '<button type="button" class="filter-chip" data-district="' + esc(d) + '" aria-pressed="false">' + esc(d) + '</button>'; }).join('') +
      '<button type="button" class="filter-chip filter-chip-status" data-status="hoy" aria-pressed="false">⚡ Disponible hoy</button>';

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.status) {
        estado.hoy = !estado.hoy;
        b.classList.toggle('active', estado.hoy);
        b.setAttribute('aria-pressed', String(estado.hoy));
      } else {
        estado.distrito = b.dataset.district;
        chips.querySelectorAll('[data-district]').forEach(function (c) {
          var on = c === b;
          c.classList.toggle('active', on);
          c.setAttribute('aria-pressed', String(on));
        });
      }
      render();
    });

    var search = document.getElementById('tecnicoSearch');
    search.addEventListener('input', function () { estado.q = norm(search.value.trim()); render(); });

    document.getElementById('btnResetFilters').addEventListener('click', function () {
      estado = { distrito: 'todos', hoy: false, q: '' };
      search.value = '';
      chips.querySelectorAll('button').forEach(function (c) {
        var on = c.dataset.district === 'todos';
        c.classList.toggle('active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      render();
    });

    function card(t) {
      var disponible = t.estado === 'hoy';
      return '<article class="tecnico-card">' +
        '<div class="tecnico-card-body">' +
          '<div class="tecnico-top">' +
            '<img class="tecnico-avatar" src="' + t.avatar + '" alt="Foto de ' + esc(t.nombre) + '" width="88" height="88" loading="lazy">' +
            '<div class="tecnico-top-text">' +
              '<h2 class="tecnico-nombre">' + esc(t.nombre) + '</h2>' +
              '<p class="tecnico-oficio">' + esc(t.titulo) + ' · ' + t.anios + ' años de experiencia</p>' +
              '<div class="tecnico-calificacion" aria-label="Calificación ' + t.rating.toFixed(1) + ' de 5, ' + t.resenas + ' reseñas">' + ESTRELLA +
                '<span>' + t.rating.toFixed(1) + '</span><span class="rating-count">(' + t.resenas + ' reseñas)</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="tecnico-tags">' +
            '<span class="badge-verificado"><span aria-hidden="true">✓</span> Verificado</span>' +
            '<span class="badge-status ' + (disponible ? 'disponible' : 'en-linea') + '"><span class="status-dot" aria-hidden="true"></span>' + (disponible ? 'Disponible hoy' : 'Disponible mañana') + '</span>' +
            '<span class="tecnico-tag-distrito">📍 ' + esc(t.distritos.join(' · ')) + '</span>' +
          '</div>' +
          '<p class="tecnico-descripcion">' + esc(t.descripcion) + '</p>' +
          '<div class="tecnico-footer-row">' +
            '<div class="tecnico-precio-box"><span class="tecnico-precio-label">Visita y diagnóstico</span><span class="tecnico-precio-monto">Desde S/ ' + t.precioDesde + '</span></div>' +
            '<div class="tecnico-actions">' +
              '<a href="tecnico.html?id=' + t.id + '" class="btn-tecnico-perfil" aria-label="Ver perfil y reseñas de ' + esc(t.nombre) + '">Ver perfil</a>' +
              '<a href="solicitud.html?tecnico=' + t.id + '" class="btn-tecnico-contratar" aria-label="Solicitar a ' + esc(t.nombre) + '">Solicitar</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
    }

    function render() {
      var lista = todos.filter(function (t) {
        if (estado.hoy && t.estado !== 'hoy') return false;
        if (estado.distrito !== 'todos' && t.distritos.indexOf(estado.distrito) < 0) return false;
        if (estado.q && norm(t.nombre + ' ' + t.distritos.join(' ') + ' ' + t.titulo).indexOf(estado.q) < 0) return false;
        return true;
      });
      document.getElementById('tecnicosGrid').innerHTML = lista.map(card).join('');
      document.getElementById('tecnicosEmptyState').classList.toggle('active', lista.length === 0);
      document.getElementById('tecnicosCount').textContent = lista.length === 0
        ? 'Sin resultados'
        : 'Mostrando ' + lista.length + ' de ' + todos.length + ' ' + (todos.length === 1 ? 'técnico' : 'técnicos');
    }

    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
