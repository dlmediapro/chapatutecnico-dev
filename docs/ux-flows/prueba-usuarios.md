# Plan de prueba con usuarios — Chapa Tu Técnico

> La evaluación heurística ([validacion.md](validacion.md)) es la opinión de un experto. Esta prueba confirma con **personas reales** que el flujo se entiende. Con 5 participantes se encuentra la mayoría de los problemas de usabilidad (Nielsen, 2000).

## 1. Objetivo

Comprobar que una persona sin explicación previa puede **contratar un técnico** y **comprar en la Tienda Chapa** de punta a punta, y medir dónde duda.

## 2. Participantes (5)

| Perfil | Cantidad | Por qué |
|---|---|---|
| Adulto de 30–55 años en Lima que contrató un técnico en el último año | 3 | Usuario principal del marketplace |
| Persona que compra herramientas por internet | 1 | Usuario de la tienda (dropshipping) |
| Persona mayor de 60 o con baja experiencia digital | 1 | Caso límite de legibilidad y tamaño táctil |

Al menos 3 lo hacen **en su propio celular** (la mayoría del tráfico local es móvil).

## 3. Preparación

- Abrir la demo publicada o `http://localhost:3000` con `npm start`.
- Datos limpios antes de cada participante: en la consola del navegador, `localStorage.clear()`.
- Credenciales de demo: cualquier correo válido y una contraseña de 6+ caracteres (entra como María González).
- Grabar pantalla y voz con permiso firmado. Pedir que **piense en voz alta**.

## 4. Tareas (escenarios realistas, sin decir dónde hacer clic)

| # | Escenario que se lee al participante | Éxito = | Tiempo esperado |
|---|---|---|---|
| T1 | "Se fue la luz en tu cocina y huele a quemado. Consigue un electricista para hoy." | Llega al **Paso 2** con la cotización visible | < 3 min |
| T2 | "Aceptas el precio. Paga con Yape desde tu celular." | Confirma el pago y llega al **Paso 4** (sin intentar escanear su propia pantalla) | < 2 min |
| T3 | "El técnico terminó y todo quedó bien. Ciérralo y déjale una calificación." | Calificación enviada en el **Paso 5** | < 1 min |
| T4 | "Te quedaste afuera de tu casa a las 11 p. m. ¿Qué harías en esta web?" | Abre **Emergencia 24/7** y elige WhatsApp o pedido web | < 30 s |
| T5 | "Quieres un tablero eléctrico nuevo y que alguien te lo instale." | Añade el tablero al carrito **y** encuentra "¿Necesitas que te lo instalen?" | < 3 min |
| T6 | "Paga el pedido y averigua cuándo llega." | Ve "Pedido confirmado" y la fecha de entrega | < 3 min |

## 5. Métricas

| Métrica | Cómo se mide | Meta |
|---|---|---|
| Tasa de éxito por tarea | Completa sin ayuda = 1 · con ayuda = 0,5 · no completa = 0 | ≥ 80 % |
| Tiempo por tarea | Cronómetro desde que termina de leer el escenario | Dentro del tiempo esperado |
| Errores | Clics que lo alejan de la meta, vueltas atrás, búsquedas fallidas | ≤ 1 por tarea |
| Facilidad percibida (SEQ) | "Del 1 al 7, ¿qué tan fácil fue?" tras cada tarea | ≥ 5,5 |
| Satisfacción global (SUS) | Cuestionario SUS de 10 preguntas al final | ≥ 68 (promedio de la industria) |

## 6. Guion del moderador

1. **Bienvenida (2 min):** "Estamos probando la web, no a ti. No hay respuestas incorrectas. Piensa en voz alta."
2. **Contexto (1 min):** "Imagina que vives en Surco y necesitas un técnico en casa."
3. **Tareas T1–T6 (15 min):** leer el escenario, no ayudar. Si se traba más de 1 minuto: "¿Qué esperabas encontrar?".
4. **SEQ** después de cada tarea.
5. **Cierre (5 min):** SUS y tres preguntas: "¿Qué te dio confianza?", "¿Qué te hizo dudar?", "¿Pagarías por adelantado con 'pago protegido'?".

## 7. Hoja de registro (una por participante)

| Tarea | Éxito (1 / 0,5 / 0) | Tiempo | Errores | SEQ (1–7) | Cita textual / observación |
|---|---|---|---|---|---|
| T1 | | | | | |
| T2 | | | | | |
| T3 | | | | | |
| T4 | | | | | |
| T5 | | | | | |
| T6 | | | | | |
| **SUS** | | | | | |

## 8. Qué mirar con especial atención (hipótesis a validar)

| Hipótesis del rediseño | Se confirma si… |
|---|---|
| El indicador de 5 pasos orienta | Nadie pregunta "¿y ahora qué sigue?" |
| "Desde S/ 80" + cotización S/ 85 no genera desconfianza | Nadie se sorprende con el precio final |
| En celular nadie intenta escanear el QR de su propia pantalla | En T2 usa "Copiar número" |
| La emergencia se encuentra sin buscarla | T4 en menos de 30 s |
| El puente tienda → servicio se ve | En T5 encuentra la instalación sin ayuda |
| "Pago protegido" da confianza para pagar antes | Lo menciona como positivo en el cierre |

## 9. Después de la prueba

Agrupar los hallazgos en un diagrama de afinidad (skill `affinity-diagram`), puntuarlos con la misma escala de severidad de Nielsen y priorizar los de severidad 3–4 para la siguiente iteración.
