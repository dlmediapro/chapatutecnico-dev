/**
 * Chapa Tu Técnico — Flujo de contratación (compartido por los Pasos 1–5).
 * - Un solo indicador de 5 pasos.
 * - Un solo estado de la reserva (localStorage: chapa_reserva_activa).
 * - Una sola sesión (ctt_is_authenticated + ctt_profile), con retorno tras el login.
 * Requiere js/data/demo.js.
 */
(function (global) {
  'use strict';

  var KEY_RESERVA = 'chapa_reserva_activa';
  var PASOS = ['Describe tu problema', 'Cotización', 'Confirma y paga', 'Técnico en camino', 'Servicio finalizado'];

  function qs(name) {
    try { return new URLSearchParams(location.search).get(name); } catch (_) { return null; }
  }

  function leer(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function escribir(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Sesión ---------- */
  function sesion() {
    if (localStorage.getItem('ctt_is_authenticated') !== 'true') return null;
    return leer('ctt_profile', null);
  }

  function urlActual() {
    return location.pathname.split('/').pop() + location.search;
  }

  // Lleva al login y promete volver aquí (UC-04).
  function pedirLogin(motivo) {
    var url = 'login.html?returnUrl=' + encodeURIComponent(urlActual());
    if (motivo) url += '&motivo=' + encodeURIComponent(motivo);
    location.href = url;
  }

  // Solo acepta rutas internas del sitio (evita redirecciones abiertas).
  function returnUrlSegura(valor) {
    if (!valor) return null;
    if (!/^[a-z0-9-]+\.html(\?[^#]*)?$/i.test(valor)) return null;
    return valor;
  }

  /* ---------- Reserva ---------- */
  function reserva() { return leer(KEY_RESERVA, null); }

  function guardarReserva(patch) {
    var actual = reserva() || {};
    var nueva = Object.assign({}, actual, patch, { actualizadoEn: new Date().toISOString() });
    escribir(KEY_RESERVA, nueva);
    return nueva;
  }

  function nuevaReserva(tecnicoId) {
    var D = global.ChapaData;
    var t = D.tecnico(tecnicoId) || D.tecnico(D.tecnicoDemoId);
    var cot = D.cotizacion(t.id);
    var r = {
      codigo: 'CTT-804',
      tecnicoId: t.id,
      servicioId: t.servicio,
      estado: 'Borrador',
      monto: cot.monto,
      itemsCotizacion: cot.items,
      direccion: D.cliente.direccion + ', ' + D.cliente.distrito,
      creadoEn: new Date().toISOString()
    };
    escribir(KEY_RESERVA, r);
    return r;
  }

  // Devuelve la reserva vigente o crea una de demo con el técnico indicado (o Roberto).
  function reservaOCrear(tecnicoId) {
    var r = reserva();
    if (r && (!tecnicoId || r.tecnicoId === tecnicoId)) return r;
    return nuevaReserva(tecnicoId);
  }

  /* ---------- Indicador de 5 pasos ---------- */
  function renderStepper(el, actual) {
    if (!el) return;
    var html = '<ol class="flow-stepper-list">';
    PASOS.forEach(function (label, i) {
      var n = i + 1;
      var estado = n < actual ? 'is-done' : (n === actual ? 'is-current' : 'is-pending');
      html += '<li class="flow-step ' + estado + '"' + (n === actual ? ' aria-current="step"' : '') + '>' +
        '<span class="flow-step-num" aria-hidden="true">' + (n < actual ? '✓' : n) + '</span>' +
        '<span class="flow-step-label"><span class="sr-only">Paso ' + n + ' de 5' + (n < actual ? ' (completado)' : '') + ': </span>' + label + '</span>' +
        '</li>';
    });
    html += '</ol>';
    el.className = 'flow-stepper';
    el.setAttribute('aria-label', 'Progreso del servicio: paso ' + actual + ' de 5');
    el.innerHTML = html;
  }

  /* ---------- Header del flujo ---------- */
  function hidratarHeader() {
    var p = sesion();
    var nombre = p ? (p.nombre || ((p.firstname || '') + ' ' + (p.lastname || '')).trim()) : null;
    document.querySelectorAll('[data-session-name]').forEach(function (n) { n.textContent = nombre || 'Invitado'; });
    document.querySelectorAll('[data-session-meta]').forEach(function (n) {
      n.textContent = p ? ((p.distrito || 'Lima') + ' · Cliente verificado') : 'Sin sesión';
    });
  }

  function init() {
    document.querySelectorAll('[data-stepper]').forEach(function (el) {
      renderStepper(el, parseInt(el.getAttribute('data-stepper'), 10) || 1);
    });
    hidratarHeader();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  global.ChapaFlujo = {
    qs: qs, esc: esc, leer: leer, escribir: escribir,
    sesion: sesion, pedirLogin: pedirLogin, returnUrlSegura: returnUrlSegura,
    reserva: reserva, guardarReserva: guardarReserva, nuevaReserva: nuevaReserva, reservaOCrear: reservaOCrear,
    renderStepper: renderStepper, hidratarHeader: hidratarHeader
  };
})(window);
