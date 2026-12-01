/**
 * Vista de Detalle de Producto / Proceso de Compra (Figma Frame 1334:408)
 * Galería interactiva, Stepper de Cantidad, Persistencia en Carrito y Carrusel Relacionados
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'chapa_cart';

  // Datos base del producto principal
  var PRODUCTO_MAIN = {
    id: 'prod-taladro-dewalt',
    nombre: 'Taladro Percutor DWD024K',
    categoria: 'electricas',
    categoriaLabel: 'Herramientas Eléctricas',
    marca: 'DeWalt Industrial',
    precio: 279.90,
    stock: 'En stock',
    imagen: 'assets/img/productos/taladro_thumb_1.webp',
    alt: 'Taladro Percutor DWD024K profesional DeWalt'
  };

  // Helper de persistencia en localStorage
  function obtenerCarrito() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function guardarCarrito(cart) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
      window.dispatchEvent(new Event('chapa-cart-updated'));
    } catch (e) {}
  }

  // Anunciador accesible para lectores de pantalla
  function announceSR(mensaje) {
    var sr = document.getElementById('chapa-sr-announcer');
    if (sr) {
      sr.textContent = '';
      setTimeout(function () {
        sr.textContent = mensaje;
      }, 50);
    }
  }

  // Notificador flotante Toast accesible
  function showToast(mensaje, tipo) {
    var toast = document.getElementById('chapa-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'chapa-toast';
      toast.className = 'chapa-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = mensaje;
    toast.className = 'chapa-toast show' + (tipo === 'error' ? ' toast-error' : ' toast-success');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(function () {
      toast.className = 'chapa-toast';
    }, 2800);
  }

  // 1. Inicialización de Galería Interactiva
  function initGaleria() {
    var thumbButtons = document.querySelectorAll('.producto-thumb-btn');
    var mainImg = document.getElementById('producto-main-img');

    if (!mainImg || thumbButtons.length === 0) return;

    function activarThumbnail(btn) {
      thumbButtons.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      var newSrc = btn.getAttribute('data-img-src');
      var newAlt = btn.getAttribute('data-img-alt');

      if (newSrc && mainImg.src !== newSrc) {
        mainImg.style.opacity = '0.3';
        mainImg.style.transform = 'scale(0.97)';
        setTimeout(function () {
          mainImg.src = newSrc;
          if (newAlt) mainImg.alt = newAlt;
          mainImg.style.opacity = '1';
          mainImg.style.transform = 'scale(1)';
        }, 120);
      }
    }

    thumbButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activarThumbnail(this);
      });

      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activarThumbnail(this);
        }
      });
    });
  }

  // 2. Selector de Cantidad (Stepper)
  function initStepper() {
    var btnMinus = document.getElementById('btn-qty-minus');
    var btnPlus = document.getElementById('btn-qty-plus');
    var inputQty = document.getElementById('input-producto-qty');

    if (!btnMinus || !btnPlus || !inputQty) return;

    function clampQty(val) {
      var num = parseInt(val, 10);
      if (isNaN(num) || num < 1) return 1;
      if (num > 10) return 10;
      return num;
    }

    btnMinus.addEventListener('click', function () {
      var current = clampQty(inputQty.value);
      if (current > 1) {
        inputQty.value = current - 1;
        announceSR('Cantidad actualizada a ' + inputQty.value);
      }
    });

    btnPlus.addEventListener('click', function () {
      var current = clampQty(inputQty.value);
      if (current < 10) {
        inputQty.value = current + 1;
        announceSR('Cantidad actualizada a ' + inputQty.value);
      }
    });

    inputQty.addEventListener('change', function () {
      this.value = clampQty(this.value);
    });
  }

  // 3. Añadir Producto Principal al Carrito
  function initAddPrincipal() {
    var btnAdd = document.getElementById('btn-add-main');
    var inputQty = document.getElementById('input-producto-qty');

    if (!btnAdd) return;

    btnAdd.addEventListener('click', function () {
      var qty = inputQty ? Math.max(1, parseInt(inputQty.value, 10) || 1) : 1;
      var cart = obtenerCarrito();

      var existing = cart.find(function (item) {
        return item.id === PRODUCTO_MAIN.id;
      });

      if (existing) {
        existing.cantidad = (existing.cantidad || 1) + qty;
      } else {
        cart.push({
          id: PRODUCTO_MAIN.id,
          nombre: PRODUCTO_MAIN.nombre,
          precio: PRODUCTO_MAIN.precio,
          imagen: PRODUCTO_MAIN.imagen,
          cantidad: qty,
          tipo: 'producto',
          marca: PRODUCTO_MAIN.marca
        });
      }

      guardarCarrito(cart);

      // Feedback en botón
      var origText = btnAdd.innerHTML;
      btnAdd.classList.add('btn-added-pulse');
      btnAdd.innerHTML = '<span>¡Añadido (' + qty + ')! ✔</span>';
      btnAdd.disabled = true;

      showToast(qty + ' × ' + PRODUCTO_MAIN.nombre + ' añadido al carrito', 'success');
      announceSR(qty + ' unidades de ' + PRODUCTO_MAIN.nombre + ' añadidas al carrito');

      setTimeout(function () {
        btnAdd.classList.remove('btn-added-pulse');
        btnAdd.innerHTML = origText;
        btnAdd.disabled = false;
      }, 1600);
    });
  }

  // 4. Añadir Productos Relacionados al Carrito
  function initAddRelacionados() {
    var btnsRel = document.querySelectorAll('.btn-relacionado-add');

    btnsRel.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = this.getAttribute('data-id');
        var nombre = this.getAttribute('data-nombre');
        var precio = parseFloat(this.getAttribute('data-precio')) || 0;
        var img = this.getAttribute('data-img');

        var cart = obtenerCarrito();
        var existing = cart.find(function (item) { return item.id === id; });

        if (existing) {
          existing.cantidad = (existing.cantidad || 1) + 1;
        } else {
          cart.push({
            id: id,
            nombre: nombre,
            precio: precio,
            imagen: img,
            cantidad: 1,
            tipo: 'producto'
          });
        }

        guardarCarrito(cart);

        var origText = this.innerHTML;
        this.classList.add('btn-added-pulse');
        this.innerHTML = '<span>¡Añadido! ✔</span>';
        this.disabled = true;

        showToast(nombre + ' añadido al carrito', 'success');
        announceSR(nombre + ' añadido al carrito');

        var that = this;
        setTimeout(function () {
          that.classList.remove('btn-added-pulse');
          that.innerHTML = origText;
          that.disabled = false;
        }, 1600);
      });
    });
  }

  // 5. Navegación del Carrusel de Relacionados
  function initCarrusel() {
    var track = document.getElementById('relacionados-track');
    var btnNext = document.getElementById('btn-carousel-next');

    if (!track || !btnNext) return;

    btnNext.addEventListener('click', function () {
      var scrollAmount = 320;
      var maxScroll = track.scrollWidth - track.clientWidth;
      
      if (track.scrollLeft >= maxScroll - 20) {
        // Regresa al inicio si llegó al final
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    });
  }

  // 0. Ficha alimentada por datos: producto.html?id=<id> (los 9 productos tienen ficha; ninguno va al 404)
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function hidratarProducto() {
    var D = window.ChapaData;
    if (!D) return;
    var p = D.producto(new URLSearchParams(location.search).get('id')) || D.producto('prod-taladro-dewalt');
    var galeria = p.id === 'prod-taladro-dewalt'
      ? ['assets/img/productos/taladro_thumb_1.webp', 'assets/img/productos/taladro_thumb_2.webp', 'assets/img/productos/taladro_thumb_3.webp', 'assets/img/productos/taladro_thumb_4.webp']
      : [p.imagen];

    PRODUCTO_MAIN = { id: p.id, nombre: p.nombre, marca: p.marca, precio: p.precio, imagen: galeria[0] };

    document.title = p.nombre + ' · ' + p.marca + ' | Tienda Chapa';
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', p.nombre + ' ' + p.marca + ' a ' + D.soles(p.precio) + '. Envío a todo Lima en ' + D.envio.dias + '. Garantía de ' + p.garantia + '.');

    document.querySelector('.producto-title').textContent = p.nombre;
    document.querySelector('.producto-seller').innerHTML = esc(p.marca) + ' · Vendido por Chapa Tu Técnico, enviado por un <strong>proveedor aliado</strong>';
    document.querySelector('.producto-price').textContent = D.soles(p.precio);
    var envio = document.querySelector('.producto-envio-row');
    envio.innerHTML = '<span class="badge-envio-pill">🚚 Llega en ' + D.envio.dias + '</span>' +
      '<span class="producto-envio-nota">' + (p.precio >= D.envio.gratisDesde ? 'Envío gratis' : 'Envío S/ ' + D.envio.costo + ' · gratis desde S/ ' + D.envio.gratisDesde) + ' · Garantía ' + esc(p.garantia) + '</span>';
    var btnAdd = document.getElementById('btn-add-main');
    btnAdd.setAttribute('aria-label', 'Añadir ' + p.nombre + ' al carrito');

    // Galería: miniaturas solo si hay más de una foto
    var thumbsCol = document.querySelector('.producto-thumbs-col');
    var mainImg = document.getElementById('producto-main-img');
    mainImg.src = galeria[0];
    mainImg.alt = p.nombre + ' ' + p.marca;
    if (galeria.length < 2) {
      thumbsCol.hidden = true;
      document.querySelector('.producto-detail-grid').classList.add('sin-miniaturas');
    }

    // Descripción
    document.querySelector('.producto-specs-content').innerHTML =
      '<p class="specs-lead-product"><strong>Producto:</strong> ' + esc(p.nombre) + ' · ' + esc(p.marca) + '</p>' +
      '<div class="specs-body-text"><p>' + esc(p.descripcion) + '</p>' +
      '<p class="specs-warranty-highlight"><strong>Garantía de ' + esc(p.garantia) + '.</strong> Devoluciones hasta 7 días después de recibirlo.</p></div>';

    // Puente con el negocio de servicios: "¿Te lo instalamos?"
    if (p.instalacion) {
      var s = D.servicio(p.instalacion);
      var cross = document.createElement('div');
      cross.className = 'producto-instalacion';
      cross.innerHTML = '<p class="producto-instalacion-title">' + s.icono + ' ¿Necesitas que te lo instalen o lo usen por ti?</p>' +
        '<p class="producto-instalacion-text">Un técnico verificado de ' + esc(s.nombre.toLowerCase()) + ' lo hace por ti, desde S/ ' + s.precioDesde + '.</p>' +
        '<a class="producto-instalacion-btn" href="tecnicos.html?servicio=' + s.id + '">Ver técnicos de ' + esc(s.nombre.toLowerCase()) + '</a>';
      document.querySelector('.producto-buy-box').appendChild(cross);
    }

    // Relacionados: otros productos del catálogo (con ficha real)
    var otros = D.productos.filter(function (x) { return x.id !== p.id; })
      .sort(function (a, b) { return (b.categoria === p.categoria) - (a.categoria === p.categoria); })
      .slice(0, 6);
    document.getElementById('relacionados-track').innerHTML = otros.map(function (x) {
      var url = 'producto.html?id=' + x.id;
      return '<article class="relacionado-card" data-id="' + x.id + '">' +
        '<a href="' + url + '" class="relacionado-card-visual" aria-label="Ver ' + esc(x.nombre) + '"><div class="relacionado-img-box"><img src="' + x.imagen + '" alt="" width="289" height="289" loading="lazy"></div></a>' +
        '<div class="relacionado-card-info"><h3 class="relacionado-card-title"><a href="' + url + '" class="relacionado-title-link">' + esc(x.nombre) + ' · ' + esc(x.marca) + '</a></h3>' +
        '<div class="relacionado-price-row"><span class="relacionado-price-badge">' + D.soles(x.precio) + '</span></div>' +
        '<button type="button" class="btn-relacionado-add" data-id="' + x.id + '" data-nombre="' + esc(x.nombre) + '" data-precio="' + x.precio + '" data-img="' + x.imagen + '" aria-label="Añadir ' + esc(x.nombre) + ' al carrito"><span>Añadir al carrito</span></button></div></article>';
    }).join('');
  }

  // Inicialización al cargar el DOM
  document.addEventListener('DOMContentLoaded', function () {
    hidratarProducto();
    initGaleria();
    initStepper();
    initAddPrincipal();
    initAddRelacionados();
    initCarrusel();
  });
})();

