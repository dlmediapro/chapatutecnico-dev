# Validación — Reevaluación heurística antes y después

> **Fecha:** 01/12/2026 · **Rama:** `rediseno-ux` · **Método:** evaluación experta con las 10 heurísticas de Nielsen, las leyes de Krug y los principios de Norman, comprobada en el navegador (no solo leyendo el código).
> **Escala de severidad (Nielsen):** 4 = catastrófico (impide terminar la tarea) · 3 = grave · 2 = menor · 1 = cosmético.

## 1. Resultado

| | Antes (30/11) | Después (01/12) |
|---|---|---|
| **Puntuación global** | **4 / 10** | **9 / 10** |
| Problemas catastróficos (4) | 2 | 0 |
| Problemas graves (3) | 8 | 0 |
| Problemas menores (2) | 8 | 3 (ver §5) |
| Enlaces internos que terminaban en el 404 | 50 (en 5 páginas) | 0 |
| Páginas con desborde horizontal a 320 px | 7 | 0 |
| Pruebas automáticas del proyecto | 3 de 8 fallaban tras los cambios | 8 de 8 (100 comprobaciones) |

**Cómo se calcula** (rúbrica de la skill `ux-heuristics`): se parte de 10 y se resta por cada fila fallida del diagnóstico rápido (§3), 2 puntos si el problema es catastrófico o grave y 1 si es menor o cosmético. Banda 9–10 = ningún problema de severidad 3 o 4 y como máximo una fila fallida.

## 2. Heurística por heurística

| # | Heurística | Antes | Qué se hizo | Evidencia de que funciona |
|---|---|---|---|---|
| 1 | **Visibilidad del estado** | 🔴 El indicador mostraba 2 pasos y el proceso real tenía 5; sin confirmación de pedido | Un indicador de 5 pasos idéntico en todo el flujo · "Roberto está escribiendo…" · estados del servicio y del pedido · página de pedido confirmado | Recorrido completo probado: el estado pasa por Enviada → Cotizada → Confirmada → EnCamino → Finalizada → Calificada |
| 2 | **Lenguaje del usuario** | 🔴 Buscar "gasfitero" no encontraba nada; el carrito decía "Mano de obra y servicios" | Buscador con sinónimos de oficios y problemas · textos sin jerga · títulos en minúsculas normales | "gasfitero", "plomero", "se fue la luz", "me quedé afuera", "refri" → servicio correcto |
| 3 | **Control y libertad** | 🔴 11 de 12 servicios y todos los "Ver perfil" iban al 404; eliminar del carrito no se podía deshacer | Plantillas para las 12 especialidades · perfil público · "Volver", "Editar mi solicitud", "Buscar otro técnico" en cada paso · **Deshacer** en el carrito · cancelación con regla visible | 0 enlaces al 404 · "Deshacer" devuelve el producto a su posición |
| 4 | **Consistencia** | 🔴 4 usuarios distintos, 3 precios distintos para el mismo servicio, 4 verdes distintos | Una persona por rol · el precio nace en la cotización (S/ 85.00) y se repite igual · un solo color de acción · tokens globales | Mismo monto en los Pasos 2, 3, 4 y 5 y en el comprobante |
| 5 | **Prevención de errores** | 🔴 Pago en dos lugares; pagar con el técnico todavía en camino; carrito que se llenaba solo | Un solo momento de pago (Paso 3) · carrito vacío por defecto · validación de tarjeta y de envío antes de enviar | Seguimiento ya no tiene botón de pago; el carrito arranca en 0 |
| 6 | **Reconocer antes que recordar** | 🟡 Al iniciar sesión se perdía lo escrito | Retorno al mismo punto con el borrador intacto (`returnUrl`) · datos guardados prellenados · migas de pan | Login → vuelve al Paso 1 con el texto, la urgencia y la dirección |
| 7 | **Flexibilidad y eficiencia** | 🟡 La urgencia no tenía atajo | Botón **Emergencia 24/7** en todas las páginas · "Volver a contratar" · buscador por problema | La hoja de emergencia asigna al técnico disponible con urgencia "hoy" |
| 8 | **Estética minimalista** | 🔴 Servicios duplicados en el inicio, botón flotante duplicado, 6 secciones en el menú | Una sola sección de servicios · menú de 5 · sin botón flotante · footer solo con páginas públicas | Inicio con un H1 y un CTA principal por pantalla |
| 9 | **Reconocer y recuperarse de errores** | 🔴 Callejones sin salida; checkout sin estilos | Mensajes junto al campo que dicen qué hacer · estados vacíos con salida · checkout rehecho | "Celular de 9 dígitos que empiece con 9", "Revisa el número: son 16 dígitos" |
| 10 | **Ayuda y documentación** | 🟡 Ayuda solo en Soporte | Preguntas frecuentes en cada servicio · "Cómo funciona" en el inicio · "Reportar un problema" con el código del servicio | Paso 5 → Soporte con `?reclamo=CTT-804` |

