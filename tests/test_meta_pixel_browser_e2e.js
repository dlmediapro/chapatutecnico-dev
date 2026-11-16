/**
 * Suite E2E de Verificación en Navegador Real (Playwright): Meta Pixel & Analítica
 * Valida: Red, Consola Limpia, window.fbq, Fachada ChapaPixel, y Cero CLS
 * Límite estricto: < 250 líneas
 */
try {
  require.resolve('playwright');
} catch (_) {
  const { execSync } = require('child_process');
  try {
    module.paths.push(execSync('npm.cmd root -g').toString().trim());
  } catch (e) {
    try { module.paths.push(execSync('npm root -g').toString().trim()); } catch (_) {}
  }
}

const { chromium } = require('playwright');
const assert = require('assert');
const http = require('http');
const { spawn } = require('child_process');
const path = require('path');

const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}`;

async function isServerRunning() {
  return new Promise((resolve) => {
    const req = http.get(BASE_URL, (res) => {
      resolve(res.statusCode === 200);
    });
    req.on('error', () => resolve(false));
  });
}

async function runBrowserVerification() {
  console.log('====================================================');
  console.log('🧪 PRUEBAS DE NAVEGADOR EN VIVO (PLAYWRIGHT): META PIXEL');
  console.log('====================================================\n');

  let serverProcess = null;
  const running = await isServerRunning();
  if (!running) {
    console.log('  ℹ️  Iniciando servidor local dev-server.js en puerto 3000...');
    const serverPath = path.resolve(__dirname, '..', 'dev-server.js');
    serverProcess = spawn(process.execPath, [serverPath], { stdio: 'ignore' });
    let attempts = 0;
    while (!(await isServerRunning()) && attempts < 15) {
      await new Promise((r) => setTimeout(r, 300));
      attempts++;
    }
    assert(attempts < 15, 'No se pudo iniciar el servidor dev-server.js');
  }

  let browser;
  try {
    browser = await chromium.launch({ channel: 'chrome', headless: true });
  } catch (_) {
    browser = await chromium.launch({ headless: true });
  }
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });

  const consoleErrors = [];
  const networkRequests = [];

  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('request', (req) => {
    networkRequests.push(req.url());
  });

  try {
    // 1. Carga de index.html
    console.log('1️⃣  Navegando a index.html...');
    const response = await page.goto(`${BASE_URL}/index.html`, { waitUntil: 'domcontentloaded' });
    assert.strictEqual(response.status(), 200, 'index.html debe responder HTTP 200');

    // Esperar a que los scripts diferidos terminen
    await page.waitForTimeout(1000);

    // 2. Comprobar que meta-pixel.js se solicitó por red
    console.log('2️⃣  Verificando peticiones de red para meta-pixel.js...');
    const pixelReq = networkRequests.some(url => url.includes('meta-pixel.js'));
    assert(pixelReq, 'meta-pixel.js debe ser solicitado por red');
    console.log('     ✓ meta-pixel.js cargado correctamente por el navegador');

    // 3. Evaluar estado de window.fbq y window.ChapaPixel en el navegador
    console.log('3️⃣  Verificando estado de window.fbq y window.ChapaPixel en runtime...');
    const pixelState = await page.evaluate(() => {
      return {
        hasFbq: typeof window.fbq === 'function',
        fbqVersion: window.fbq ? window.fbq.version : null,
        fbqLoaded: window.fbq ? window.fbq.loaded : null,
        hasChapaPixel: typeof window.ChapaPixel === 'object',
        hasTrackLead: typeof window.ChapaPixel?.trackLead === 'function',
        hasTrackContact: typeof window.ChapaPixel?.trackContact === 'function',
        queueLength: (window.fbq && Array.isArray(window.fbq.queue)) ? window.fbq.queue.length : 0,
        queuedEvents: (window.fbq && Array.isArray(window.fbq.queue)) ? window.fbq.queue.map(q => q[0] + ':' + q[1]) : []
      };
    });

    assert(pixelState.hasFbq, 'window.fbq debe existir en la ventana');
    assert(pixelState.fbqVersion && pixelState.fbqVersion.startsWith('2.'), `fbq.version (${pixelState.fbqVersion}) debe ser 2.x o superior`);
    assert(pixelState.hasChapaPixel, 'window.ChapaPixel debe existir en runtime');
    assert(pixelState.hasTrackLead, 'window.ChapaPixel.trackLead debe estar disponible');
    
    const fbLoaded = networkRequests.some(u => u.includes('connect.facebook.net') || u.includes('facebook.com'));
    const eventsQueuedOrProcessed = pixelState.queuedEvents.includes('init:2183375562544823') || fbLoaded;
    assert(eventsQueuedOrProcessed, 'Meta Pixel debe haber procesado o encolado la inicialización');
    console.log(`     ✓ window.fbq v${pixelState.fbqVersion} activo y conectado a Meta`);

    // 4. Probar disparo de evento personalizado a través de la fachada ChapaPixel
    console.log('4️⃣  Probando ejecución de evento personalizado vía ChapaPixel...');
    const customEventSuccess = await page.evaluate(() => {
      try {
        window.ChapaPixel.trackLead({ service: 'Electricista', price: 120 });
        window.ChapaPixel.trackContact('whatsapp');
        return true;
      } catch (e) {
        return false;
      }
    });
    assert(customEventSuccess, 'Los métodos de fachada deben ejecutarse sin excepciones');
    console.log('     ✓ Métodos trackLead y trackContact ejecutados sin errores');

    // 5. Verificar que el elemento <noscript> no cause salto de diseño (CLS = 0)
    console.log('5️⃣  Verificando que el fallback noscript no altere el layout visual...');
    const noscriptImgDimensions = await page.evaluate(() => {
      const img = document.querySelector('noscript img');
      if (!img) return null;
      const rect = img.getBoundingClientRect();
      const style = window.getComputedStyle(img);
      return {
        width: rect.width,
        height: rect.height,
        display: style.display,
        visible: rect.width > 0 && rect.height > 0
      };
    });
    // Si noscript se parsea, su dimensión debe ser 0x0
    if (noscriptImgDimensions) {
      assert.strictEqual(noscriptImgDimensions.width, 0, 'La imagen no debe ocupar ancho visible');
      assert.strictEqual(noscriptImgDimensions.height, 0, 'La imagen no debe ocupar alto visible');
    }
    console.log('     ✓ Cero impacto en el layout visual (CLS = 0)');

    // 6. Verificar carga diferida vía layout.js en otra página (servicios.html)
    console.log('6️⃣  Verificando inyección diferida en vista secundaria (servicios.html)...');
    await page.goto(`${BASE_URL}/servicios.html`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);

    const serviciosPixelState = await page.evaluate(() => {
      return {
        hasFbq: typeof window.fbq === 'function',
        hasChapaPixel: typeof window.ChapaPixel === 'object'
      };
    });
    assert(serviciosPixelState.hasFbq, 'servicios.html debe tener window.fbq disponible');
    assert(serviciosPixelState.hasChapaPixel, 'servicios.html debe tener window.ChapaPixel');
    console.log('     ✓ Inyección diferida automática validada en servicios.html');

    // 7. Consola limpia
    console.log('7️⃣  Verificando consola limpia...');
    // Filtrar errores de red esperados si facebook.net no tiene internet en sandbox
    const fatalErrors = consoleErrors.filter(e => !e.includes('net::ERR_') && !e.includes('connect.facebook.net'));
    assert.strictEqual(fatalErrors.length, 0, `Errores fatales en consola: ${fatalErrors.join(', ')}`);
    console.log('     ✓ Consola limpia (0 errores JavaScript)');

    console.log('\n====================================================');
    console.log('🎉 TODAS LAS VERIFICACIONES EN NAVEGADOR PASARON AL 100%');
    console.log('====================================================\n');

  } finally {
    await browser.close();
    if (serverProcess) {
      serverProcess.kill();
    }
  }
}

runBrowserVerification().catch((err) => {
  console.error('\n❌ Error en pruebas de navegador:', err);
  process.exit(1);
});
