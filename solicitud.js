/* ==========================================================================
   Paso 1 · Describe tu problema (solicitud.html?tecnico=<id>[&urgencia=hoy])
   - Técnico y problemas frecuentes salen de js/data/demo.js.
   - El login se pide al ENVIAR y el borrador se conserva (UC-04).
   - Al enviar se crea la reserva (estado "Enviada") y se abre el chat (Paso 2).
   ========================================================================== */
(function () {
    'use strict';

    var KEY_BORRADOR = 'chapa_solicitud_borrador';

    function init() {
        var D = window.ChapaData, F = window.ChapaFlujo;
        var form = document.getElementById('form-consulta-cliente');
        if (!D || !F || !form) return;

        var borrador = F.leer(KEY_BORRADOR, null);
        var reservaPrevia = F.reserva();
        var tecnicoId = F.qs('tecnico') || (borrador && borrador.tecnicoId) || (reservaPrevia && reservaPrevia.tecnicoId) || D.tecnicoDemoId;
        var t = D.tecnico(tecnicoId) || D.tecnico(D.tecnicoDemoId);
        var s = D.servicio(t.servicio);
        var corto = t.nombre.split(' ')[0];
        var sesion = F.sesion();

        // --- Técnico ---
        var av = document.getElementById('sol-tec-avatar');
        av.src = t.avatar;
        av.alt = 'Foto de ' + t.nombre;
        document.getElementById('sol-tec-nombre').textContent = t.nombre;
        document.getElementById('sol-tec-titulo').textContent = t.titulo + ' · ' + s.nombre;
        document.getElementById('sol-tec-rating').textContent = '★ ' + t.rating.toFixed(1) + ' (' + t.resenas + ')';
        document.getElementById('sol-tec-respuesta').textContent = 'Responde en ' + t.respuesta;
        document.getElementById('form-heading').textContent = 'Cuéntale a ' + corto + ' qué pasa';
        document.getElementById('sol-back').href = 'tecnico.html?id=' + t.id;
        document.getElementById('sol-back-text').textContent = 'Volver al perfil de ' + corto;
        document.getElementById('sol-otro').href = 'tecnicos.html?servicio=' + s.id;
        document.getElementById('sol-nota').textContent = sesion
            ? 'Se abrirá el chat con ' + corto + ' con este resumen. Pagas solo si aceptas la cotización.'
            : 'Al enviar te pediremos iniciar sesión; no perderás lo que escribiste. Pagas solo si aceptas la cotización.';

        // --- Problemas frecuentes de la especialidad ---
        var chipsBox = document.getElementById('sol-chips');
        chipsBox.innerHTML = s.problemas.concat(['Otro problema']).map(function (p) {
            return '<button type="button" class="chip-item" aria-pressed="false" data-chip="' + F.esc(p) + '">' +
                '<span class="chip-icon" aria-hidden="true">' + (p === 'Otro problema' ? '+' : s.icono) + '</span>' +
                '<span class="chip-label">' + F.esc(p) + '</span><span class="chip-check" aria-hidden="true"></span></button>';
        }).join('');
        function marcarChip(chip, on) {
            chip.classList.toggle('is-selected', on);
            chip.setAttribute('aria-pressed', on ? 'true' : 'false');
            chip.querySelector('.chip-check').textContent = on ? '✓' : '';
        }
        chipsBox.addEventListener('click', function (e) {
            var chip = e.target.closest('.chip-item');
            if (!chip) return;
            marcarChip(chip, !chip.classList.contains('is-selected'));
            document.getElementById('chips-error').textContent = '';
        });

        // --- Detalle ---
        var textarea = document.getElementById('consulta-mensaje');
        var counter = document.getElementById('char-counter');
        textarea.addEventListener('input', function () {
            counter.textContent = textarea.value.length + ' / 300';
            document.getElementById('chips-error').textContent = '';
        });

        // --- Fotos (vista previa local; máx. 3) ---
        var fotos = [];
        var fileInput = document.getElementById('consulta-file-input');
        var slots = document.getElementById('photo-slots-container');
        function renderFotos() {
            slots.innerHTML = fotos.map(function (f, i) {
                return '<div class="photo-slot-item is-filled"><img src="' + f.url + '" alt="Foto adjunta ' + (i + 1) + '" class="slot-preview-image" width="80" height="80">' +
                    '<button type="button" class="btn-remove-photo" data-i="' + i + '" aria-label="Quitar foto ' + (i + 1) + '">×</button></div>';
            }).join('');
            document.getElementById('photo-counter-badge').textContent = fotos.length + ' / 3 archivos';
            document.getElementById('upload-trigger').disabled = fotos.length >= 3;
        }
        document.getElementById('upload-trigger').addEventListener('click', function () { if (fotos.length < 3) fileInput.click(); });
        fileInput.addEventListener('change', function () {
            Array.prototype.slice.call(fileInput.files).forEach(function (file) {
                if (fotos.length < 3) fotos.push({ nombre: file.name, url: URL.createObjectURL(file) });
            });
            fileInput.value = '';
            renderFotos();
        });
        slots.addEventListener('click', function (e) {
            var b = e.target.closest('.btn-remove-photo');
            if (!b) return;
            fotos.splice(parseInt(b.dataset.i, 10), 1);
            renderFotos();
        });
        renderFotos();

        // --- Urgencia ---
        var fecha = document.getElementById('fecha-servicio');
        var manana = new Date();
        manana.setDate(manana.getDate() + 1);
        fecha.min = fecha.value = manana.toISOString().slice(0, 10);
        function setUrgencia(valor) {
            var hoy = valor !== 'programar';
            document.querySelector('input[name="urgencia"][value="' + (hoy ? 'hoy' : 'programar') + '"]').checked = true;
            document.getElementById('card-urgencia-hoy').classList.toggle('is-checked', hoy);
            document.getElementById('card-urgencia-programar').classList.toggle('is-checked', !hoy);
            document.getElementById('schedule-picker').hidden = hoy;
        }
        document.querySelectorAll('input[name="urgencia"]').forEach(function (r) {
            r.addEventListener('change', function () { setUrgencia(r.value); });
        });

        // --- Dirección ---
        var dir = document.getElementById('sol-direccion');
        dir.addEventListener('input', function () {
            dir.removeAttribute('aria-invalid');
            document.getElementById('direccion-error').textContent = '';
        });

        // --- Valores iniciales: borrador (tras el login) > parámetros > sesión ---
        if (borrador && borrador.tecnicoId === t.id) {
            chipsBox.querySelectorAll('.chip-item').forEach(function (c) { marcarChip(c, borrador.chips.indexOf(c.dataset.chip) > -1); });
            textarea.value = borrador.mensaje || '';
            counter.textContent = textarea.value.length + ' / 300';
            setUrgencia(borrador.urgencia);
            if (borrador.fecha) fecha.value = borrador.fecha;
            if (borrador.hora) document.getElementById('hora-servicio').value = borrador.hora;
            dir.value = borrador.direccion || '';
            if (sesion) document.getElementById('sol-aviso-login').hidden = false;
        } else {
            marcarChip(chipsBox.querySelector('.chip-item'), true);
            setUrgencia(F.qs('urgencia') === 'programar' ? 'programar' : 'hoy');
        }
        if (!dir.value && sesion) dir.value = (sesion.direccion || D.cliente.direccion) + ', ' + (sesion.distrito || D.cliente.distrito);

        function leerFormulario() {
            var urg = document.querySelector('input[name="urgencia"]:checked').value;
            return {
                tecnicoId: t.id,
                chips: Array.prototype.map.call(chipsBox.querySelectorAll('.chip-item.is-selected'), function (c) { return c.dataset.chip; }),
                mensaje: textarea.value.trim(),
                urgencia: urg,
                fecha: urg === 'programar' ? fecha.value : null,
                hora: urg === 'programar' ? document.getElementById('hora-servicio').value : null,
                direccion: dir.value.trim(),
                fotos: fotos.length
            };
        }

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var datos = leerFormulario();

            // Validación con el error junto al campo (Nielsen #9).
            if (!datos.chips.length && !datos.mensaje) {
                document.getElementById('chips-error').textContent = 'Elige al menos un problema o escribe un detalle.';
                chipsBox.querySelector('.chip-item').focus();
                return;
            }
            if (sesion && datos.direccion.length < 8) {
                dir.setAttribute('aria-invalid', 'true');
                document.getElementById('direccion-error').textContent = 'Escribe la dirección con calle, número y distrito.';
                dir.focus();
                return;
            }

            // Sin sesión: guardamos el borrador y vamos al login, que nos devuelve aquí.
            if (!sesion) {
                F.escribir(KEY_BORRADOR, datos);
                F.pedirLogin('Para enviar tu solicitud a ' + corto);
                return;
            }

            var cot = D.cotizacion(t.id);
            F.nuevaReserva(t.id);
            F.guardarReserva({
                estado: 'Enviada',
                monto: cot.monto,
                itemsCotizacion: cot.items,
                direccion: datos.direccion,
                problema: { chips: datos.chips, mensaje: datos.mensaje, urgencia: datos.urgencia, fecha: datos.fecha, hora: datos.hora, fotos: datos.fotos }
            });
            try { localStorage.removeItem(KEY_BORRADOR); } catch (_) {}

            var btn = document.getElementById('btn-submit-consulta');
            btn.disabled = true;
            btn.classList.add('is-submitting');
            document.getElementById('btn-submit-text').textContent = 'Enviando a ' + corto + '…';
            setTimeout(function () { location.href = 'chat.html'; }, 350);
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
