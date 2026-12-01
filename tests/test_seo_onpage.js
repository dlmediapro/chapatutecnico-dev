/**
 * SUITE DE PRUEBAS UNITARIAS: SEO ON-PAGE & JERARQUÍA SEMÁNTICA (WCAG 2.1 AA)
 * Proyecto: Chapa Tu Técnico
 * Valida: Title, Meta Description, H1 único, H2/H3 y Enlaces de Interlinking.
 */

const fs = require('fs');
const path = require('path');

let total = 0;
let passed = 0;
let failed = 0;

function assert(condition, testName, detail = '') {
  total++;
  if (condition) {
    passed++;
    console.log(`  ✓ [PASS] ${testName}`);
  } else {
    failed++;
    console.error(`  ✗ [FAIL] ${testName}`);
    if (detail) console.error(`    Detalle: ${detail}`);
  }
}

function loadHtml(fileName) {
  const filePath = path.join(__dirname, '..', fileName);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Archivo no encontrado: ${filePath}`);
  }
  return fs.readFileSync(filePath, 'utf8');
}

function getTitle(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? match[1].trim() : '';
}

function getMetaDescription(html) {
  const match = html.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i) ||
                html.match(/<meta\s+content=["']([\s\S]*?)["']\s+name=["']description["']/i);
  return match ? match[1].trim() : '';
}

function getH1s(html) {
  const matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  return matches.map(m => m[1].replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
}

function hasHeadingWithText(html, tag, expectedText) {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'gi');
  const matches = [...html.matchAll(regex)];
  return matches.some(m => {
    const text = m[1].replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    return text.toLowerCase().includes(expectedText.toLowerCase());
  });
}

function hasLink(html, targetHref) {
  // Acepta parámetros (?tipo=…): las plantillas usan la misma página para varias especialidades.
  const escaped = targetHref.replace(/\./g, '\\.');
  const regex = new RegExp('<a[^>]+href=["\']' + escaped + '(\\?[^"\']*)?["\']', 'i');
  return regex.test(html);
}

console.log('====================================================');
console.log('🧪 VERIFICACIÓN SEO ON-PAGE & JERARQUÍA SEMÁNTICA');
console.log('====================================================\n');

try {
  // --------------------------------------------------------------------------
  // 1. index.html
  // --------------------------------------------------------------------------
  console.log('📄 Comprobando index.html...');
  const indexHtml = loadHtml('index.html');
  const indexTitle = getTitle(indexHtml);
  const indexDesc = getMetaDescription(indexHtml);
  const indexH1s = getH1s(indexHtml);

  assert(
    indexTitle === 'Contratar Técnico de Confianza en Lima | Técnicos a Domicilio',
    'index.html: Title tag exacto',
    `Esperado: "Contratar Técnico de Confianza en Lima | Técnicos a Domicilio", Obtenido: "${indexTitle}"`
  );

  assert(
    indexDesc === 'Encuentra la mejor asistencia técnica para el hogar. Te ayudamos a contratar un técnico de confianza y técnicos a domicilio para cualquier necesidad.',
    'index.html: Meta description exacta',
    `Esperado: "Encuentra la mejor asistencia...", Obtenido: "${indexDesc}"`
  );

  assert(
    indexH1s.length === 1 && indexH1s[0].toLowerCase().includes('a domicilio en lima'),
    'index.html: Un solo <h1> con la intención de búsqueda ("a domicilio en Lima")',
    `H1s encontrados (${indexH1s.length}): ${JSON.stringify(indexH1s)}`
  );

  assert(
    hasHeadingWithText(indexHtml, 'h2', 'Cómo funciona') && hasHeadingWithText(indexHtml, 'h2', 'Lo que dicen nuestros clientes'),
    'index.html: <h2> "Cómo funciona" y "Lo que dicen nuestros clientes" (Fase 2)'
  );

  assert(
    indexHtml.includes('data-emergencia') && indexHtml.includes('class="hero-cta-primary"'),
    'index.html: Banner con CTA principal y acceso a Emergencia 24/7'
  );

  assert(
    hasLink(indexHtml, 'servicios.html') && hasLink(indexHtml, 'servicio.html'),
    'index.html: Interlinking hacia servicios.html y las páginas de cada servicio (servicio.html)'
  );

  // --------------------------------------------------------------------------
  // 2. servicios.html
  // --------------------------------------------------------------------------
  console.log('\n📄 Comprobando servicios.html...');
  const serviciosHtml = loadHtml('servicios.html');
  const serviciosTitle = getTitle(serviciosHtml);
  const serviciosDesc = getMetaDescription(serviciosHtml);
  const serviciosH1s = getH1s(serviciosHtml);

  assert(
    serviciosTitle === 'Servicio Técnico en Lima | Técnicos Verificados Precios',
    'servicios.html: Title tag exacto',
    `Esperado: "Servicio Técnico en Lima | Técnicos Verificados Precios", Obtenido: "${serviciosTitle}"`
  );

  assert(
    serviciosDesc === 'Conoce nuestro catálogo de servicio técnico en Lima. Trabajamos con profesionales garantizados, ofreciendo técnicos verificados y precios transparentes.',
    'servicios.html: Meta description exacta',
    `Esperado: "Conoce nuestro catálogo...", Obtenido: "${serviciosDesc}"`
  );

  assert(
    serviciosH1s.length === 1 && serviciosH1s[0].includes('Servicio Técnico en Lima de Calidad'),
    'servicios.html: Encabezado <h1> único con texto exacto',
    `H1s encontrados (${serviciosH1s.length}): ${JSON.stringify(serviciosH1s)}`
  );

  assert(
    hasHeadingWithText(serviciosHtml, 'h2', 'Especialidades Disponibles'),
    'servicios.html: Subencabezado <h2> "Especialidades Disponibles"'
  );

  assert(
    hasHeadingWithText(serviciosHtml, 'h3', 'Técnicos Verificados Precios'),
    'servicios.html: Subencabezado <h3> "Técnicos Verificados Precios"'
  );

  assert(
    hasLink(serviciosHtml, 'servicio.html') && hasLink(serviciosHtml, 'tecnicos.html') && !serviciosHtml.includes('href="404.html"'),
    'servicios.html: Interlinking hacia servicio.html y tecnicos.html, sin enlaces al 404'
  );

  // --------------------------------------------------------------------------
  // 3. servicio.html (plantilla única para las 12 especialidades)
  // --------------------------------------------------------------------------
  console.log('\n📄 Comprobando servicio.html...');
  const srvHtml = loadHtml('servicio.html');
  const srvH1s = getH1s(srvHtml);

  assert(
    getTitle(srvHtml).includes('a domicilio en Lima'),
    'servicio.html: Title con intención de búsqueda local ("a domicilio en Lima")'
  );
  assert(
    getMetaDescription(srvHtml).length >= 70,
    'servicio.html: Meta description presente'
  );
  assert(
    srvH1s.length === 1,
    'servicio.html: Un solo <h1>',
    `H1s encontrados (${srvH1s.length})`
  );
  assert(
    hasHeadingWithText(srvHtml, 'h2', '¿Qué incluye?') && hasHeadingWithText(srvHtml, 'h2', 'Preguntas frecuentes'),
    'servicio.html: <h2> "¿Qué incluye?" y "Preguntas frecuentes"'
  );
  assert(
    hasLink(srvHtml, 'tecnicos.html'),
    'servicio.html: CTA hacia la lista de técnicos'
  );
  assert(
    loadHtml('electricidad.html').includes('servicio.html?tipo=electricidad'),
    'electricidad.html: redirige a la plantilla (los enlaces antiguos no se rompen)'
  );

  // --------------------------------------------------------------------------
  // 4. solicitud.html (Paso 1 del flujo: no se indexa)
  // --------------------------------------------------------------------------
  console.log('\n📄 Comprobando solicitud.html...');
  const solHtml = loadHtml('solicitud.html');
  const solH1s = getH1s(solHtml);

  assert(
    solHtml.includes('<meta name="robots" content="noindex'),
    'solicitud.html: noindex (es un paso privado del flujo)'
  );
  assert(
    solH1s.length === 1,
    'solicitud.html: Un solo <h1>'
  );
  assert(
    solHtml.includes('data-stepper="1"'),
    'solicitud.html: Indicador de 5 pasos en el Paso 1'
  );
  assert(
    hasLink(solHtml, 'index.html') && hasLink(solHtml, 'tecnicos.html'),
    'solicitud.html: Salidas hacia inicio y hacia otros técnicos'
  );

} catch (err) {
  console.error('Error durante la ejecución de las pruebas:', err);
  process.exit(1);
}

console.log('\n----------------------------------------------------');
console.log(`Resultados: ${passed}/${total} pruebas pasadas con éxito.`);
console.log('----------------------------------------------------');

if (failed > 0) {
  process.exit(1);
}

