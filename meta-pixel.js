/**
 * Chapa Tu Técnico - Módulo Desacoplado de Meta Pixel & Analítica de Marketing
 * ID Canónico: 2183375562544823
 * Estándares: Carga Asíncrona, Resiliencia ante Ad-blockers, Cero registros en consola, <= 250 líneas
 */
(function (window, document) {
  'use strict';

  var PIXEL_ID = '2183375562544823';

  // 1. Inicialización idempotente del snippet oficial de Meta Pixel
  if (!window.fbq) {
    var fbq = function () {
      if (fbq.callMethod) {
        fbq.callMethod.apply(fbq, arguments);
      } else {
        fbq.queue.push(arguments);
      }
    };
    if (!window._fbq) {
      window._fbq = fbq;
    }
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];

    var scriptElem = document.createElement('script');
    scriptElem.async = true;
    scriptElem.src = 'https://connect.facebook.net/en_US/fbevents.js';
    var firstScript = document.getElementsByTagName('script')[0];
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(scriptElem, firstScript);
    } else if (document.head) {
      document.head.appendChild(scriptElem);
    }

    window.fbq = fbq;
  }

  // 2. Registro seguro del evento base
  try {
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  } catch (e) {
    // Silencio operativo ante bloqueadores de rastreo en cliente
  }

  // 3. Fachada semántica de dominio para desacoplamiento total de la UI
  var ChapaPixel = {
    init: function (id) {
      try {
        if (window.fbq && id) {
          window.fbq('init', id);
        }
      } catch (e) {}
    },
    track: function (eventName, params) {
      try {
        if (window.fbq && eventName) {
          if (params && typeof params === 'object') {
            window.fbq('track', eventName, params);
          } else {
            window.fbq('track', eventName);
          }
        }
      } catch (e) {}
    },
    trackPageView: function () {
      this.track('PageView');
    },
    trackLead: function (serviceData) {
      this.track('Lead', serviceData || {});
    },
    trackContact: function (channel) {
      this.track('Contact', { channel: channel || 'general' });
    },
    trackAddToCart: function (item) {
      this.track('AddToCart', item || {});
    },
    trackInitiateCheckout: function (cart) {
      this.track('InitiateCheckout', cart || {});
    }
  };

  window.ChapaPixel = ChapaPixel;
  window.ChapaAnalytics = ChapaPixel;
})(typeof window !== 'undefined' ? window : this, typeof document !== 'undefined' ? document : {});
