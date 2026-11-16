# Integración de Meta Pixel (Tracking & Analítica) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Integrar de manera óptima y desacoplada el código de seguimiento de Meta Pixel (ID `2183375562544823`) en la plataforma web "Chapa Tu Técnico", garantizando carga asíncrona no bloqueante, separación estricta de responsabilidades (SoC), accesibilidad WCAG 2.1 AA inalterada, cero saltos de diseño (CLS = 0) y cumplimiento del límite estricto de máximo 250 líneas por archivo con cero `console.log`.

**Architecture:** Se adopta un patrón de arquitectura limpia y desacoplamiento de analítica: en lugar de saturar el layout o mezclar llamadas de marketing dentro de componentes visuales, se construye un módulo independiente `meta-pixel.js` que encapsula la inicialización de `window.fbq`, el disparo del evento base `PageView`, y expone una fachada semántica de dominio `window.ChapaPixel` / `window.ChapaAnalytics` con métodos seguros (`track`, `trackLead`, `trackContact`, etc.) a prueba de bloqueadores de publicidad (ad-blockers). El motor de plantilla compartida `layout.js` se encarga de inyectar diferidamente este módulo en el `<head>` de forma automática para todas las vistas, mientras que el documento base `index.html` incorpora preconnect/dns-prefetch para optimizar la latencia de red y un elemento `<noscript>` blindado con `style="display:none"` y `aria-hidden="true"` que evita cualquier alteración del árbol de accesibilidad o salto de layout (CLS = 0).

**Tech Stack:** JavaScript Vanilla moderno (ES6+, IIFE, `document.createElement`, atributos `async`/`defer`), HTML5 semántico (`<noscript>`, `<link rel="preconnect">`, `<link rel="dns-prefetch">`), Meta Events Library (`https://connect.facebook.net/en_US/fbevents.js`), Node.js (test runner nativo `node:assert`, `node:fs`).

**Spec:** Requerimientos especificados en el prompt: archivo fuente "Codigo meta.txt", Pixel ID `2183375562544823`, separación estricta de responsabilidades (SoC), límite estricto de 250 líneas por archivo, cero `console.log`, no bloqueo del renderizado inicial, CLS = 0, WCAG 2.1 AA y verificación integral con tests unitarios.

## Global Constraints

- Prohibido el uso de librerías externas o dependencias npm pesadas para analítica; mantener JavaScript Vanilla puro y ligero.
- Preservar el límite estricto de máximo 250 líneas por archivo en todos los archivos intervenidos y creados (`index.html`, `layout.js`, `meta-pixel.js`, etc.).
- Ningún script puede ser bloqueante del parser HTML: todos los scripts externos deben cargar con `async` o `defer`.
- Cero saltos visuales (CLS = 0): el fallback `<noscript>` no debe ocupar espacio en el viewport ni alterar el renderizado geométrico.
- Cero `console.log`, variables huérfanas o código muerto en el código de producción.
- Accesibilidad WCAG 2.1 AA inalterada: la imagen de fallback en `<noscript>` debe tener `alt=""` y `aria-hidden="true"` para no contaminar a lectores de pantalla.
- Toda la batería de pruebas existente en `tests/` (12 suites existentes) debe continuar pasando al 100% sin regresiones.

## Review Focus

1. **Resiliencia ante Bloqueadores de Rastreo (Ad-blockers):** Extensiones como uBlock Origin o Brave Shields bloquean `connect.facebook.net`; la fachada `window.ChapaPixel` debe capturar cualquier fallo de red sin lanzar excepciones no controladas ni interrumpir la interacción del usuario.
2. **Impacto en LCP (Largest Contentful Paint) y FCP:** El script de Meta no debe competir con la descarga ni el decodificado del recurso LCP (`banner_principal.webp`); debe ejecutarse de forma diferida (`defer`/`async`) o en tiempo ocioso (`requestIdleCallback`).
3. **Mantenimiento del Límite de 250 Líneas en `layout.js`:** `layout.js` tiene actualmente 187 líneas; la inyección del script de analítica debe realizarse en un bloque quirúrgico conciso (< 10 líneas) para no superar las 200 líneas.
4. **Prevención de Disparos Duplicados de `PageView`:** Si una página carga tanto `layout.js` como inyecciones manuales, debe existir un candado de idempotencia (`data-injected` o flag en `window.ChapaPixel`) para evitar duplicidad de métricas.
5. **Alineación con el Contrato Exacto de "Codigo meta.txt":** El ID `2183375562544823` y los parámetros de inicialización deben coincidir exactamente con el archivo fuente.

