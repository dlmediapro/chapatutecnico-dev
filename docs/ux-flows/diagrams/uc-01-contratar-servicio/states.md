# UC-01 · Contratar un servicio — Estados del servicio

Estados de **una solicitud de servicio** (`chapa_reserva_activa.estado`). Cada estado tiene una pantalla y un mensaje propios, así el usuario siempre sabe en qué punto está (Nielsen #1).

```mermaid
stateDiagram-v2
    [*] --> Borrador: Paso 1 abierto
    Borrador --> Enviada: Enviar solicitud
    Enviada --> Cotizada: Técnico envía cotización
    Enviada --> SinRespuesta: 10 min sin respuesta
    SinRespuesta --> Enviada: Elegir otro técnico
    Cotizada --> Enviada: Cliente pide ajuste
    Cotizada --> Confirmada: Acepta y paga o elige efectivo
    Confirmada --> EnCamino: Técnico sale
    EnCamino --> EnServicio: Técnico llega
    EnServicio --> Finalizada: Cliente confirma el trabajo
    Finalizada --> Calificada: Cliente califica
    Calificada --> [*]

    Enviada --> Cancelada: Cliente cancela
    Cotizada --> Cancelada: Cliente cancela
    Confirmada --> Cancelada: Antes de que el técnico salga · reembolso total
    EnServicio --> EnGarantia: Reportar un problema
    EnGarantia --> Finalizada: Resuelto
    Cancelada --> [*]
```

| Estado | Lo que ve el cliente | Paso |
|---|---|---|
| Borrador | Formulario con lo escrito guardado | 1 |
| Enviada | "Roberto está revisando tu solicitud…" (con tiempo de respuesta típico) | 2 |
| Cotizada | Tarjeta de cotización con *Aceptar* / *Pedir ajuste* | 2 |
| Confirmada | "¡Reserva confirmada! Código CTT-804" | 3 → 4 |
| EnCamino / EnServicio | Mapa, tiempo estimado, chat y llamada | 4 |
| Finalizada | "¿Quedó bien el trabajo?" + comprobante | 5 |
| Cancelada | Motivo + reembolso + *Volver a solicitar* | — |
