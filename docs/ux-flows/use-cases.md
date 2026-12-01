# Casos de uso — Chapa Tu Técnico

> Fase 0 del rediseño UX. Define **qué** hace cada tipo de usuario y **en qué orden**, antes de tocar código.
> Fuente: auditoría heurística del 30/11/2026 (puntuación inicial 4/10).

## Actores

| Actor | Quién es | Persona demo |
|---|---|---|
| **Visitante** | Persona sin sesión que llega por Google, redes o WhatsApp | — |
| **Cliente** | Persona con sesión que contrata servicios o compra herramientas | **María González**, Santiago de Surco |
| **Técnico** | Especialista verificado que recibe solicitudes y cotiza | **Roberto Rojas**, electricista (4.5 ★, 267 reseñas) |
| **Sistema** | La plataforma (hoy simulada con `localStorage`; mañana una API) | — |
| **Proveedor aliado** | Mayorista que despacha los productos de Tienda Chapa (dropshipping) | — |

## Modelo de negocio que los flujos deben respetar

1. **Marketplace de servicios** (núcleo): conecta clientes con técnicos verificados. Chapa cobra al cliente y libera el pago al técnico al terminar el trabajo (**pago protegido**).
2. **Tienda Chapa** (complemento, dropshipping): vende herramientas y materiales que despacha un proveedor aliado. **Chapa no tiene stock propio**, por eso el envío es de **2–5 días hábiles** y nunca "30 minutos".
3. **Puente entre los dos**: en cada producto se ofrece *"¿Necesitas que te lo instalen?"*, que inicia el flujo de servicio con la categoría ya elegida.

> Regla: **el carrito es solo para productos**. Un servicio nunca entra al carrito porque su precio se define en una cotización, no en un catálogo.

---

## UC-01 · Contratar un servicio (camino principal)

| Campo | Detalle |
|---|---|
| **Actores** | Cliente, Técnico, Sistema |
| **Precondiciones** | El cliente está en Lima Metropolitana. Puede empezar sin sesión. |
| **Disparador** | "Solicitar técnico" (inicio), "Solicitar" en un servicio, o el buscador. |

**Flujo principal** (5 pasos visibles en un solo indicador de progreso):

1. El usuario elige una especialidad en **Inicio** o **Servicios** (o la busca).
2. Ve la **página del servicio** (qué incluye, precio referencial, preguntas frecuentes) y pulsa *Ver técnicos disponibles*.
3. En **Técnicos** filtra por distrito y "Disponible hoy", y compara tarjetas (foto, ★, reseñas, tarifa desde).
4. Abre el **perfil público del técnico** (reseñas, trabajos, cobertura, tarifa) y pulsa *Solicitar a Roberto*.
5. **Paso 1 · Describe tu problema**: tipo de falla, mensaje, fotos, cuándo lo necesita. Si no tiene sesión, se le pide iniciar sesión **al enviar**, sin perder lo escrito (UC-04).
6. **Paso 2 · Cotización**: chat con el técnico, que responde con una cotización formal (monto, qué incluye, hora de llegada).
7. El cliente pulsa *Aceptar cotización*.
8. **Paso 3 · Confirma y paga**: revisa dirección, fecha y monto (S/ 85.00), y elige método: Yape, Plin, tarjeta (pago protegido) o efectivo al terminar.
9. **Paso 4 · Técnico en camino**: seguimiento en vivo (estado, mapa, tiempo estimado, chat y llamada).
10. **Paso 5 · Servicio finalizado**: el cliente confirma que el trabajo quedó bien, ve su comprobante y califica al técnico. El pago se libera.

**Flujos alternativos**

- **A1 · Ningún técnico disponible en el distrito** → estado vacío con "Avisarme cuando haya uno" y la salida a Emergencia 24/7 por WhatsApp.
- **A2 · El cliente rechaza la cotización** → vuelve al chat para negociar, o "Buscar otro técnico" (vuelve a Técnicos con los filtros conservados).
- **A3 · El técnico no responde en 10 min** → el sistema sugiere 2 técnicos similares disponibles.
- **A4 · Pago rechazado** → mensaje claro ("Tu tarjeta fue rechazada por el banco") y otro método sin perder datos.
- **A5 · Cancelar el servicio** → posible hasta el Paso 4, con la regla visible: gratis antes de que el técnico salga.
- **A6 · Problema con el trabajo** → en el Paso 5, *Reportar un problema* abre la garantía en Soporte con el código del servicio.

**Postcondiciones**: servicio con código (`CTT-804`) en *Mi cuenta › Mis servicios*, comprobante disponible y calificación registrada.

---

## UC-02 · Pedir un técnico de emergencia 24/7

| Campo | Detalle |
|---|---|
| **Actores** | Visitante o Cliente, Sistema |
| **Disparador** | Botón **Emergencia 24/7** en el header (presente en todas las páginas). |

**Flujo principal**

