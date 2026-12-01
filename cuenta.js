/* ==========================================================
   Chapa Tu Técnico — Lógica Interactiva para "Mi Cuenta" (Cliente)
   ========================================================== */
(function() {
    'use strict';

    // Datos por defecto si no existen en localStorage
    // Persona de la demo: una sola clienta en toda la web (María González).
    var DEFAULT_PROFILE = {
        firstname: "María",
        lastname: "González",
        docType: "DNI",
        docNumber: "45879312",
        phone: "987 654 321",
        email: "maria.gonzalez@demo.pe",
        birthdate: "1991-03-14",
        emergencyContact: "999 112 334",
        distrito: "Santiago de Surco"
    };

    var DEFAULT_ADDRESSES = [
        {
            id: "addr_1",
            alias: "Casa",
            district: "Santiago de Surco",
            line: "Av. Primavera 1250, dpto. 302",
            reference: "Frente al parque Domodossola",
            isDefault: true
        },
        {
            id: "addr_2",
            alias: "Trabajo",
            district: "San Isidro",
            line: "Calle Las Begonias 441, piso 6",
            reference: "Cerca a la estación Canaval y Moreyra",
            isDefault: false
        }
    ];

    // Cargar del localStorage
    function getStoredProfile() {
        var raw = localStorage.getItem('ctt_profile');
        var stored = {};
        try { stored = raw ? JSON.parse(raw) : {}; } catch(e) {}
        // El login guarda solo lo básico: se completa con la persona demo sin pisar lo guardado.
        var p = Object.assign({}, DEFAULT_PROFILE, stored);
        if (stored.telefono && !stored.phone) p.phone = stored.telefono;
        return p;
    }

    function saveStoredProfile(data) {
        localStorage.setItem('ctt_profile', JSON.stringify(data));
    }

    function getStoredAddresses() {
        var raw = localStorage.getItem('ctt_addresses');
        if (!raw) return DEFAULT_ADDRESSES;
        try { return JSON.parse(raw); } catch(e) { return DEFAULT_ADDRESSES; }
    }

    function saveStoredAddresses(arr) {
        localStorage.setItem('ctt_addresses', JSON.stringify(arr));
    }

    // Toast de notificaciones
    function showToast(message, type) {
        var toast = document.getElementById('toast-notification');
        if (!toast) return;
        toast.textContent = message;
        toast.className = 'toast-notification show ' + (type || 'success');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(function() {
            toast.className = 'toast-notification';
        }, 3200);
    }

    // Inicialización de Tabs
    function setupTabs() {
        var tabButtons = document.querySelectorAll('.account-tabs-nav .tab-btn');
        var tabPanes = document.querySelectorAll('.account-tabs-container .tab-pane');

        tabButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var targetPaneId = btn.getAttribute('aria-controls');

                tabButtons.forEach(function(b) {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                tabPanes.forEach(function(p) {
                    p.classList.remove('active');
                    p.hidden = true;
                });

                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');

                var targetPane = document.getElementById(targetPaneId);
                if (targetPane) {
                    targetPane.classList.add('active');
                    targetPane.hidden = false;
                }
            });
        });
    }

    // Renderizar datos del perfil
    function renderProfile() {
        var profile = getStoredProfile();

        var fullName = (profile.firstname + " " + profile.lastname).trim();
        var displayFullName = document.getElementById('display-fullname');
        var displayPhone = document.getElementById('display-phone');
        var displayEmail = document.getElementById('display-email');

        if (displayFullName) displayFullName.textContent = fullName || "Usuario";
        if (displayPhone) displayPhone.textContent = profile.phone;
        if (displayEmail) displayEmail.textContent = profile.email;
        var displayDistrict = document.getElementById('display-district');
        if (displayDistrict) displayDistrict.textContent = (profile.distrito || 'Santiago de Surco') + ', Lima';

        var profileImg = document.getElementById('profile-img');
        if (profileImg && profile.picture) {
            profileImg.src = profile.picture;
            profileImg.style.objectFit = 'cover';
            profileImg.style.borderRadius = '50%';
        }

        var inputFirstname = document.getElementById('input-firstname');
        var inputLastname = document.getElementById('input-lastname');
        var inputDocType = document.getElementById('input-doc-type');
        var inputDocNumber = document.getElementById('input-doc-number');
        var inputPhone = document.getElementById('input-phone');
        var inputEmail = document.getElementById('input-email');
        var inputBirthdate = document.getElementById('input-birthdate');
        var inputEmergency = document.getElementById('input-emergency-contact');

        if (inputFirstname) inputFirstname.value = profile.firstname;
        if (inputLastname) inputLastname.value = profile.lastname;
        if (inputDocType) inputDocType.value = profile.docType;
        if (inputDocNumber) inputDocNumber.value = profile.docNumber;
        if (inputPhone) inputPhone.value = profile.phone;
        if (inputEmail) inputEmail.value = profile.email;
        if (inputBirthdate) inputBirthdate.value = profile.birthdate;
        if (inputEmergency) inputEmergency.value = profile.emergencyContact;
    }

    // Guardar cambios del perfil
    function setupProfileForm() {
        var form = document.getElementById('form-personal-data');
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            var data = {
                firstname: document.getElementById('input-firstname').value.trim(),
                lastname: document.getElementById('input-lastname').value.trim(),
                docType: document.getElementById('input-doc-type').value,
                docNumber: document.getElementById('input-doc-number').value.trim(),
                phone: document.getElementById('input-phone').value.trim(),
                email: document.getElementById('input-email').value.trim(),
                birthdate: document.getElementById('input-birthdate').value,
                emergencyContact: document.getElementById('input-emergency-contact').value.trim()
            };

            if (!data.firstname || !data.phone || !data.email) {
                showToast("Por favor completa los campos requeridos.", "error");
                return;
            }

            saveStoredProfile(data);
            renderProfile();
            showToast("✓ Tus datos se actualizaron correctamente.");
        });

        var btnReset = document.getElementById('btn-reset-profile');
        if (btnReset) {
            btnReset.addEventListener('click', function() {
                saveStoredProfile(DEFAULT_PROFILE);
                renderProfile();
                showToast("Datos restablecidos a los valores predeterminados.");
            });
        }
    }

    // Renderizar Direcciones
    function renderAddresses() {
        var addresses = getStoredAddresses();
        var container = document.getElementById('addresses-list-container');
        var counter = document.getElementById('address-counter');

        if (counter) counter.textContent = addresses.length;
        if (!container) return;

        if (addresses.length === 0) {
            container.innerHTML = '<div class="empty-state-card"><p>No tienes direcciones registradas todavía.</p></div>';
            return;
        }

        var html = '';
        addresses.forEach(function(addr) {
            html += 
            '<article class="address-card ' + (addr.isDefault ? 'is-default' : '') + '">' +
                '<div class="address-card-header">' +
                    '<div class="address-title-group">' +
                        '<h4>📍 ' + escapeHtml(addr.alias) + '</h4>' +
                        (addr.isDefault ? '<span class="badge-default">Principal</span>' : '') +
                    '</div>' +
                    '<button type="button" class="btn-delete-addr" data-id="' + addr.id + '" title="Eliminar dirección" aria-label="Eliminar dirección">🗑️</button>' +
                '</div>' +
                '<div class="address-card-body">' +
                    '<p class="addr-line"><strong>' + escapeHtml(addr.line) + '</strong></p>' +
                    '<p class="addr-district">Distrito: ' + escapeHtml(addr.district) + ', Lima</p>' +
                    (addr.reference ? '<p class="addr-ref">Ref: ' + escapeHtml(addr.reference) + '</p>' : '') +
                '</div>' +
                '<div class="address-card-footer">' +
                    (!addr.isDefault ? 
                        '<button type="button" class="btn-set-default" data-id="' + addr.id + '">Establecer como principal</button>' : 
                        '<span class="text-default-active">✓ Dirección predeterminada para visitas</span>') +
                '</div>' +
            '</article>';
        });

        container.innerHTML = html;

        container.querySelectorAll('.btn-delete-addr').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = btn.getAttribute('data-id');
                var updated = getStoredAddresses().filter(function(a) { return a.id !== id; });
                saveStoredAddresses(updated);
                renderAddresses();
                showToast("Dirección eliminada.");
            });
        });

        container.querySelectorAll('.btn-set-default').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = btn.getAttribute('data-id');
                var updated = getStoredAddresses().map(function(a) {
                    a.isDefault = (a.id === id);
                    return a;
                });
                saveStoredAddresses(updated);
                renderAddresses();
                showToast("Dirección principal actualizada.");
            });
        });
    }

    // Modal de Nueva Dirección
    function setupAddressModal() {
        var modal = document.getElementById('modal-address');
        var btnOpen = document.getElementById('btn-open-address-modal');
        var btnClose = document.getElementById('btn-close-address-modal');
        var btnCancel = document.getElementById('btn-cancel-address');
        var form = document.getElementById('form-new-address');

        if (!modal) return;

        if (btnOpen) {
            btnOpen.addEventListener('click', function() {
                if (typeof modal.showModal === 'function') {
                    modal.showModal();
                } else {
                    modal.setAttribute('open', '');
                }
            });
        }

        function closeModal() {
            if (typeof modal.close === 'function') {
                modal.close();
            } else {
                modal.removeAttribute('open');
            }
            if (form) form.reset();
        }

        if (btnClose) btnClose.addEventListener('click', closeModal);
        if (btnCancel) btnCancel.addEventListener('click', closeModal);

        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                var alias = document.getElementById('modal-addr-alias').value.trim();
                var district = document.getElementById('modal-addr-district').value;
                var line = document.getElementById('modal-addr-line').value.trim();
                var ref = document.getElementById('modal-addr-ref').value.trim();
                var isDef = document.getElementById('modal-addr-default').checked;

                if (!alias || !district || !line) {
                    showToast("Por favor completa los datos obligatorios de la dirección.", "error");
                    return;
                }

                var list = getStoredAddresses();
                if (isDef) {
                    list.forEach(function(a) { a.isDefault = false; });
                }

                list.push({
                    id: "addr_" + Date.now(),
                    alias: alias,
                    district: district,
                    line: line,
                    reference: ref,
                    isDefault: isDef || list.length === 0
                });

                saveStoredAddresses(list);
                renderAddresses();
                closeModal();
                showToast("✓ Dirección añadida con éxito.");
            });
        }
    }

    // Modal Cerrar Sesión
    function setupLogoutModal() {
        var modal = document.getElementById('modal-logout');
        var btnTrigger = document.getElementById('btn-logout-trigger');
        var btnCancel = document.getElementById('btn-cancel-logout');
        var btnConfirm = document.getElementById('btn-confirm-logout');

        if (!modal || !btnTrigger) return;

        btnTrigger.addEventListener('click', function() {
            if (typeof modal.showModal === 'function') modal.showModal();
            else modal.setAttribute('open', '');
        });

        function closeLogout() {
            if (typeof modal.close === 'function') modal.close();
            else modal.removeAttribute('open');
        }

        if (btnCancel) btnCancel.addEventListener('click', closeLogout);

        if (btnConfirm) {
            btnConfirm.addEventListener('click', function() {
                closeLogout();
                localStorage.removeItem('ctt_is_authenticated');
                localStorage.removeItem('ctt_profile');
                window.dispatchEvent(new Event('chapa-auth-updated'));
                showToast("Sesión cerrada. Redirigiendo al inicio...", "info");
                setTimeout(function() {
                    window.location.href = "index.html";
                }, 1200);
            });
        }
    }

    // Filtros de Historial
    function setupHistoryFilters() {
        var chips = document.querySelectorAll('.history-filters .filter-chip');
        var cards = document.querySelectorAll('#history-items-list .history-card');

        chips.forEach(function(chip) {
            chip.addEventListener('click', function() {
                var filter = chip.getAttribute('data-filter');

                chips.forEach(function(c) { c.classList.remove('active'); });
                chip.classList.add('active');

                cards.forEach(function(card) {
                    var status = card.getAttribute('data-status');
                    if (filter === 'all' || status === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }


    // ---- Mis servicios y pedidos (lee el mismo estado que el flujo) ----
    var ESTADOS = {
        Borrador:   { txt: 'Borrador', cta: 'Terminar solicitud', url: 'solicitud.html' },
        Enviada:    { txt: 'Esperando cotización', cta: 'Ver chat', url: 'chat.html' },
        Cotizada:   { txt: 'Cotización lista', cta: 'Ver cotización', url: 'chat.html' },
        Confirmada: { txt: 'Confirmado', cta: 'Ver seguimiento', url: 'seguimiento.html' },
        EnCamino:   { txt: 'Técnico en camino', cta: 'Ver seguimiento', url: 'seguimiento.html' },
        EnServicio: { txt: 'Técnico trabajando', cta: 'Ver seguimiento', url: 'seguimiento.html' },
        Finalizada: { txt: 'Terminado · falta calificar', cta: 'Calificar', url: 'finalizado.html' },
        Calificada: { txt: 'Finalizado', cta: 'Volver a contratar', url: null },
        Cancelada:  { txt: 'Cancelado', cta: 'Volver a solicitar', url: null }
    };
    var ACTIVOS = ['Enviada', 'Cotizada', 'Confirmada', 'EnCamino', 'EnServicio', 'Finalizada'];

    function leerJSON(k, f) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : f; } catch (e) { return f; } }

    function renderActividad() {
        var D = window.ChapaData;
        var r = leerJSON('chapa_reserva_activa', null);
        var pedidos = leerJSON('chapa_pedidos', []);
        var boxS = document.getElementById('act-servicio');
        var boxP = document.getElementById('act-pedidos');
        var chip = document.getElementById('account-activity-chip');
        var btn = document.getElementById('btn-active-request');

        if (boxS) {
            if (r && D && D.tecnico(r.tecnicoId)) {
                var t = D.tecnico(r.tecnicoId), s = D.servicio(t.servicio), e = ESTADOS[r.estado] || ESTADOS.Borrador;
                var url = e.url || ('solicitud.html?tecnico=' + t.id);
                boxS.innerHTML = '<a class="act-card' + (ACTIVOS.indexOf(r.estado) > -1 ? ' is-active' : '') + '" href="' + url + '">' +
                    '<img src="' + t.avatar + '" alt="" width="56" height="56">' +
                    '<span class="act-body"><strong>' + escapeHtml(r.codigo + ' · ' + s.nombre) + '</strong>' +
                    '<span>' + escapeHtml(t.nombre) + ' · S/ ' + Number(r.monto).toFixed(2) + '</span>' +
                    '<span class="act-estado">' + escapeHtml(e.txt) + '</span></span>' +
                    '<span class="act-cta">' + escapeHtml(e.cta) + ' →</span></a>';
                if (ACTIVOS.indexOf(r.estado) > -1) {
                    if (chip) chip.innerHTML = '<a href="' + url + '" class="active-order-chip"><span class="pulsing-dot"></span> ' + escapeHtml(r.codigo + ': ' + e.txt) + '</a>';
                    if (btn) { btn.href = url; btn.textContent = e.cta; }
                }
            } else {
                boxS.innerHTML = '<p class="act-empty">Aún no tienes servicios. <a href="servicios.html">Solicitar un técnico</a></p>';
            }
        }
        if (boxP) {
            boxP.innerHTML = pedidos.length ? pedidos.map(function (p) {
                var n = p.items.reduce(function (a, it) { return a + (it.cantidad || 1); }, 0);
                return '<a class="act-card" href="pedido.html?id=' + encodeURIComponent(p.id) + '">' +
                    '<img src="' + escapeHtml(p.items[0].imagen) + '" alt="" width="56" height="56" class="is-product">' +
                    '<span class="act-body"><strong>' + escapeHtml(p.id) + ' · ' + n + (n === 1 ? ' producto' : ' productos') + '</strong>' +
                    '<span>S/ ' + Number(p.total).toFixed(2) + '</span><span class="act-estado">' + escapeHtml(p.estado) + ' · llega en 2–5 días hábiles</span></span>' +
                    '<span class="act-cta">Ver pedido →</span></a>';
            }).join('') : '<p class="act-empty">Aún no tienes pedidos. <a href="tienda.html">Ir a Tienda Chapa</a></p>';
        }
    }

    document.addEventListener('DOMContentLoaded', function() {
        // Mi cuenta es privada: sin sesión, al login (y de vuelta aquí).
        if (localStorage.getItem('ctt_is_authenticated') !== 'true') {
            location.replace('login.html?returnUrl=cuenta.html&motivo=' + encodeURIComponent('Para ver tu cuenta'));
            return;
        }
        renderActividad();
        setupTabs();
        renderProfile();
        setupProfileForm();
        renderAddresses();
        setupAddressModal();
        setupLogoutModal();
        setupHistoryFilters();
    });
})();
