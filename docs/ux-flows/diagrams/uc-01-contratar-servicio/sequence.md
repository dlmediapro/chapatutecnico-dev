# UC-01 · Contratar un servicio — Secuencia

En la demo, **API** es simulada por `localStorage` (claves `chapa_consulta_actual` y `chapa_reserva_activa`). Las rutas HTTP muestran cómo se conectaría un backend real sin cambiar las pantallas.

```mermaid
sequenceDiagram
    actor C as María (cliente)
    participant W as Web (front-end)
    participant A as API Chapa
    actor T as Roberto (técnico)

    C->>W: Envía Paso 1 (falla, fotos, urgencia)
    W->>A: POST /solicitudes
    A-->>W: 201 {id: CTT-804, estado: Enviada}
    A->>T: Notifica nueva solicitud
    T->>A: POST /solicitudes/CTT-804/cotizacion {monto: 85}
    A-->>W: estado Cotizada
    W-->>C: Muestra la cotización en el chat
    C->>W: Acepta y elige Yape
    W->>A: POST /solicitudes/CTT-804/pago
    alt Pago aprobado
        A-->>W: 200 {estado: Confirmada}
        W-->>C: Paso 4 · Técnico en camino
    else Pago rechazado
        A-->>W: 402 {motivo}
        W-->>C: "Tu pago fue rechazado" + otro método
    end
    T->>A: PATCH estado EnCamino → EnServicio → Finalizada
    A-->>W: Actualiza el seguimiento
    C->>W: Confirma el trabajo y califica 5★
    W->>A: POST /solicitudes/CTT-804/calificacion
    A->>T: Libera el pago
```
