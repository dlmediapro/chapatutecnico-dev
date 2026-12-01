# Inventario de wireframes

Prototipo navegable en móvil (375 px). Abre `INDEX.html` o `01-inicio.html` en el navegador.

| # | Pantalla | Archivo | Casos de uso | Elementos clave | Lleva a |
|---|---|---|---|---|---|
| 01 | Inicio | [01-inicio.html](01-inicio.html) | UC-01, UC-02, UC-03 | Propuesta de valor, CTA principal, servicios, cómo funciona, reseñas, tienda | 02-servicio, 17-emergencia, 10-tienda, 15-login, 12-carrito |
| 02 | Servicio por especialidad | [02-servicio.html](02-servicio.html) | UC-01 | Qué incluye, precio referencial, preguntas frecuentes | 03-tecnicos, 01-inicio |
| 03 | Técnicos | [03-tecnicos.html](03-tecnicos.html) | UC-01 | Lista filtrable por distrito y disponibilidad, estado vacío | 04-tecnico, 02-servicio, 17-emergencia |
| 04 | Perfil público del técnico | [04-tecnico.html](04-tecnico.html) | UC-01 | Verificación, reseñas, trabajos, tarifa, CTA Solicitar | 05-paso1-solicitud, 03-tecnicos |
| 05 | Paso 1 · Describe tu problema | [05-paso1-solicitud.html](05-paso1-solicitud.html) | UC-01, UC-02 | Tipo de falla, detalle, fotos, urgencia, dirección | 06-paso2-cotizacion, 01-inicio |
| 06 | Paso 2 · Cotización en chat | [06-paso2-cotizacion.html](06-paso2-cotizacion.html) | UC-01 | Chat + tarjeta de cotización formal | 07-paso3-reserva, 03-tecnicos |
| 07 | Paso 3 · Confirma y paga | [07-paso3-reserva.html](07-paso3-reserva.html) | UC-01 | Resumen, método de pago, pago protegido, política de cancelación | 08-paso4-seguimiento, 06-paso2-cotizacion |
| 08 | Paso 4 · Técnico en camino | [08-paso4-seguimiento.html](08-paso4-seguimiento.html) | UC-01, UC-05 | Estado, mapa, ETA, chat y llamada | 09-paso5-finalizado, 06-paso2-cotizacion |
| 09 | Paso 5 · Servicio finalizado | [09-paso5-finalizado.html](09-paso5-finalizado.html) | UC-01 | Confirmación, garantía, calificación, comprobante | 16-cuenta, 17-emergencia |
| 10 | Tienda Chapa | [10-tienda.html](10-tienda.html) | UC-03 | Catálogo con búsqueda, filtros y orden | 11-producto, 12-carrito |
| 11 | Ficha de producto | [11-producto.html](11-producto.html) | UC-03 | Precio, stock, envío honesto, añadir, puente a servicio | 12-carrito, 02-servicio, 10-tienda |
| 12 | Carrito | [12-carrito.html](12-carrito.html) | UC-03 | Solo productos, cupón, total con envío | 13-checkout, 10-tienda |
| 13 | Checkout de la tienda | [13-checkout.html](13-checkout.html) | UC-03, UC-04 | Envío, pago y revisión | 14-pedido, 12-carrito |
| 14 | Pedido confirmado | [14-pedido.html](14-pedido.html) | UC-03 | Número, fecha estimada, estados del envío | 16-cuenta, 02-servicio, 10-tienda |
| 15 | Iniciar sesión | [15-login.html](15-login.html) | UC-04 | Rol, credenciales, accesos rápidos, retorno | 16-cuenta, 18-panel-tecnico, 01-inicio |
| 16 | Mi cuenta | [16-cuenta.html](16-cuenta.html) | UC-05 | Servicio activo, historial, pedidos, pestañas | 08-paso4-seguimiento, 05-paso1-solicitud, 14-pedido, 01-inicio |
| 17 | Emergencia 24/7 | [17-emergencia.html](17-emergencia.html) | UC-02 | WhatsApp inmediato o pedido web con urgencia preseleccionada | 05-paso1-solicitud, 01-inicio |
| 18 | Panel del técnico | [18-panel-tecnico.html](18-panel-tecnico.html) | UC-06 | Disponibilidad, solicitudes nuevas, en curso | 06-paso2-cotizacion, 01-inicio |
