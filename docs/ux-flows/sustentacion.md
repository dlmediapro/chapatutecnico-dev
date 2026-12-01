# Guion de sustentación — Rediseño UX de Chapa Tu Técnico

> Documentos de respaldo: [UX-FLOWS.md](UX-FLOWS.md) (flujos y decisiones) · [validacion.md](validacion.md) (antes / después) · [prueba-usuarios.md](prueba-usuarios.md) (plan de prueba) · [DESIGN.md](../../DESIGN.md) §9 (sistema de diseño) · [wireframes/INDEX.html](wireframes/INDEX.html) (prototipo).

## 1. La historia en 5 minutos

| Min | Qué decir | Qué mostrar |
|---|---|---|
| 0:00 | **El problema.** "La web tenía todas las piezas de un marketplace, pero no estaban conectadas: 11 de 12 servicios terminaban en el 404, el pago aparecía en dos lugares y el mismo servicio costaba S/ 200, S/ 85 o S/ 80 según la pantalla. Puntuación heurística: **4/10**." | `validacion.md` §1 |
| 0:45 | **El método.** "Antes de tocar código definimos los casos de uso, los flujos y la arquitectura (Fase 0). Luego fuimos fase por fase: flujo, navegación, consistencia visual, accesibilidad y validación." | Mapa de pantallas (`diagrams/screen-map.md`) |
| 1:30 | **Demo 1: contratar.** Inicio → *Solicitar técnico* → Electricidad → Roberto → Paso 1 → login (vuelve con lo escrito) → Paso 2 (cotización S/ 85) → Paso 3 (QR en PC / copiar en celular) → Paso 4 → Paso 5 (calificar). | La web en vivo |
| 3:00 | **Demo 2: emergencia y tienda.** Botón *Emergencia 24/7* → hoja → WhatsApp o web. Tienda → tablero → "¿Te lo instalamos?" → carrito → pedido confirmado. | La web en vivo, en celular |
| 4:00 | **El sistema.** "Un color = una función: verde es la acción principal, naranja solo emergencia. Contraste 8,9:1. Sin desbordes a 320 px. Objetivos táctiles de 44 px." | `DESIGN.md` §9 |
| 4:30 | **Resultado y siguiente paso.** "De 4/10 a 9/10 en evaluación experta. Lo siguiente es validarlo con 5 usuarios reales: el plan está listo." | `validacion.md` y `prueba-usuarios.md` |

## 2. Las 10 decisiones y por qué

| # | Problema | Decisión | Respaldo | Evidencia |
|---|---|---|---|---|
| 1 | El carrito mezclaba un servicio con un taladro | **Dos embudos separados** con un puente ("¿Te lo instalamos?") | Modelo mental (Nielsen #2); los servicios se cotizan, los productos tienen precio fijo | Carrito solo de productos; la ficha del tablero lleva a electricistas |
| 2 | El pago estaba en dos lugares y se cobraba con el técnico en camino | **Un solo momento de pago** (Paso 3) con **pago protegido** | Prevención de errores (#5); confianza en marketplaces | Seguimiento ya no cobra |
| 3 | El indicador decía 2 pasos y había 5 | **Un indicador de 5 pasos** en todo el flujo | Visibilidad del estado (#1); efecto Zeigarnik | Mismo indicador en las 5 pantallas |
| 4 | S/ 200, S/ 85 y S/ 80 para lo mismo | **El precio nace en la cotización** y se repite idéntico; la tarjeta dice "desde S/ 80 (visita)" | Consistencia (#4) | S/ 85.00 en los Pasos 2–5 y en el comprobante |
| 5 | 50 enlaces al 404 | **Plantillas alimentadas por una sola fuente de datos** | Control y libertad (#3) | 0 enlaces al 404; `js/data/demo.js` |
| 6 | Al iniciar sesión se perdía lo escrito | **Login "perezoso" con retorno** al mismo punto | Reconocer antes que recordar (#6); Krug: no castigar al usuario | Vuelve al Paso 1 con el borrador |
| 7 | La emergencia no tenía un lugar | **Emergencia 24/7 en todas las páginas**, único botón naranja | Von Restorff; flexibilidad (#7) | Hoja con WhatsApp o pedido web con urgencia "hoy" |
| 8 | En el celular no se puede escanear la propia pantalla | **QR en computadora; "copiar número y monto" en celular** | Contexto de uso; Fitts | `reserva.html` cambia según el dispositivo |
| 9 | Cuatro verdes y botones principales en naranja | **Un color = una función**, con tokens | Consistencia; WCAG 1.4.3 | Verde 8,9:1 en todas las acciones principales |
| 10 | 7 páginas se salían de la pantalla del celular | **Reflow a 320 px**, objetivos de 44 px, texto ≥ 13 px | WCAG 2.2 AA (1.4.10, 2.5.8) | 0 desbordes en 20 páginas |

## 3. Preguntas probables del jurado

**¿Por qué el cliente paga antes de que el técnico vaya?**
Porque el pago queda *protegido*: el técnico lo recibe recién cuando el cliente confirma que el trabajo quedó bien (Paso 5). Además existe "efectivo al terminar" para quien no confíe; ahí se avisa que no aplica la protección pero sí la garantía.

**¿Por qué el carrito ya no acepta servicios?**
Un servicio no tiene precio de catálogo: depende del diagnóstico. Meterlo al carrito obligaba a inventar un precio (los S/ 200 que no coincidían). La cotización resuelve eso.

**¿Por qué quitaron "Inicio" y "Nosotros" del menú?**
Ley de Hick: menos opciones, decisión más rápida. El logo ya lleva al inicio (convención), y "Nosotros" no es una tarea frecuente: pasó al footer.

**¿Cómo saben que mejoró, si no probaron con usuarios?**
Lo sabemos por evaluación experta, con evidencia medida en el navegador (enlaces, contraste, desbordes, flujos completos). Es la etapa que corresponde *antes* de la prueba con usuarios; el plan de 5 participantes y 6 tareas está en `prueba-usuarios.md`.

**¿Qué es dropshipping y cómo se refleja en la UX?**
Chapa no tiene stock propio: un proveedor aliado despacha. Por eso la web promete "2 a 5 días hábiles" (antes decía "30 minutos", una promesa imposible) y lo dice en la ficha, el carrito y el pedido.

**¿Las fotos y reseñas son reales?**
Es una demo: las fotos son del banco del proyecto (recortadas como foto de perfil) y las reseñas son de ejemplo. La web avisa "Demo: no se cobra nada" en los pagos.

**¿Qué falta?**
Rediseñar la bandeja de mensajes y la página de cobertura, probar con un lector de pantalla real y, sobre todo, la prueba con usuarios.
