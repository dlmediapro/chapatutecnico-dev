# Arquitectura de información — de la web actual a la objetivo

**Leyenda:** ✅ se mantiene · 🔧 se rediseña · 🔀 se fusiona o renombra · 🆕 nueva · 🗑️ se elimina

## Páginas públicas

| Página actual | Decisión | Página objetivo | Qué cambia |
|---|---|---|---|
| `index.html` | 🔧 | `index.html` | Banner con botón principal *Solicitar técnico* + *Emergencia 24/7*. Una sola sección de servicios (no dos). Se agregan **"Cómo funciona en 3 pasos"** y **reseñas**. |
| `servicios.html` | 🔧 | `servicios.html` | Los 12 servicios llevan a su página; ninguno va al 404. |
| `electricidad.html` | 🔀 | `servicio.html?tipo=electricidad` | Una **plantilla** alimentada por datos sirve para las 12 especialidades. `electricidad.html` redirige a la plantilla. |
| `lista-tecnicos.html` + `tecnicos.html` | 🔀 | `tecnicos.html?servicio=…` | Eran la misma página: queda una sola, filtrada por especialidad y distrito. Fotos de perfil reales en vez de afiches. |
| — | 🆕 | `tecnico.html?id=roberto-rojas` | **Perfil público del técnico**: foto, ★, reseñas, especialidades, distritos, tarifa desde, *Solicitar a Roberto*. |
| `tienda.html` | 🔧 | `tienda.html` | Se agrega el H1 que falta. Los 9 productos llevan a su ficha (hoy 8 van al 404). |
| `producto.html` | 🔧 | `producto.html?id=…` | Plantilla por datos. "Llega en 2–5 días hábiles" en vez de "30 min". Bloque *¿Necesitas que te lo instalen?* |
| `carrito.html` | 🔧 | `carrito.html` | **Solo productos.** Se quita el servicio de Roberto del carrito. |
| `cobertura.html` | ✅ | `cobertura.html` | Sin cambios de flujo. |
| `soporte.html` | ✅ | `soporte.html` (menú: *Ayuda*) | Recibe "Reportar un problema" con el código del servicio. |
| `nosotros.html` | ✅ | `nosotros.html` | Sale del menú principal y pasa al footer. |
| `login.html` | 🔧 | `login.html?returnUrl=…` | Vuelve a donde estaba el usuario. |
| `404.html` | ✅ | `404.html` | Ya no la alcanza ningún enlace interno. |

## Páginas del cliente (con sesión)

| Página actual | Decisión | Página objetivo | Qué cambia |
|---|---|---|---|
| `solicitud.html` | 🔧 | `solicitud.html` · **Paso 1** | Indicador de 5 pasos. Usuario demo: María González (no Diego León). |
| `chat.html` | 🔧 | `chat.html` · **Paso 2** | La cotización formal (S/ 85.00) es la única fuente del precio. *Aceptar cotización* lleva al Paso 3. |
| `compra.html` | 🔀 | `reserva.html` · **Paso 3** 🆕 | Confirmar dirección, fecha, monto y método de pago del **servicio**. Mensaje de pago protegido. |
| `seguimiento.html` | 🔧 | `seguimiento.html` · **Paso 4** | **Sin pago** (ya se pagó). Header normal, mapa sin la marca "KEY REQUIRED". |
| — | 🆕 | `finalizado.html` · **Paso 5** | ¿Quedó bien? · comprobante · calificación · *Reportar un problema*. |
| `compra.html` | 🔧 | `compra.html` · checkout de la **tienda** | Pasa a ser solo el checkout de productos: envío → pago → revisión. |
| — | 🆕 | `pedido.html?id=TC-1042` | Pedido confirmado con fecha estimada y estados de envío. |
| `cuenta.html` | 🔧 | `cuenta.html` | Pestañas: Mis servicios · Mis pedidos · Mensajes · Direcciones · Pagos · Datos. Usuario: María (no Carlos Medina). Sin desborde en celular. |
| `mensajes.html` | ✅ | `mensajes.html` | Se llega desde *Mi cuenta › Mensajes* y el menú de usuario, no desde el footer. |

## Páginas del técnico (con sesión)

| Página actual | Decisión | Página objetivo | Qué cambia |
|---|---|---|---|
| `perfil.html` | 🔀 | `panel-tecnico.html` | Era el panel interno pero se llamaba "perfil" y estaba en el footer público. Usuario: Roberto Rojas (no Rodrigo). Solo se entra con rol técnico. |

## Archivos que se limpian

| Archivo o carpeta | Decisión | Motivo |
|---|---|---|
| `scratch/`, `temp_pa3/` | 🗑️ | Archivos temporales en el proyecto entregable. |
| `views.css` (10 883 líneas) vs. `css/views/*.css` | 🔀 | Dos sistemas de estilos paralelos; queda uno solo (Fase 3). |
| `google38f0e5332396a555.html` | ✅ | Verificación de Google Search Console: se mantiene. |

## Datos de la demo (una sola fuente)

Para que las pantallas no se contradigan, todos los datos salen de un único archivo `js/data/demo.js`:

| Dato | Valor en toda la demo |
|---|---|
| Cliente | María González · Santiago de Surco · `maria.gonzalez@demo.pe` |
| Técnico principal | Roberto Rojas · electricista · 4.5 ★ · 267 reseñas · **Desde S/ 80** |
| Solicitud | CTT-804 · "Cortocircuito en tablero eléctrico" · cotización **S/ 85.00** |
| Pedido de la tienda | TC-1042 · Taladro Percutor DWD024K · S/ 279.90 · entrega 2–5 días hábiles |
| Especialidades | 12 (electricidad, gasfitería, carpintería, cerrajería, vidriería, informática, pintura, línea blanca, albañilería, drywall, cámaras CCTV, climatización) |
