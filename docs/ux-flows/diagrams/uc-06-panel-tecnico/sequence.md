# UC-06 · Panel del técnico — Secuencia

```mermaid
sequenceDiagram
    actor T as Roberto (técnico)
    participant P as Panel (front-end)
    participant A as API Chapa
    actor C as María (cliente)

    A->>P: Nueva solicitud CTT-804
    T->>P: Abre el detalle
    T->>P: Envía cotización S/ 85.00
    P->>A: POST /solicitudes/CTT-804/cotizacion
    A->>C: La cotización aparece en su chat
    C->>A: Acepta y paga
    A-->>P: estado Confirmada
    T->>P: En camino → Llegué → Trabajo terminado
    P->>A: PATCH /solicitudes/CTT-804/estado
    A->>C: Actualiza su seguimiento
    C->>A: Confirma y califica
    A-->>P: Pago liberado · nueva reseña
```
