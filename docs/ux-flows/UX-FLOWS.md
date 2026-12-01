# UX Flows — Chapa Tu Técnico · Fase 0

> **Qué es esto:** la definición del flujo y la arquitectura de la web **antes** de tocar el código. Todo lo que se implemente en las Fases 1–5 sale de aquí.
> **Punto de partida:** auditoría heurística del 30/11/2026 (Nielsen + Krug) — **4/10**. El problema principal no era visual, era la **lógica del flujo de contratación**.

## 1. El problema en una frase

La web tenía todas las piezas de un marketplace (servicios, técnicos, chat, pago, seguimiento, tienda), pero **no estaban conectadas en un orden lógico**: 11 de 12 servicios terminaban en el 404, el pago aparecía en dos lugares, los precios no coincidían entre pantallas y cada página mostraba un usuario distinto.

## 2. Las 6 decisiones que ordenan todo

| # | Decisión | Problema que resuelve | Principio |
|---|---|---|---|
| 1 | **Dos embudos separados con un puente**: servicios (5 pasos) y tienda (carrito → checkout). El puente es *¿Necesitas que te lo instalen?* | Carrito que mezclaba un servicio con un taladro | Modelo mental (Nielsen #2), consistencia (#4) |
| 2 | **Un único indicador de 5 pasos**: Describe → Cotización → Confirma y paga → En camino → Finalizado | El indicador mostraba 2 pasos y el proceso real tenía 5 | Visibilidad del estado (#1), efecto Zeigarnik |
| 3 | **Un solo momento de pago** (Paso 3) con **pago protegido** o efectivo al terminar | Pago en Seguimiento *y* en Carrito → Compra; pagar con el técnico todavía en camino | Prevención de errores (#5), confianza |
| 4 | **El precio nace en la cotización** y se repite idéntico en todo el flujo. La tarjeta dice *"desde S/ 80"* (visita) | S/ 200 vs S/ 85 vs S/ 80 para el mismo servicio | Consistencia (#4) |
| 5 | **Plantillas alimentadas por datos** para servicios, técnicos y productos | 11 servicios, 8 productos y todos los "Ver perfil" iban al 404 | Control y libertad (#3), recuperación de errores (#9) |
| 6 | **Una persona por rol** (María, cliente; Roberto, técnico) y **un solo estado de sesión** | 4 usuarios distintos y "Iniciar sesión" con la sesión ya iniciada | Consistencia (#4), Prueba del maletero (Krug) |

## 3. Mapa general de pantallas

→ [diagrams/screen-map.md](diagrams/screen-map.md) · Arquitectura completa (qué pasa con cada página): [arquitectura.md](arquitectura.md)

**Navegación principal:** Logo · Servicios · Técnicos · Tienda Chapa · Cobertura · Ayuda · buscador · **Emergencia 24/7** · usuario · carrito.

## 4. Inventario de pantallas

| # | Pantalla | Para qué sirve | Wireframe | Casos de uso |
|---|---|---|---|---|
| 01 | Inicio | Propuesta de valor, CTA principal, servicios, cómo funciona, reseñas | [01-inicio](wireframes/01-inicio.html) | UC-01, 02, 03 |
| 02 | Servicio por especialidad | Qué incluye, precio referencial, preguntas frecuentes | [02-servicio](wireframes/02-servicio.html) | UC-01 |
| 03 | Técnicos | Comparar y filtrar por distrito y disponibilidad | [03-tecnicos](wireframes/03-tecnicos.html) | UC-01 |
| 04 | Perfil público del técnico 🆕 | Generar confianza: verificación, reseñas, trabajos | [04-tecnico](wireframes/04-tecnico.html) | UC-01 |
| 05 | Paso 1 · Describe tu problema | Capturar la necesidad sin fricción | [05-paso1](wireframes/05-paso1-solicitud.html) | UC-01, 02 |
| 06 | Paso 2 · Cotización | Conversar y recibir un precio formal | [06-paso2](wireframes/06-paso2-cotizacion.html) | UC-01 |
| 07 | Paso 3 · Confirma y paga 🆕 | Único momento de pago | [07-paso3](wireframes/07-paso3-reserva.html) | UC-01 |
| 08 | Paso 4 · Técnico en camino | Informar el estado (ya no cobra) | [08-paso4](wireframes/08-paso4-seguimiento.html) | UC-01, 05 |
| 09 | Paso 5 · Servicio finalizado 🆕 | Confirmar, garantía, calificar, comprobante | [09-paso5](wireframes/09-paso5-finalizado.html) | UC-01 |
| 10 | Tienda Chapa | Catálogo con filtros y búsqueda | [10-tienda](wireframes/10-tienda.html) | UC-03 |
| 11 | Ficha de producto | Comprar + puente al servicio | [11-producto](wireframes/11-producto.html) | UC-03 |
| 12 | Carrito | Solo productos | [12-carrito](wireframes/12-carrito.html) | UC-03 |
| 13 | Checkout de la tienda | Envío → pago → revisión | [13-checkout](wireframes/13-checkout.html) | UC-03, 04 |
| 14 | Pedido confirmado 🆕 | Número, fecha y estados del envío | [14-pedido](wireframes/14-pedido.html) | UC-03 |
| 15 | Iniciar sesión | Login con retorno a donde estaba | [15-login](wireframes/15-login.html) | UC-04 |
| 16 | Mi cuenta | Servicios, pedidos y mensajes | [16-cuenta](wireframes/16-cuenta.html) | UC-05 |
| 17 | Emergencia 24/7 🆕 | WhatsApp inmediato o pedido urgente | [17-emergencia](wireframes/17-emergencia.html) | UC-02 |
| 18 | Panel del técnico | Atender solicitudes y cambiar disponibilidad | [18-panel](wireframes/18-panel-tecnico.html) | UC-06 |

Índice navegable del prototipo: [wireframes/INDEX.html](wireframes/INDEX.html) · Tabla con enlaces de salida: [wireframes/INDEX.md](wireframes/INDEX.md)

## 5. Casos de uso y diagramas

Detalle completo de cada caso: [use-cases.md](use-cases.md) · Todos los diagramas: [diagrams/INDEX.md](diagrams/INDEX.md)

- **UC-01 · Contratar un servicio** — [flujo](diagrams/uc-01-contratar-servicio/flow.md) · [estados](diagrams/uc-01-contratar-servicio/states.md) · [secuencia](diagrams/uc-01-contratar-servicio/sequence.md)
- **UC-02 · Emergencia 24/7** — [flujo](diagrams/uc-02-emergencia/flow.md)
- **UC-03 · Comprar en Tienda Chapa** — [flujo](diagrams/uc-03-comprar-tienda/flow.md) · [estados](diagrams/uc-03-comprar-tienda/states.md) · [secuencia](diagrams/uc-03-comprar-tienda/sequence.md)
- **UC-04 · Iniciar sesión** — [flujo](diagrams/uc-04-iniciar-sesion/flow.md) · [estados](diagrams/uc-04-iniciar-sesion/states.md) · [secuencia](diagrams/uc-04-iniciar-sesion/sequence.md)
- **UC-05 · Mi cuenta** — [flujo](diagrams/uc-05-mi-cuenta/flow.md)
- **UC-06 · Panel del técnico** — [flujo](diagrams/uc-06-panel-tecnico/flow.md) · [estados](diagrams/uc-06-panel-tecnico/states.md) · [secuencia](diagrams/uc-06-panel-tecnico/sequence.md)

## 6. Patrones de navegación

| Patrón | Dónde | Regla |
|---|---|---|
| Header público | Todas las páginas públicas y de cuenta | 5 secciones + Emergencia 24/7 siempre visible |
| Header de flujo | Pasos 1–5 | Logo, indicador de pasos, ayuda y salir; sin menú para no distraer |
| Migas de pan | Servicio, Técnicos, Producto | "Inicio › Electricidad › Técnicos" (Prueba del maletero) |
| Hoja de emergencia | Desde el header | Se abre sobre la página actual; siempre tiene "No es urgente, volver" |
| Estado vacío con salida | Técnicos, Carrito, búsquedas | Nunca una pantalla sin acción siguiente |
| Retorno tras login | Acciones protegidas | `returnUrl` y lo escrito se conservan |

## 7. Lo que se hace en cada fase

| Fase | Alcance | Resultado esperado |
|---|---|---|
| **1 · Flujo principal** | Indicador de 5 pasos, `reserva.html` y `finalizado.html`, seguimiento sin pago, carrito solo productos, `compra.html` como checkout de la tienda + `pedido.html`, plantillas de servicio/técnico/producto, `tecnico.html`, datos únicos en `js/data/demo.js`, sesión única | Los flujos UC-01 y UC-03 se completan de punta a punta sin 404 ni contradicciones |
| **2 · Inicio y navegación** | Banner con CTA, Emergencia 24/7, "Cómo funciona", reseñas, menú de 5, footer limpio | La Prueba del maletero se pasa en cualquier página |
| **3 · Consistencia visual** | Tipografías, tokens, un solo sistema de CSS, fotos de técnicos | Todas las pantallas parecen de la misma marca |
| **4 · Móvil y accesibilidad** | Botones de 44 px, desborde en Cuenta, texto ≥ 14 px, contraste | WCAG 2.2 AA en el flujo principal |
| **5 · Validación** | Puntuación antes/después y escenarios de prueba | Evidencia para la sustentación |

## 8. Preguntas abiertas

1. **Técnicos por especialidad:** hoy solo hay fotos de 4 electricistas. Para las otras 11 especialidades, ¿usamos fotos de stock con licencia libre o mostramos un estado "Muy pronto en tu distrito"? *(Propuesta: 2 técnicos con foto de stock por especialidad, para que la demo se pueda recorrer completa.)*
2. **Pago con tarjeta en la demo:** ¿se simula un formulario de tarjeta con datos de prueba, o basta con Yape/Plin simulados con un QR de ejemplo? *(Propuesta: QR de ejemplo, que es más realista para Perú y más simple.)*
3. **Exportar a Figma:** los wireframes se pueden llevar al archivo de Figma del proyecto como referencia de la Fase 0.

## 9. Estado — Fase 1 implementada (30/11/2026)

| Decisión | Dónde quedó en el código |
|---|---|
| Fuente única de datos (12 servicios, 19 técnicos con foto, 9 productos, personas demo) | `js/data/demo.js` |
| Indicador de 5 pasos + estado único de la reserva + retorno tras el login | `js/flujo.js`, `css/views/flujo.css` |
| Plantilla de servicio para las 12 especialidades | `servicio.html` + `js/servicio.js` (`electricidad.html` redirige) |
| Lista de técnicos por especialidad con foto de perfil | `tecnicos.html` + `js/tecnicos.js` (`lista-tecnicos.html` redirige) |
| Perfil público del técnico | `tecnico.html` + `js/tecnico.js` |
| Paso 1 con borrador que sobrevive al login | `solicitud.html` + `solicitud.js`, `login.js` (`returnUrl`) |
| Paso 2 con cotización formal (el precio nace aquí) | `chat.html` + `chat.js` |
| Paso 3: único momento de pago (QR en PC; copiar número en celular) | `reserva.html` + `js/reserva.js`, `img/pago/qr-demo.svg` |
| Paso 4 sin pago, con mapa OpenStreetMap | `seguimiento.html` + `js/seguimiento.js` |
| Paso 5: confirmar, liberar pago, calificar, comprobante | `finalizado.html` + `js/finalizado.js` |
| Tienda: fichas reales, envío 2–5 días, puente "¿te lo instalamos?" | `tienda.js`, `producto.js` |
| Carrito solo de productos, vacío por defecto | `carrito.html`, `carrito.js` |
| Checkout de la tienda y pedido confirmado | `compra.html` + `js/compra.js`, `pedido.html`, `css/views/checkout.css` |
| Mi cuenta con "Mis servicios y pedidos" y una sola persona | `cuenta.html`, `cuenta.js` |
| Panel del técnico (Roberto), solo con rol técnico | `panel-tecnico.html`, `js/perfil.js` (`perfil.html` redirige) |
| Cero enlaces internos al 404 | `index.html`, `servicios.html`, `layout.js`, `cobertura.html`, `soporte.html` |
| Pruebas actualizadas al nuevo diseño | `tests/test_seguimiento_boton_pago.js`, `tests/test_carrusel_scroll_nativo.js`, `tests/test_seo_onpage.js` |

## 10. Estado — Fase 2 implementada (30/11/2026)

| Decisión | Dónde quedó en el código | Principio |
|---|---|---|
| Menú de 5: Servicios · Técnicos · Tienda Chapa · Cobertura · Ayuda (Inicio = logo; Nosotros al footer) | `layout.js`, header estático de `index.html` | Ley de Hick, convención de Jakob |
| La sección activa se marca también en subpáginas (producto, carrito, checkout → Tienda) | `layout.js` (`SECCION`) | Prueba del maletero (Krug) |
| Botón **Emergencia 24/7** en todas las páginas, único botón de color del header | `layout.js`, `index.html`, `styles.css` | Efecto Von Restorff |
| Hoja de emergencia: WhatsApp inmediato o pedido web con urgencia "hoy" y técnico asignado | `js/emergencia.js` (`<dialog>` accesible; hoja inferior en celular) | UC-02, Nielsen #7 |
| Se quita el botón flotante de WhatsApp (duplicaba la emergencia y tapaba contenido) | `layout.js` | Minimalismo (Nielsen #8) |
| Menú de usuario: Mi cuenta · Mis servicios y pedidos · Mensajes · Cerrar sesión | `layout.js`, `index.html` | Reconocer antes que recordar |
| Topbar sin asteriscos y sin la bandera de inglés (no existe versión en inglés) | `layout.js`, `index.html` | Affordance honesta |
| Inicio: banner con propuesta de valor + CTA "Solicitar técnico" + "Emergencia 24/7" + garantías | `index.html`, `styles.css` | Krug: no me hagas pensar |
| Inicio: una sola sección de servicios (carrusel) + Cómo funciona + Oferta + Reseñas + Tienda | `index.html` | Efecto de posición serial, prueba social |
| Footer solo con páginas públicas (sin Perfil Técnico, Detalle Solicitud, Bandeja de Mensajes) | `layout.js` | Arquitectura por rol |
| Header que entra en 320 px sin desbordarse; botón de emergencia con nombre accesible fijo | `styles.css` | WCAG 1.4.10 (reflow), 4.1.2 |
| El servidor local ya no se cae si un archivo cambia mientras se sirve | `dev-server.js` | — |

**Pendiente para la Fase 3:** en escritorio, el bloque del logo y las redes del footer pasa a una segunda fila (ahora hay una columna más).

## 11. Estado — Fase 3 implementada (01/12/2026)

| Decisión | Dónde | Principio |
|---|---|---|
| Un solo color para la acción principal (verde marca + texto oscuro, 8,9 : 1) en 8 componentes de 6 hojas | `flujo.css`, `tecnicos.css`, `electricidad.css`, `carrito.css`, `tienda.css`, `solicitud.css` | Consistencia (Nielsen #4), WCAG 1.4.3 |
| Naranja reservado a Emergencia 24/7 (el servicio y el carrito lo usaban como botón principal) | mismas hojas | Von Restorff |
| Tokens globales de color, espacio, bordes y tipografía | `styles.css` | Sistema de diseño |
| Títulos en minúsculas normales (13 títulos corregidos) | 6 hojas de `css/views/` + 7 HTML | Legibilidad, consistencia |
| Formularios heredan la fuente; el `<code>` del cupón ya no usa monospace | `styles.css` | Consistencia tipográfica |
| Footer en una fila en escritorio y en columnas en celular | `styles.css` | Proximidad (Gestalt) |
| Se elimina `views.css` (244 KB sin uso) y la carpeta vacía `temp_pa3/` | — | Mantenibilidad |
| Reglas del sistema documentadas | `DESIGN.md` §9 | Sustentación |

## 12. Estado — Fase 4 implementada (01/12/2026): móvil y accesibilidad (WCAG 2.2 AA)

Auditoría propia en el navegador (contraste calculado, nombres accesibles, etiquetas, alt, orden de títulos, tamaño de objetivos, texto mínimo y desborde) sobre 20 páginas, a 375 px y 320 px. Todas las correcciones viven en un bloque "Fase 4" al final de `styles.css`.

| Criterio WCAG | Antes | Después |
|---|---|---|
| **1.4.10 Reflow** (sin scroll horizontal a 320 px) | Mi cuenta +174 px, Carrito +34, Técnicos +16, Inicio +12, Reserva +9, Tienda +8, Finalizado +7 | 0 px en las 20 páginas |
| **1.4.3 Contraste** (4,5:1) | Precios blancos sobre naranja 3,7 · destacados rojos 3,6 · grises del carrito 1,9–3,0 · pista de login 1,2 · pestaña activa del login 1,0 · títulos de Cobertura 2,3 | Todo ≥ 4,5:1 (precios en blanco sobre fondo oscuro; rojo de texto `#ff8a6b` 6,9:1) |
| **2.5.8 Tamaño del objetivo** | Búsqueda con zona táctil de 20 px, botones de 26–32 px, campos de Soporte de 18–21 px, migas de pan de 20 px | Objetivos de 44 × 44 px (token `--min-touch-target`) |
| **Texto mínimo** | Etiquetas de 9–12,5 px en 15 componentes | 13 px como mínimo (`--fs-xs`) |
| **2.4.1 Saltar bloques** | No había | Enlace "Saltar al contenido" en todas las páginas con header |
| **2.4.7 Foco visible** | Solo enlaces, botones e inputs | También `select`, `textarea`, `summary` y `[tabindex]` |
| **4.1.2 Nombre, función, valor** | Marcadores del mapa enfocables sin nombre; botón de emergencia compacto sin nombre | Marcadores decorativos (no enfocables); `aria-label` fijo |
| **2.3.3 Movimiento** | Solo algunas animaciones respetaban `prefers-reduced-motion` | Regla global |

**Límites honestos de esta auditoría:** no se pudo usar axe-core (el permiso para cargar scripts externos fue denegado), así que la medición es propia. Falta una prueba con lector de pantalla real (NVDA o VoiceOver), que es parte de la Fase 5.

## 13. Estado — Fase 5: validación (01/12/2026)

- **Reevaluación heurística:** de **4/10 a 9/10**, con evidencia por heurística → [validacion.md](validacion.md).
- **Arreglos encontrados al reevaluar:** "Deshacer" al eliminar del carrito (Nielsen #3) y buscador con sinónimos de oficios y problemas ("gasfitero", "se fue la luz", "me quedé afuera") (Nielsen #2).
- **Plan de prueba con 5 usuarios y 6 tareas** con SEQ y SUS → [prueba-usuarios.md](prueba-usuarios.md).
- **Guion de sustentación** de 5 minutos, 10 decisiones y preguntas del jurado → [sustentacion.md](sustentacion.md).
