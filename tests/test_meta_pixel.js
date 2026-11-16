/**
 * SUITE DE PRUEBAS UNITARIAS: META PIXEL (TRACKING & MARKETING ANALYTICS)
 * Proyecto: Chapa Tu Técnico
 * Estándares: TDD, Separación de Responsabilidades (SoC), WCAG 2.1 AA, CLS = 0, <= 250 líneas
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('====================================================');
console.log('🧪 SUITE DE PRUEBAS: INTEGRACIÓN META PIXEL & ANALYTICS');
console.log('====================================================\n');

let total = 0;
let passed = 0;

function test(description, fn) {
  total++;
  try {
    fn();
    console.log(`  ✓ [PASS] ${description}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ [FAIL] ${description}`);
    console.error(`    Detalle: ${err.message}`);
    process.exitCode = 1;
  }
}

const rootDir = path.resolve(__dirname, '..');
const parentDir = path.resolve(rootDir, '..');

// 1. Verificación de archivo fuente y Pixel ID canónico
test('Archivo fuente "Codigo meta.txt" existe y contiene el Pixel ID 2183375562544823', () => {
  let metaSourcePath = path.join(parentDir, 'Codigo meta.txt');
  if (!fs.existsSync(metaSourcePath)) {
    metaSourcePath = path.join(rootDir, 'Codigo meta.txt');
  }
  assert(fs.existsSync(metaSourcePath), 'El archivo fuente "Codigo meta.txt" debe existir');
  const content = fs.readFileSync(metaSourcePath, 'utf8');
  assert(content.includes('2183375562544823'), 'Debe contener el Pixel ID 2183375562544823');
  assert(content.includes('fbevents.js'), 'Debe referenciar fbevents.js');
});

// 2. Existencia del módulo utilitario desacoplado meta-pixel.js
test('El módulo utilitario meta-pixel.js existe en la raíz de chapatutecnico', () => {
  const pixelPath = path.join(rootDir, 'meta-pixel.js');
  assert(fs.existsSync(pixelPath), 'meta-pixel.js debe existir en chapatutecnico/');
});

// 3. Estándar de líneas (<= 250) y cero console.log en meta-pixel.js
test('meta-pixel.js cumple límite estricto de <= 250 líneas y contiene 0 console.log', () => {
  const pixelPath = path.join(rootDir, 'meta-pixel.js');
  assert(fs.existsSync(pixelPath), 'meta-pixel.js no encontrado');
  const code = fs.readFileSync(pixelPath, 'utf8');
  const lines = code.split('\n').length;
  assert(lines <= 250, `meta-pixel.js tiene ${lines} líneas (debe ser <= 250)`);
  assert(!code.includes('console.log'), 'meta-pixel.js no debe contener console.log');
  assert(!code.includes('debugger'), 'meta-pixel.js no debe contener debugger');
});

// 4. Lógica de inicialización y cola de eventos en meta-pixel.js
test('meta-pixel.js inicializa window.fbq con versión 2.0 y encola PageView para ID 2183375562544823', () => {
  const pixelPath = path.join(rootDir, 'meta-pixel.js');
  assert(fs.existsSync(pixelPath), 'meta-pixel.js no encontrado');
  const code = fs.readFileSync(pixelPath, 'utf8');

  // Ejecutar el script en un contexto controlado tipo navegador
  const mockDocument = {
    createElement: (tag) => ({ tagName: tag, async: false, src: '' }),
    getElementsByTagName: () => [{ parentNode: { insertBefore: () => {} } }],
    head: { appendChild: () => {} }
  };
  const mockWindow = {
    document: mockDocument
  };

  const fn = new Function('window', 'document', code);
  fn(mockWindow, mockDocument);

  assert(typeof mockWindow.fbq === 'function', 'window.fbq debe ser una función inicializada');
  assert(mockWindow.fbq.loaded === true, 'fbq.loaded debe ser true');
  assert(mockWindow.fbq.version === '2.0', 'fbq.version debe ser 2.0');
  assert(Array.isArray(mockWindow.fbq.queue), 'fbq.queue debe ser un array');

  // Verificar que la cola contenga init con el ID y PageView
  const initCall = mockWindow.fbq.queue.find(args => args[0] === 'init' && args[1] === '2183375562544823');
  assert(initCall, 'La cola de fbq debe contener la llamada init con ID 2183375562544823');

  const pageViewCall = mockWindow.fbq.queue.find(args => args[0] === 'track' && args[1] === 'PageView');
  assert(pageViewCall, 'La cola de fbq debe contener la llamada track PageView');
});

// 5. Exposición de fachada semántica window.ChapaPixel con manejo seguro de errores
test('meta-pixel.js expone window.ChapaPixel con métodos semánticos a prueba de fallos', () => {
  const pixelPath = path.join(rootDir, 'meta-pixel.js');
  assert(fs.existsSync(pixelPath), 'meta-pixel.js no encontrado');
  const code = fs.readFileSync(pixelPath, 'utf8');

  const mockDocument = {
    createElement: () => ({ async: false, src: '' }),
    getElementsByTagName: () => [{ parentNode: { insertBefore: () => {} } }],
    head: { appendChild: () => {} }
  };
  const mockWindow = { document: mockDocument };

  const fn = new Function('window', 'document', code);
  fn(mockWindow, mockDocument);

  assert(mockWindow.ChapaPixel, 'window.ChapaPixel debe estar expuesto');
  assert(typeof mockWindow.ChapaPixel.track === 'function', 'ChapaPixel.track debe ser función');
  assert(typeof mockWindow.ChapaPixel.trackPageView === 'function', 'ChapaPixel.trackPageView debe ser función');
  assert(typeof mockWindow.ChapaPixel.trackLead === 'function', 'ChapaPixel.trackLead debe ser función');
  assert(typeof mockWindow.ChapaPixel.trackContact === 'function', 'ChapaPixel.trackContact debe ser función');
  assert(typeof mockWindow.ChapaPixel.trackAddToCart === 'function', 'ChapaPixel.trackAddToCart debe ser función');
  assert(typeof mockWindow.ChapaPixel.trackInitiateCheckout === 'function', 'ChapaPixel.trackInitiateCheckout debe ser función');

  // Probar ejecución de métodos de fachada
  mockWindow.ChapaPixel.trackLead({ service: 'Electricidad', district: 'Miraflores' });
  const leadCall = mockWindow.fbq.queue.find(args => args[0] === 'track' && args[1] === 'Lead');
  assert(leadCall, 'ChapaPixel.trackLead debe registrar evento Lead');
  assert.strictEqual(leadCall[2].service, 'Electricidad');

  mockWindow.ChapaPixel.trackContact('whatsapp');
  const contactCall = mockWindow.fbq.queue.find(args => args[0] === 'track' && args[1] === 'Contact');
  assert(contactCall, 'ChapaPixel.trackContact debe registrar evento Contact');
});

// 6. Inyección diferida no bloqueante en layout.js
test('layout.js auto-inyecta meta-pixel.js con atributo defer y mantiene <= 250 líneas', () => {
  const layoutPath = path.join(rootDir, 'layout.js');
  const code = fs.readFileSync(layoutPath, 'utf8');
  const lines = code.split('\n').length;

  assert(lines <= 250, `layout.js tiene ${lines} líneas (debe ser <= 250)`);
  assert(!code.includes('console.log'), 'layout.js no debe contener console.log');
  assert(code.includes('meta-pixel.js'), 'layout.js debe referenciar e inyectar meta-pixel.js');
  assert(code.includes('.defer = true') || code.includes('defer'), 'La inyección debe ser diferida (defer)');
});

// 7. Optimización y accesibilidad en index.html (preconnect, defer, noscript CLS = 0, WCAG 2.1 AA)
test('index.html incluye preconnect a connect.facebook.net, script con defer y noscript CLS = 0', () => {
  const indexPath = path.join(rootDir, 'index.html');
  const html = fs.readFileSync(indexPath, 'utf8');
  const lines = html.split('\n').length;

  assert(lines <= 250, `index.html tiene ${lines} líneas (debe ser <= 250)`);
  assert(html.includes('https://connect.facebook.net'), 'index.html debe contener preconnect o referencia a connect.facebook.net');
  assert(html.includes('<script src="meta-pixel.js" defer></script>'), 'index.html debe cargar meta-pixel.js con defer');

  // Verificar elemento <noscript> y atributos a11y / CLS = 0
  const noscriptMatch = html.match(/<noscript>[\s\S]*?<img[\s\S]*?src=["']https:\/\/www\.facebook\.com\/tr\?id=2183375562544823[\s\S]*?<\/noscript>/i);
  assert(noscriptMatch, 'index.html debe contener el bloque <noscript> canónico con Pixel ID 2183375562544823');

  const noscriptContent = noscriptMatch[0];
  assert(noscriptContent.includes('style="display:none') || noscriptContent.includes('style="display: none'), 'La imagen en noscript debe tener display:none');
  assert(noscriptContent.includes('alt=""'), 'La imagen decorativa de tracking debe tener alt=""');
  assert(noscriptContent.includes('aria-hidden="true"'), 'La imagen de tracking debe tener aria-hidden="true" para WCAG 2.1 AA');
});

console.log('\n----------------------------------------------------');
console.log(`Resultados: ${passed}/${total} pruebas pasadas con éxito.`);
console.log('----------------------------------------------------');

if (passed !== total) {
  process.exit(1);
} else {
  console.log('\n🎉 TODAS LAS VERIFICACIONES DE META PIXEL PASARON AL 100%.\n');
}
