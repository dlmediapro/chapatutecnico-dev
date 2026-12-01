/**
 * Paso 5 · Servicio finalizado (finalizado.html)
 * Cierra el ciclo: confirmar → liberar el pago → calificar → comprobante (regla pico-final).
 */
(function () {
  'use strict';

  var METODO = { yape: 'Yape', plin: 'Plin', tarjeta: 'Tarjeta', efectivo: 'Efectivo' };

  function init() {
    var D = window.ChapaData, F = window.ChapaFlujo;
    if (!D || !F) return;
    if (!F.sesion()) { F.pedirLogin('Para cerrar tu servicio'); return; }

    var r = F.reservaOCrear();
    if (['Borrador', 'Enviada', 'Cotizada'].indexOf(r.estado) > -1) { location.replace('reserva.html'); return; }
    if (['Confirmada', 'EnCamino', 'EnServicio'].indexOf(r.estado) > -1) r = F.guardarReserva({ estado: 'Finalizada' });

    var t = D.tecnico(r.tecnicoId);
    var s = D.servicio(t.servicio);
    var corto = t.nombre.split(' ')[0];
    var efectivo = r.metodoPago === 'efectivo';

    document.getElementById('fin-sub').textContent = corto + ' marcó el servicio ' + r.codigo + ' como terminado.';
    document.getElementById('fin-ok').textContent = efectivo ? 'Sí, todo bien · ya le pagué' : 'Sí, todo bien · liberar el pago';
    document.getElementById('fin-cal-titulo').textContent = efectivo ? '¡Listo! Servicio cerrado' : '¡Listo! Pago liberado a ' + corto;
    document.getElementById('fin-cal-sub').textContent = 'Ayuda a otros clientes: ¿cómo te fue con ' + corto + '?';
    document.getElementById('fin-recontratar').textContent = 'Volver a contratar a ' + corto;
    document.getElementById('fin-recontratar').href = 'solicitud.html?tecnico=' + t.id;
    document.getElementById('fin-problema').href = 'soporte.html?reclamo=' + encodeURIComponent(r.codigo);

    document.getElementById('fin-codigo').textContent = r.codigo;
    document.getElementById('fin-servicio').textContent = s.nombre + (r.problema && r.problema.chips ? ' · ' + r.problema.chips.join(', ') : '');
    document.getElementById('fin-tecnico').textContent = t.nombre;
    document.getElementById('fin-fecha').textContent = new Date(r.actualizadoEn || Date.now()).toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' });
    document.getElementById('fin-metodo').textContent = METODO[r.metodoPago] || 'Yape';
    document.getElementById('fin-total').textContent = D.soles(r.monto);

    var secConfirmar = document.getElementById('fin-confirmar');
    var secCalificar = document.getElementById('fin-calificar');
    var secGracias = document.getElementById('fin-gracias');

    function mostrar(sec, foco) {
      [secConfirmar, secCalificar, secGracias].forEach(function (x) { x.hidden = x !== sec; });
      var h = document.getElementById(foco);
      if (h) h.focus();
    }

    if (r.estado === 'Calificada') mostrar(secGracias);
    else if (r.trabajoConfirmado) mostrar(secCalificar);

    document.getElementById('fin-ok').addEventListener('click', function () {
      r = F.guardarReserva({ trabajoConfirmado: true, pagoLiberadoEn: new Date().toISOString() });
      mostrar(secCalificar, 'fin-cal-titulo');
    });

    document.getElementById('fin-estrellas').addEventListener('change', function () {
      document.getElementById('fin-estrellas-err').textContent = '';
    });

    document.getElementById('fin-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var marcada = document.querySelector('input[name="estrellas"]:checked');
      if (!marcada) {
        document.getElementById('fin-estrellas-err').textContent = 'Elige de 1 a 5 estrellas.';
        document.getElementById('e5').focus();
        return;
      }
      r = F.guardarReserva({
        estado: 'Calificada',
        calificacion: { estrellas: parseInt(marcada.value, 10), comentario: document.getElementById('fin-comentario').value.trim() }
      });
      mostrar(secGracias, 'fin-gracias-titulo');
    });

    document.getElementById('fin-imprimir').addEventListener('click', function () { window.print(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