1. El usuario pulsa *Emergencia 24/7*.
2. Se abre una hoja con 2 opciones: **"Escribir por WhatsApp"** (inmediato) o **"Pedir por la web"**.
3. "Pedir por la web" abre el **Paso 1** con *Hoy, lo antes posible* ya marcado, y el sistema asigna al técnico disponible más cercano.
4. Continúa igual que UC-01 desde el Paso 2.

**Alternativo**: fuera de cobertura → aviso de cobertura y enlace al mapa de Cobertura.

---

## UC-03 · Comprar una herramienta en Tienda Chapa

| Campo | Detalle |
|---|---|
| **Actores** | Visitante o Cliente, Sistema, Proveedor aliado |
| **Precondiciones** | Dirección de envío en Lima Metropolitana. |

**Flujo principal**

1. El usuario entra a **Tienda Chapa**, filtra por categoría u ordena, o busca.
2. Abre la **ficha de producto**: fotos, precio, stock del proveedor, **llega en 2–5 días hábiles**, garantía.
3. Pulsa *Añadir al carrito*. Recibe confirmación con dos salidas: *Ver carrito* o *Seguir comprando*.
4. En el **Carrito** (solo productos) ajusta cantidades, aplica cupón y ve el total con envío.
5. Pulsa *Ir a pagar*. Si no tiene sesión, inicia sesión o **compra como invitado** (UC-04).
6. **Checkout**: dirección de envío → método de pago → revisión final.
7. **Pedido confirmado**: número de pedido, fecha estimada de entrega y *Seguir mi pedido*.

**Flujos alternativos**

- **B1 · Producto sin stock en el proveedor** → "Agotado — Avísame" en vez de *Añadir al carrito*.
- **B2 · "¿Necesitas que te lo instalen?"** → abre UC-01 con la especialidad ya elegida (ej. tablero → Electricidad).
- **B3 · Carrito vacío** → estado vacío con *Ir a la tienda* y productos sugeridos.
- **B4 · Cupón inválido** → mensaje en línea junto al campo ("Cupón vencido el 30/10").

**Postcondiciones**: pedido en *Mi cuenta › Mis pedidos* con estado (Confirmado → Despachado por proveedor → En camino → Entregado).

---

## UC-04 · Iniciar sesión o registrarse (sin perder lo que estaba haciendo)

| Campo | Detalle |
|---|---|
| **Actores** | Visitante, Sistema |
| **Disparador** | Header *Iniciar sesión*, o una acción protegida: enviar solicitud, pagar, ver Mi cuenta. |

**Flujo principal**

1. El sistema guarda a dónde quería ir el usuario (`returnUrl`) y lo que había escrito.
2. **Login** con dos pestañas de rol: *Soy cliente* / *Soy técnico*.
3. Ingresa con correo o celular (+51) y contraseña, con Google, o con código por WhatsApp.
4. Al entrar, **vuelve exactamente a donde estaba** (`returnUrl`). Si entró directo: el cliente va a *Mi cuenta* y el técnico a su *Panel*.

**Alternativos**: datos incorrectos → error junto al campo y se conserva lo escrito; *¿Olvidaste tu contraseña?*; *Crear cuenta*; *Comprar como invitado* (solo en la tienda).

---

## UC-05 · Seguir mis servicios y pedidos (Mi cuenta)

| Campo | Detalle |
|---|---|
| **Actores** | Cliente |
| **Precondiciones** | Sesión iniciada. |

**Flujo principal**

1. Desde el menú de usuario del header, el cliente entra a **Mi cuenta**.
2. Pestañas en este orden (lo más usado primero): **Mis servicios** · **Mis pedidos** · **Mensajes** · **Direcciones** · **Pagos** · **Datos personales**.
3. En *Mis servicios* ve el servicio activo arriba, con *Ver seguimiento*, y el historial con *Volver a contratar* y *Calificar*.
4. En *Mis pedidos* ve el estado de envío de cada pedido de la tienda.

---

## UC-06 · El técnico atiende una solicitud (Panel del técnico)

| Campo | Detalle |
|---|---|
| **Actores** | Técnico, Sistema, Cliente |
| **Precondiciones** | Sesión iniciada con rol técnico. |

**Flujo principal**

1. Roberto entra a su **Panel**: solicitudes nuevas, en curso, calificación y ganancias.
2. Abre la solicitud de María (descripción, fotos, distrito, urgencia).
3. Responde en el chat y envía una **cotización formal** (monto, qué incluye, hora de llegada).
4. Cuando María paga, la solicitud pasa a *Confirmada* y Roberto marca **En camino** → **Llegué** → **Trabajo terminado**.
5. Ve la calificación y el pago liberado en su historial.

**Alternativos**: rechazar la solicitud (con motivo); cambiar su disponibilidad (*Disponible / No disponible hoy*).

---

## Fuera del alcance de la demo

Panel de administración, pasarela de pago real (Culqi, Niubiz), GPS real, notificaciones push y backend. La demo **simula** estas piezas con datos guardados en `localStorage` y lo dice en pantalla cuando corresponde.