---

### Task 1: Creación de la Suite de Pruebas Unitarias TDD (`tests/test_meta_pixel.js`)

**Files:**
- Create: `chapatutecnico/tests/test_meta_pixel.js`
- Modify: `chapatutecnico/package.json:10` (agregar `test_meta_pixel.js` a `npm test`)

**Interfaces:**
- Consumes: `Codigo meta.txt`, `chapatutecnico/layout.js`, `chapatutecnico/index.html`, `chapatutecnico/meta-pixel.js`
- Produces: Suite ejecutable con Node.js que valida:
  1. Extracción y coincidencia del Pixel ID `2183375562544823` desde `Codigo meta.txt`.
  2. Existencia de `meta-pixel.js` con límite <= 250 líneas y 0 `console.log`.
  3. Exposición de fachada `window.ChapaPixel` con métodos semánticos (`track`, `trackPageView`, `trackLead`, `trackContact`, `trackAddToCart`, `trackInitiateCheckout`).
  4. Carga no bloqueante (`defer` o `async`) en `layout.js` e `index.html`.
  5. Ausencia de CLS e impacto a WCAG 2.1 AA en `<noscript>`.
  6. Idempotencia y tolerancia a fallos cuando `fbq` es bloqueado por extensiones del navegador.

- [x] **Step 1: Escribir la prueba unitaria fallida `tests/test_meta_pixel.js`**

```javascript
const fs = require('fs');
const path = require('path');
const assert = require('assert');

// Validación de existencia de archivo meta-pixel.js
const rootDir = path.resolve(__dirname, '..');
const pixelJsPath = path.join(rootDir, 'meta-pixel.js');
assert(fs.existsSync(pixelJsPath), 'meta-pixel.js debe existir en la raíz de chapatutecnico');
```

- [x] **Step 2: Ejecutar la prueba para verificar que falla (Fase Roja TDD)**

Run: `node chapatutecnico/tests/test_meta_pixel.js`
Expected: FAIL con `AssertionError: meta-pixel.js debe existir en la raíz de chapatutecnico`

- [x] **Step 3: Registrar la nueva suite en `chapatutecnico/package.json`**

Modificar el script `"test"` en `chapatutecnico/package.json` para concatenar `&& node tests/test_meta_pixel.js`.

---

### Task 2: Implementación del Módulo de Analítica Desacoplado (`meta-pixel.js`)

**Files:**
- Create: `chapatutecnico/meta-pixel.js`
- Test: `chapatutecnico/tests/test_meta_pixel.js`

**Interfaces:**
- Consumes: Identificador de Pixel `2183375562544823` de `Codigo meta.txt`.
- Produces:
  - `window.fbq`: Función canónica de Meta Pixel inicializada con versión `'2.0'` y cola asíncrona.
  - `window.ChapaPixel`: Objeto singleton con firma:
    - `init(pixelId: string): void`
    - `track(eventName: string, params?: object): void`
    - `trackPageView(): void`
    - `trackLead(serviceData: object): void`
    - `trackContact(channel: string): void`
    - `trackAddToCart(item: object): void`
    - `trackInitiateCheckout(cart: object): void`

- [x] **Step 1: Implementar `meta-pixel.js` con el snippet canónico optimizado y la fachada de dominio**

El archivo debe implementar:
1. IIFE protector que previene colisiones y re-inicializaciones.
2. Carga asíncrona de `https://connect.facebook.net/en_US/fbevents.js`.
3. Inicialización de `fbq('init', '2183375562544823')` y `fbq('track', 'PageView')`.
4. Manejo seguro de errores en cada llamada (`try...catch` interno) para garantizar que si un ad-blocker bloquea `connect.facebook.net`, la app continúe funcionando fluidamente.
5. Cero `console.log` y longitud estrictamente menor a 100 líneas (< 250 líneas permitidas).

- [x] **Step 2: Ejecutar `test_meta_pixel.js` para verificar el paso de pruebas de módulo**

