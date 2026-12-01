/**
 * Paso 3 · Confirma y paga (reserva.html) — el ÚNICO momento de pago del servicio.
 * Yape/Plin: en computadora se escanea el QR con el celular; en el celular se copia número y monto.
 */
(function () {
  'use strict';

  var TEXTO_BOTON = {
    yape: function (m) { return 'Ya pagué ' + m; },
    plin: function (m) { return 'Ya pagué ' + m; },
    tarjeta: function (m) { return 'Pagar ' + m; },
    efectivo: function () { return 'Confirmar reserva · pago en efectivo'; }
  };

  function init() {
    var D = window.ChapaData, F = window.ChapaFlujo;
    var form = document.getElementById('form-reserva');
    if (!D || !F || !form) return;
    if (!F.sesion()) { F.pedirLogin('Para confirmar tu reserva'); return; }

    var r = F.reservaOCrear();
    // Si ya está pagada, este paso no se repite: ir al seguimiento.
    if (['Confirmada', 'EnCamino', 'EnServicio'].indexOf(r.estado) > -1) { location.replace('seguimiento.html'); return; }

    var t = D.tecnico(r.tecnicoId);
    var s = D.servicio(t.servicio);
    var corto = t.nombre.split(' ')[0];
    var monto = D.soles(r.monto);
    var p = r.problema || {};

    document.getElementById('res-avatar').src = t.avatar;
    document.getElementById('res-tecnico').textContent = t.nombre;
    document.getElementById('res-tecnico-meta').textContent = t.titulo + ' · ★ ' + t.rating.toFixed(1);
    document.getElementById('res-servicio').textContent = s.nombre + ((p.chips && p.chips.length) ? ' · ' + p.chips.join(', ') : '');
    document.getElementById('res-cuando').textContent = p.urgencia === 'programar' ? (p.fecha + ', ' + p.hora) : 'Hoy, en 25 a 35 min';
    document.getElementById('res-direccion').textContent = r.direccion;
    document.getElementById('res-codigo').textContent = r.codigo;
    document.getElementById('res-total').textContent = monto;
    document.getElementById('res-numero').textContent = D.pagoDemo.yape;
    document.querySelectorAll('[data-monto]').forEach(function (n) { n.textContent = monto; });
    document.querySelectorAll('[data-tecnico-corto]').forEach(function (n) { n.textContent = corto; });

    var btn = document.getElementById('res-confirmar');
    var panels = { billetera: document.getElementById('panel-billetera'), tarjeta: document.getElementById('panel-tarjeta'), efectivo: document.getElementById('panel-efectivo') };

    function metodo() { return form.querySelector('input[name="metodo"]:checked').value; }
    function actualizar() {
      var m = metodo();
      panels.billetera.hidden = !(m === 'yape' || m === 'plin');
      panels.tarjeta.hidden = m !== 'tarjeta';
      panels.efectivo.hidden = m !== 'efectivo';
      document.querySelectorAll('[data-billetera]').forEach(function (n) { n.textContent = m === 'plin' ? 'Plin' : 'Yape'; });
      document.getElementById('res-shield').hidden = m === 'efectivo';
      btn.textContent = TEXTO_BOTON[m](monto);
      document.getElementById('res-error').textContent = '';
    }
    form.querySelectorAll('input[name="metodo"]').forEach(function (i) { i.addEventListener('change', actualizar); });
    actualizar();

    // Copiar número o monto (en el celular)
    form.addEventListener('click', function (e) {
      var b = e.target.closest('[data-copy]');
      if (!b) return;
      var valor = b.dataset.copy === 'numero' ? D.pagoDemo.yape.replace(/\s/g, '') : r.monto.toFixed(2);
      var listo = function () { b.textContent = 'Copiado ✓'; setTimeout(function () { b.textContent = 'Copiar'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(valor).then(listo, listo); else listo();
    });

    // Formato y validación de tarjeta (errores junto a cada campo)
    var num = document.getElementById('card-num'), exp = document.getElementById('card-exp'), cvv = document.getElementById('card-cvv');
    num.addEventListener('input', function () { num.value = num.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '); });
    exp.addEventListener('input', function () { var v = exp.value.replace(/\D/g, '').slice(0, 4); exp.value = v.length > 2 ? v.slice(0, 2) + '/' + v.slice(2) : v; });
    cvv.addEventListener('input', function () { cvv.value = cvv.value.replace(/\D/g, '').slice(0, 4); });
    function err(input, msg) {
      document.getElementById(input.id + '-err').textContent = msg;
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
      return !msg;
    }
    function tarjetaValida() {
      var ok = err(num, num.value.replace(/\s/g, '').length === 16 ? '' : 'Revisa el número: son 16 dígitos.');
      var mm = parseInt(exp.value.slice(0, 2), 10);
      ok = err(exp, /^\d{2}\/\d{2}$/.test(exp.value) && mm >= 1 && mm <= 12 ? '' : 'Usa el formato MM/AA.') && ok;
      ok = err(cvv, /^\d{3,4}$/.test(cvv.value) ? '' : 'Son los 3 dígitos del reverso.') && ok;
      return ok;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = metodo();
      if (m === 'tarjeta' && !tarjetaValida()) {
        form.querySelector('[aria-invalid="true"]').focus();
        return;
      }
      btn.disabled = true;
      btn.textContent = m === 'efectivo' ? 'Confirmando…' : 'Verificando el pago…';
      setTimeout(function () {
        F.guardarReserva({
          estado: 'Confirmada',
          metodoPago: m,
          pagoProtegido: m !== 'efectivo',
          pagadoEn: m === 'efectivo' ? null : new Date().toISOString(),
          confirmadaEn: new Date().toISOString()
        });
        location.href = 'seguimiento.html';
      }, 1300);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
