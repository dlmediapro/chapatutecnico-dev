/**
 * Fase 1 del rediseño UX: UN SOLO momento de pago.
 * - El pago del servicio vive en el Paso 3 (reserva.html).
 * - Seguimiento (Paso 4) ya no cobra: solo informa el estado.
 * - El monto sale de la cotización (js/data/demo.js) y es el mismo en todo el flujo.
 */
const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const leer = (f) => fs.readFileSync(path.join(rootDir, f), 'utf8');
const seguimiento = leer('seguimiento.html');
const seguimientoJs = leer('js/seguimiento.js');
const reserva = leer('reserva.html');
const reservaJs = leer('js/reserva.js');
const demo = leer('js/data/demo.js');

let passed = 0;
let total = 0;

function assertTest(name, condition, errorDetail = '') {
  total++;
  if (condition) {
    console.log(`  ✓ [PASS] ${name}`);
    passed++;
  } else {
    console.error(`  ✗ [FAIL] ${name}`);
    if (errorDetail) console.error(`    Detalle: ${errorDetail}`);
  }
}

console.log('====================================================');
console.log('🧪 VERIFICACIÓN: UN SOLO MOMENTO DE PAGO (Paso 3)');
console.log('====================================================\n');

// 1. Seguimiento ya no cobra
assertTest(
  'seguimiento.html NO contiene botón ni métodos de pago',
  !seguimiento.includes('btn-confirmar-pago') && !seguimiento.includes('data-method='),
  'Seguimiento aún muestra un botón o métodos de pago'
);
assertTest(
  'seguimiento.html es el Paso 4 del indicador de 5 pasos',
  seguimiento.includes('data-stepper="4"'),
  'Falta data-stepper="4"'
);
assertTest(
  'seguimiento.html muestra estado con línea de tiempo y región aria-live',
  seguimiento.includes('id="seg-timeline"') && seguimiento.includes('aria-live="polite"'),
  'Falta la línea de tiempo o el aviso accesible'
);
assertTest(
  'Chat y Llamar son acciones secundarias en seguimiento',
  seguimiento.includes('id="seg-chat"') && seguimiento.includes('id="seg-llamar"') && seguimiento.includes('flow-btn-secondary'),
  'Faltan las acciones de chat/llamar'
);
assertTest(
  'El mapa usa OpenStreetMap con atribución (sin la marca KEY REQUIRED)',
  seguimientoJs.includes('tile.openstreetmap.org') && seguimientoJs.includes('OpenStreetMap') && !seguimientoJs.includes('cartocdn'),
  'El mapa no usa OSM con atribución'
);

// 2. El pago vive en el Paso 3
assertTest(
  'reserva.html es el Paso 3 y ofrece Yape, Plin, Tarjeta y Efectivo',
  reserva.includes('data-stepper="3"') &&
  ['yape', 'plin', 'tarjeta', 'efectivo'].every((m) => reserva.includes(`value="${m}"`)),
  'Faltan métodos de pago o el indicador del Paso 3'
);
assertTest(
  'En computadora se muestra el QR; en el celular, número y monto para copiar',
  reserva.includes('pay-only-desktop') && reserva.includes('pay-only-mobile') && reserva.includes('img/pago/qr-demo.svg') && reserva.includes('data-copy="numero"'),
  'Falta la alternativa móvil al QR'
);
assertTest(
  'El QR de pago de demostración existe',
  fs.existsSync(path.join(rootDir, 'img/pago/qr-demo.svg')),
  'No existe img/pago/qr-demo.svg'
);
assertTest(
  'reserva.js valida la tarjeta con errores junto al campo y confirma la reserva',
  reservaJs.includes('aria-invalid') && reservaJs.includes("estado: 'Confirmada'") && reservaJs.includes("location.href = 'seguimiento.html'"),
  'reserva.js no valida o no confirma'
);
assertTest(
  'Mensaje de pago protegido visible',
  reserva.includes('Pago protegido'),
  'Falta el mensaje de pago protegido'
);

// 3. Un solo precio
assertTest(
  'La cotización de Roberto (desde S/ 80 + 5) da S/ 85 en la fuente única de datos',
  /tec\('roberto-rojas'[^\n]*'hoy', 80,/.test(demo) && demo.includes('monto: t.precioDesde + 5'),
  'La regla de precio cambió'
);

console.log('\n====================================================');
console.log(`📊 Resultados: ${passed}/${total} pruebas aprobadas.`);
console.log('====================================================');
if (passed !== total) process.exit(1);
