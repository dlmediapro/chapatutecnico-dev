/**
 * Checkout de Tienda Chapa (compra.html): envío → pago → revisión, en una sola pantalla.
 * Se puede comprar como invitado. Al pagar se crea el pedido y se vacía el carrito.
 */
(function () {
  'use strict';

  var DISTRITOS = ['Barranco', 'Chorrillos', 'Jesús María', 'La Molina', 'Lince', 'Los Olivos', 'Magdalena', 'Miraflores', 'Pueblo Libre', 'San Borja', 'San Isidro', 'San Miguel', 'Santiago de Surco', 'Surquillo'];
  var CUPONES = { CHAPA20: 20, BIENVENIDA: 15 };

  function init() {
    var D = window.ChapaData, F = window.ChapaFlujo;
    var form = document.getElementById('ck-form');
    if (!D || !F || !form) return;

    var cart = F.leer('chapa_cart', []).filter(function (it) { return it.tipo !== 'servicio'; });
    if (!cart.length) {
      form.hidden = true;
      document.getElementById('ck-vacio').hidden = false;
      return;
    }

    // --- Sesión: datos guardados o invitado ---
    var ses = F.sesion();
    if (ses) {
      document.getElementById('ck-sesion').innerHTML = '<p>Comprando como <strong>' + F.esc(ses.nombre || ses.firstname) + '</strong>. Usamos tus datos guardados; puedes cambiarlos.</p>';
    }
    var sel = document.getElementById('ck-distrito');
    sel.insertAdjacentHTML('beforeend', DISTRITOS.map(function (d) { return '<option>' + d + '</option>'; }).join(''));
    if (ses) {
      document.getElementById('ck-nombre').value = ses.nombre || ((ses.firstname || '') + ' ' + (ses.lastname || '')).trim();
      document.getElementById('ck-celular').value = (ses.telefono || '').replace(/\s/g, '');
      document.getElementById('ck-email').value = ses.email || '';
      document.getElementById('ck-direccion').value = ses.direccion || '';
      sel.value = ses.distrito || '';
    }

    // --- Totales (mismas reglas que el carrito) ---
    var subtotal = cart.reduce(function (s, it) { return s + it.precio * (it.cantidad || 1); }, 0);
    var codigo = null;
    try { codigo = localStorage.getItem('chapa_applied_coupon'); } catch (_) {}
    var pct = codigo && CUPONES[codigo] ? CUPONES[codigo] : 0;
    var descuento = subtotal * pct / 100;
    var envio = subtotal >= D.envio.gratisDesde ? 0 : D.envio.costo;
    var total = Math.max(0, subtotal - descuento + envio);

    document.getElementById('ck-items').innerHTML = cart.map(function (it) {
      return '<li class="ck-item"><img src="' + F.esc(it.imagen) + '" alt="" width="56" height="56">' +
        '<span><strong>' + F.esc(it.nombre) + '</strong><span class="flow-small">Cantidad: ' + (it.cantidad || 1) + '</span></span>' +
        '<span class="ck-item-precio">' + D.soles(it.precio * (it.cantidad || 1)) + '</span></li>';
    }).join('');
    document.getElementById('ck-subtotal').textContent = D.soles(subtotal);
    if (pct) {
      document.getElementById('ck-descuento-row').hidden = false;
      document.getElementById('ck-descuento-label').textContent = 'Cupón ' + codigo + ' (-' + pct + '%)';
      document.getElementById('ck-descuento').textContent = '- ' + D.soles(descuento);
    }
    document.getElementById('ck-envio').textContent = envio === 0 ? 'Gratis' : D.soles(envio);
    document.getElementById('ck-total').textContent = D.soles(total);
    document.querySelectorAll('[data-total]').forEach(function (n) { n.textContent = D.soles(total); });

    // --- Método de pago ---
    var btn = document.getElementById('ck-pagar');
    function metodo() { return form.querySelector('input[name="metodo"]:checked').value; }
    function actualizar() {
      var m = metodo();
      document.getElementById('ck-panel-billetera').hidden = m === 'tarjeta';
      document.getElementById('ck-panel-tarjeta').hidden = m !== 'tarjeta';
      document.querySelectorAll('[data-billetera]').forEach(function (n) { n.textContent = m === 'plin' ? 'Plin' : 'Yape'; });
      btn.textContent = (m === 'tarjeta' ? 'Pagar ' : 'Ya pagué ') + D.soles(total);
    }
    form.querySelectorAll('input[name="metodo"]').forEach(function (i) { i.addEventListener('change', actualizar); });
    actualizar();

    form.addEventListener('click', function (e) {
      var b = e.target.closest('[data-copy]');
      if (!b) return;
      var v = b.dataset.copy === 'numero' ? D.pagoDemo.yape.replace(/\s/g, '') : total.toFixed(2);
      var ok = function () { b.textContent = 'Copiado ✓'; setTimeout(function () { b.textContent = 'Copiar'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(ok, ok); else ok();
    });

    var num = document.getElementById('card-num'), exp = document.getElementById('card-exp'), cvv = document.getElementById('card-cvv');
    num.addEventListener('input', function () { num.value = num.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '); });
    exp.addEventListener('input', function () { var v = exp.value.replace(/\D/g, '').slice(0, 4); exp.value = v.length > 2 ? v.slice(0, 2) + '/' + v.slice(2) : v; });
    cvv.addEventListener('input', function () { cvv.value = cvv.value.replace(/\D/g, '').slice(0, 4); });

    // --- Validación (error junto al campo, se limpia al escribir) ---
    function err(id, msg) {
      var input = document.getElementById(id);
      document.getElementById(id + '-err').textContent = msg || '';
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
      return !msg;
    }
    form.addEventListener('input', function (e) {
      if (e.target.id && document.getElementById(e.target.id + '-err')) err(e.target.id, '');
    });
    function valido() {
      var ok = true;
      ok = err('ck-nombre', document.getElementById('ck-nombre').value.trim().split(/\s+/).length >= 2 ? '' : 'Escribe tu nombre y apellido.') && ok;
      ok = err('ck-celular', /^9\d{8}$/.test(document.getElementById('ck-celular').value.replace(/\s/g, '')) ? '' : 'Celular de 9 dígitos que empiece con 9.') && ok;
      ok = err('ck-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(document.getElementById('ck-email').value.trim()) ? '' : 'Revisa el correo (ej.: nombre@correo.com).') && ok;
      ok = err('ck-direccion', document.getElementById('ck-direccion').value.trim().length >= 6 ? '' : 'Escribe la calle y el número.') && ok;
      ok = err('ck-distrito', sel.value ? '' : 'Elige tu distrito.') && ok;
      if (metodo() === 'tarjeta') {
        var mm = parseInt(exp.value.slice(0, 2), 10);
        ok = err('card-num', num.value.replace(/\s/g, '').length === 16 ? '' : 'Revisa el número: son 16 dígitos.') && ok;
        ok = err('card-exp', /^\d{2}\/\d{2}$/.test(exp.value) && mm >= 1 && mm <= 12 ? '' : 'Usa el formato MM/AA.') && ok;
        ok = err('card-cvv', /^\d{3,4}$/.test(cvv.value) ? '' : 'Son los 3 dígitos del reverso.') && ok;
      }
      return ok;
    }

    function diasHabiles(n) {
      var d = new Date(), c = 0;
      while (c < n) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) c++; }
      return d.toISOString();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valido()) {
        document.getElementById('ck-error').textContent = 'Revisa los campos marcados.';
        form.querySelector('[aria-invalid="true"]').focus();
        return;
      }
      document.getElementById('ck-error').textContent = '';
      btn.disabled = true;
      btn.textContent = 'Verificando el pago…';
      var pedidos = F.leer('chapa_pedidos', []);
      var id = 'TC-' + (1042 + pedidos.length);
      pedidos.unshift({
        id: id,
        items: cart,
        subtotal: subtotal, descuento: descuento, envio: envio, total: total,
        metodo: metodo(),
        nombre: document.getElementById('ck-nombre').value.trim(),
        direccion: document.getElementById('ck-direccion').value.trim() + ', ' + sel.value,
        estado: 'Confirmado',
        creadoEn: new Date().toISOString(),
        entregaDesde: diasHabiles(2),
        entregaHasta: diasHabiles(5)
      });
      setTimeout(function () {
        F.escribir('chapa_pedidos', pedidos);
        F.escribir('chapa_cart', []);
        try { localStorage.removeItem('chapa_applied_coupon'); } catch (_) {}
        window.dispatchEvent(new Event('chapa-cart-updated'));
        location.href = 'pedido.html?id=' + id;
      }, 1200);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
