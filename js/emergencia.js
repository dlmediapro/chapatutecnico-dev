/**
 * Emergencia 24/7 (UC-02): hoja accesible que se abre desde cualquier botón [data-emergencia].
 * Dos salidas: WhatsApp inmediato o pedido por la web con urgencia "hoy" y técnico disponible ya asignado.
 */
(function () {
  'use strict';

  var WHATSAPP = '51998204667';
  // Técnico disponible hoy más cercano por especialidad (demo; mañana lo decide la API por ubicación).
  var OPCIONES = [
    { id: 'electricidad', label: 'Sin luz / cortocircuito', icono: '⚡', tecnico: 'roberto-rojas' },
    { id: 'gasfiteria', label: 'Fuga de agua / atoro', icono: '🚰', tecnico: 'luis-huaman' },
    { id: 'cerrajeria', label: 'Me quedé afuera', icono: '🔑', tecnico: 'victor-mendoza' },
    { id: 'otro', label: 'Otro problema', icono: '🛠️', tecnico: null }
  ];
  var dialog = null;
  var elegido = OPCIONES[0];
  var origen = null;

  function construir() {
    dialog = document.createElement('dialog');
    dialog.className = 'emergencia-dialog';
    dialog.setAttribute('aria-labelledby', 'emergencia-titulo');
    dialog.setAttribute('aria-describedby', 'emergencia-desc');
    dialog.innerHTML =
      '<form method="dialog" class="emergencia-inner">' +
        '<button type="submit" class="emergencia-cerrar" aria-label="Cerrar">×</button>' +
        '<h2 id="emergencia-titulo" class="emergencia-titulo"><span aria-hidden="true">⚡</span> ¿Es una emergencia?</h2>' +
        '<p id="emergencia-desc" class="emergencia-desc">Te conectamos con el técnico disponible más cercano, a cualquier hora, en Lima Metropolitana.</p>' +
        '<fieldset class="emergencia-opciones"><legend>¿Qué pasó?</legend>' +
          OPCIONES.map(function (o, i) {
            return '<label class="emergencia-opcion"><input type="radio" name="emergencia-tipo" value="' + o.id + '"' + (i === 0 ? ' checked' : '') + '>' +
              '<span><span aria-hidden="true">' + o.icono + '</span> ' + o.label + '</span></label>';
          }).join('') +
        '</fieldset>' +
        '<a class="emergencia-btn is-whatsapp" id="emergencia-wa" target="_blank" rel="noopener noreferrer" href="#">Escribir por WhatsApp <small>(respuesta inmediata)</small></a>' +
        '<a class="emergencia-btn is-web" id="emergencia-web" href="#">Pedir por la web</a>' +
        '<p class="emergencia-nota">Atendemos 24/7 solo en Lima Metropolitana · <a href="cobertura.html">Ver cobertura</a></p>' +
        '<button type="submit" class="emergencia-volver">No es urgente, volver</button>' +
      '</form>';
    document.body.appendChild(dialog);

    dialog.addEventListener('change', function (e) {
      if (e.target.name !== 'emergencia-tipo') return;
      elegido = OPCIONES.filter(function (o) { return o.id === e.target.value; })[0];
      actualizarEnlaces();
    });
    // Clic fuera del contenido cierra (convención de los modales)
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', function () { if (origen) origen.focus(); });
    actualizarEnlaces();
  }

  function actualizarEnlaces() {
    var texto = 'Hola Chapa Tu Técnico, tengo una emergencia: ' + elegido.label.toLowerCase() + '.';
    dialog.querySelector('#emergencia-wa').href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto);
    dialog.querySelector('#emergencia-web').href = elegido.tecnico
      ? 'solicitud.html?tecnico=' + elegido.tecnico + '&urgencia=hoy'
      : 'servicios.html';
  }

  function abrir(e) {
    var btn = e.target.closest('[data-emergencia]');
    if (!btn) return;
    e.preventDefault();
    origen = btn;
    if (!dialog) construir();
    // Si el menú móvil está abierto, se cierra antes de mostrar la hoja.
    var nav = document.getElementById('navbar');
    if (nav && nav.classList.contains('open')) { var cerrar = document.getElementById('mobile-nav-close'); if (cerrar) cerrar.click(); }
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    var primero = dialog.querySelector('input[name="emergencia-tipo"]:checked');
    if (primero) primero.focus();
  }

  document.addEventListener('click', abrir);
})();