Run: `node chapatutecnico/tests/test_meta_pixel.js`
Expected: Pruebas unitarias de `meta-pixel.js` pasando en verde.

---

### Task 3: Integración en el Layout Principal (`layout.js`) y Base (`index.html`)

**Files:**
- Modify: `chapatutecnico/layout.js:155-165`
- Modify: `chapatutecnico/index.html:40-50, 95-100`
- Test: `chapatutecnico/tests/test_meta_pixel.js`
- Test: `chapatutecnico/tests/test_lcp_optimization.js`
- Test: `chapatutecnico/tests/test_performance_assets.js`

**Interfaces:**
- Consumes: `meta-pixel.js` desde la raíz.
- Produces:
  - `layout.js`: Inyección dinámica y diferida de `<script src="meta-pixel.js" defer></script>` en `<head>` durante la fase de inyección de cabecera (`part === 'header'`), con control de idempotencia para evitar inyecciones duplicadas.
  - `index.html`: Preconnect y DNS-prefetch hacia `https://connect.facebook.net`, inclusión de `meta-pixel.js` con `defer`, y bloque `<noscript>` invisible (`display: none; width: 0; height: 0; position: absolute; visibility: hidden;` con `alt=""` y `aria-hidden="true"`).

- [x] **Step 1: Modificar `layout.js` para auto-inyectar `meta-pixel.js` de forma diferida**

En la sección `if (part === 'header')`, verificar si no existe `script[src*="meta-pixel.js"]` y crearlo con `defer = true`, añadiéndolo a `document.head`.
Asegurar que `layout.js` no supere las 250 líneas (actualmente 187 líneas -> ~195 líneas).

- [x] **Step 2: Modificar `index.html` para soporte de preconnect, noscript y defer**

1. Agregar en `<head>`:
   ```html
   <link rel="preconnect" href="https://connect.facebook.net">
   <link rel="dns-prefetch" href="https://connect.facebook.net">
   ```
2. Agregar `<script src="meta-pixel.js" defer></script>` junto a `auth.js`.
3. Agregar `<noscript>` accesible y sin impacto de CLS:
   ```html
   <noscript><img height="1" width="1" style="display:none;position:absolute;visibility:hidden" src="https://www.facebook.com/tr?id=2183375562544823&ev=PageView&noscript=1" alt="" aria-hidden="true"></noscript>
   ```
4. Confirmar que `index.html` no supere las 250 líneas (actualmente 182 líneas -> ~187 líneas).

- [x] **Step 3: Ejecutar `test_meta_pixel.js`, `test_lcp_optimization.js` y `test_performance_assets.js`**

Run: `node chapatutecnico/tests/test_meta_pixel.js && node chapatutecnico/tests/test_lcp_optimization.js && node chapatutecnico/tests/test_performance_assets.js`
Expected: PASS en todas las pruebas sin advertencias ni regresiones de LCP, CLS o scripts bloqueantes.

---

### Task 4: Verificación Integral de Red, Consola, Build y Suite Completa

**Files:**
- Test: `chapatutecnico/tests/*`
- Verify: Inspección en Dev-server / Headless Browser (consola limpia, 0 errores CORS, 0 `console.log`).

**Interfaces:**
- Consumes: Todo el proyecto "Chapa Tu Técnico".
- Produces: Reporte de verificación integral con evidencia real antes de declarar la tarea terminada.

- [x] **Step 1: Ejecutar la suite completa de pruebas unitarias**

Run: `cd chapatutecnico && npm test`
Expected: PASS en el 100% de las pruebas (13 suites, 0 fallos).

- [x] **Step 2: Auditoría de código limpio: Cero `console.log` y verificación de límites de líneas**

Ejecutar análisis en PowerShell:
1. Buscar `console.log` en `meta-pixel.js`, `layout.js`, `main.js`, `auth.js`.
2. Verificar recuento de líneas (`<= 250`) en todos los archivos intervenidos.

- [x] **Step 3: Verificación de ejecución en vivo en navegador / dev-server**

Iniciar `dev-server.js` y comprobar que `index.html` carga `meta-pixel.js`, `window.fbq` se define correctamente, la cola almacena `PageView` y no existen errores en consola ni advertencias de bloqueo de renderizado.
