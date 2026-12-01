/**
 * Paso 2 · Cotización (chat.html)
 * El monto nace aquí (cotización formal) y se repite idéntico en los Pasos 3, 4 y 5.
 */
(function () {
    'use strict';

    function hora(d) {
        return d.toLocaleTimeString('es-PE', { hour: 'numeric', minute: '2-digit' });
    }

    function init() {
        var D = window.ChapaData, F = window.ChapaFlujo;
        var stream = document.getElementById('chat-stream');
        if (!D || !F || !stream) return;

        // Los pasos 2–5 son del cliente con sesión (UC-04).
        if (!F.sesion()) { F.pedirLogin('Para ver tu cotización'); return; }

        var r = F.reservaOCrear();
        var t = D.tecnico(r.tecnicoId);
        var s = D.servicio(t.servicio);
        var corto = t.nombre.split(' ')[0];
        var cliente = (F.sesion().firstname) || D.cliente.firstname;
        var p = r.problema || { chips: [s.problemas[0]], mensaje: '', urgencia: 'hoy' };

        document.getElementById('chat-tec-avatar').src = t.avatar;
        document.getElementById('chat-active-tech-name').textContent = t.nombre;
        document.getElementById('chat-tec-sub').textContent = t.titulo + ' · En línea';
        document.getElementById('chat-llamar').setAttribute('aria-label', 'Llamar a ' + t.nombre);
        document.getElementById('chat-back').href = 'solicitud.html?tecnico=' + t.id;
        document.title = 'Paso 2 · Cotización con ' + t.nombre + ' | Chapa Tu Técnico';

        function burbuja(html, lado, extraClass) {
            var row = document.createElement('div');
            row.className = 'chat-bubble-row ' + (lado === 'out' ? 'msg-out' : 'msg-in');
            row.innerHTML = '<div class="chat-bubble ' + (extraClass || (lado === 'out' ? 'chat-user-msg' : 'tech-reply')) + '">' + html + '</div>';
            stream.appendChild(row);
            stream.scrollTop = stream.scrollHeight;
            return row;
        }

        // 1) Resumen de la solicitud (lo que escribió el cliente en el Paso 1)
        var urg = p.urgencia === 'programar'
            ? '📅 Programado: ' + (p.fecha || '') + ' · ' + (p.hora || '')
            : '⚡ Urgente: hoy, lo antes posible';
        burbuja(
            '<div class="summary-card-header"><span class="summary-card-badge">' + F.esc(urg) + '</span></div>' +
            '<h2 class="summary-title">' + s.icono + ' ' + F.esc((p.chips || []).join(' · ') || s.nombre) + '</h2>' +
            (p.mensaje ? '<p class="summary-desc">' + F.esc(p.mensaje) + '</p>' : '') +
            '<p class="summary-desc">📍 ' + F.esc(r.direccion || '') + '</p>',
            'out', 'chat-summary-card');

        function tarjetaCotizacion() {
            var items = (r.itemsCotizacion || D.cotizacion(t.id).items).map(function (i) {
                return '<li><span class="chk-icon" aria-hidden="true">✓</span> ' + F.esc(i) + '</li>';
            }).join('');
            var llegada = p.urgencia === 'programar' ? (p.fecha + ', ' + p.hora) : 'hoy, en 25 a 35 minutos';
            var row = burbuja(
                '<div class="cotizacion-card-head"><div class="cotizacion-badge"><span aria-hidden="true">🧾</span> <span>COTIZACIÓN ' + F.esc(r.codigo) + '</span></div><span class="cotizacion-tag-urgencia">Precio cerrado</span></div>' +
                '<div class="arrival-indicator"><span aria-hidden="true">⏱️</span> <span class="arrival-text"><strong>Llegada:</strong> ' + F.esc(llegada) + '</span></div>' +
                '<ul class="cotizacion-checklist" aria-label="Qué incluye">' + items + '</ul>' +
                '<div class="cotizacion-precio-box"><span class="cotizacion-precio-label">Total (sin sorpresas)</span>' +
                '<div class="cotizacion-precio-row"><span class="cotizacion-precio-simbolo">S/</span><span class="cotizacion-precio-valor">' + r.monto.toFixed(2) + '</span></div>' +
                '<span class="cotizacion-precio-nota">Pagas en el siguiente paso, con pago protegido o en efectivo al terminar.</span></div>' +
                '<div class="chat-cotizacion-actions flow-actions">' +
                '<button type="button" class="flow-btn flow-btn-primary flow-btn-block" id="btn-aceptar">Aceptar cotización · ' + D.soles(r.monto) + '</button>' +
                '<button type="button" class="flow-btn flow-btn-secondary flow-btn-block" id="btn-ajuste">Pedir un ajuste</button>' +
                '<a href="tecnicos.html?servicio=' + s.id + '" class="flow-link" style="justify-content:center">Buscar otro técnico</a></div>',
                'in', 'chat-cotizacion-card');
            row.querySelector('#btn-aceptar').addEventListener('click', function (e) {
                var b = e.currentTarget;
                b.disabled = true;
                b.textContent = 'Cotización aceptada ✓';
                F.guardarReserva({ estado: 'Cotizada', aceptadaEn: new Date().toISOString() });
                setTimeout(function () { location.href = 'reserva.html'; }, 400);
            });
            row.querySelector('#btn-ajuste').addEventListener('click', function () {
                var input = document.getElementById('chat-input-text');
                input.value = 'Hola ' + corto + ', ¿podrías ajustar la cotización? ';
                input.focus();
            });
        }

        function saludo() {
            burbuja('<p>¡Hola ' + F.esc(cliente) + '! Revisé tu solicitud. ' +
                (p.urgencia === 'programar' ? 'Puedo ir en la fecha que elegiste.' : 'Puedo ir hoy mismo.') +
                ' Te envío la cotización 👇</p><span class="tech-msg-time">' + hora(new Date()) + '</span>', 'in');
        }

        // 2) Respuesta del técnico: si recién se envió, se simula que escribe (estado visible, Nielsen #1)
        if (r.estado === 'Enviada' || r.estado === 'Borrador') {
            var escribiendo = burbuja('<p class="typing-dots" aria-label="' + F.esc(corto) + ' está escribiendo">' + F.esc(corto) + ' está escribiendo<span aria-hidden="true">…</span></p>', 'in');
            setTimeout(function () {
                escribiendo.remove();
                saludo();
                tarjetaCotizacion();
                r = F.guardarReserva({ estado: 'Cotizada', cotizadaEn: new Date().toISOString() });
            }, 1400);
        } else {
            saludo();
            tarjetaCotizacion();
        }

        // 3) Conversación simulada
        var respuestas = [
            [/material|incluye/, 'El monto de ' + D.soles(r.monto) + ' incluye la mano de obra y los materiales básicos. Si hiciera falta un repuesto mayor, te lo cotizo antes de comprarlo.'],
            [/tiempo|dura|demora/, 'El trabajo toma entre 35 y 50 minutos.'],
            [/boleta|factura|garant/, 'Sí, recibes boleta o factura electrónica y 30 días de garantía de Chapa Tu Técnico.'],
            [/ajust|precio|descuento|rebaja/, 'Entiendo. Revisa lo que incluye la cotización: es el precio justo para dejarlo seguro. Si prefieres, puedes elegir a otro técnico sin problema.']
        ];
        function enviar(texto) {
            burbuja('<p>' + F.esc(texto) + '</p><span class="user-msg-time">' + hora(new Date()) + ' ✓✓</span>', 'out');
            var low = texto.toLowerCase();
            var resp = 'Perfecto, ' + cliente + '. Cuando quieras, pulsa "Aceptar cotización" y paso a confirmar la visita.';
            respuestas.some(function (x) { if (x[0].test(low)) { resp = x[1]; return true; } return false; });
            setTimeout(function () {
                burbuja('<p>' + F.esc(resp) + '</p><span class="tech-msg-time">' + hora(new Date()) + '</span>', 'in');
            }, 700);
        }
        document.getElementById('chat-send-form').addEventListener('submit', function (e) {
            e.preventDefault();
            var input = document.getElementById('chat-input-text');
            var v = input.value.trim();
            if (!v) return;
            input.value = '';
            enviar(v);
        });
        document.getElementById('chat-quick-suggestions').addEventListener('click', function (e) {
            var b = e.target.closest('.suggestion-chip');
            if (b) enviar(b.dataset.msg);
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