## 3. Diagnóstico rápido (Krug / `ux-heuristics`)

| Pregunta | Antes | Después |
|---|---|---|
| ¿Se entiende de inmediato qué sitio y qué página es? | ✅ | ✅ |
| ¿La acción principal es evidente? | ❌ El banner no tenía botón | ✅ "Solicitar técnico", verde, único |
| ¿La navegación es clara? (Prueba del maletero) | ❌ Callejones al 404, páginas internas en el footer | ✅ Migas de pan, sección activa marcada, 5 secciones |
| ¿Se encuentra la búsqueda? | ✅ (pero no encontraba) | ✅ y entiende sinónimos |
| ¿El sistema muestra qué está pasando? | ❌ | ✅ |
| ¿Los mensajes de error ayudan? | ❌ | ✅ |
| ¿Se puede deshacer o volver? | ❌ | ✅ |
| ¿Funciona sin hover (celular, teclado)? | ❌ Desbordes y objetivos de 20 px | ✅ 0 desbordes a 320 px, objetivos de 44 px, "Saltar al contenido" |
| ¿Todo lo interactivo tiene nombre? | ❌ Botón de emergencia y marcadores del mapa | ✅ |
| ¿Algo me hace pensar "¿y esto?"? | ❌ "Desde S/ 200" y luego "S/ 80" | ✅ "Desde S/ 80 (visita)" → cotización S/ 85 |

**Antes:** 8 filas fallidas → 4/10 (con 2 catastróficas). **Después:** 0 filas fallidas; 3 problemas menores abiertos → **9/10**.

## 4. Principios de Norman

| Principio | Estado |
|---|---|
| **Affordance** (lo que parece tocable, lo es) | ✅ Botones píldora con un color por función; tarjetas de técnico y de producto enteras con enlace |
| **Significantes** | ✅ "Solicitar", "Ver perfil", "Aceptar cotización · S/ 85.00": el botón dice lo que hace y cuánto cuesta |
| **Mapeo** | ✅ El indicador de pasos va de izquierda a derecha en el mismo orden del proceso |
| **Modelo conceptual** | ✅ "Cómo funciona" en 3 pasos + "Pago protegido" explican el modelo antes de pagar |

## 5. Lo que queda abierto (honestidad para la sustentación)

| Severidad | Pendiente | Por qué no se hizo |
|---|---|---|
| 2 | `mensajes.html` (bandeja de mensajes) y `cobertura.html` conservan su diseño anterior; solo se corrigió su accesibilidad | Fuera del flujo principal de esta entrega |
| 2 | No se probó con lector de pantalla real (NVDA / VoiceOver) ni con axe-core | El permiso para cargar axe-core desde internet fue denegado; la auditoría de accesibilidad fue propia |
| 2 | Es una evaluación **experta**, no con usuarios reales | La prueba con usuarios está planificada en [prueba-usuarios.md](prueba-usuarios.md) |
| — | Datos de demo (técnicos, reseñas, pagos) | Es un prototipo front-end; se indica en pantalla ("Demo: no se cobra nada") |
