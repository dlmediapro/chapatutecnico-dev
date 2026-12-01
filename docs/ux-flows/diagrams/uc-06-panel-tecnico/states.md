# UC-06 · Panel del técnico — Estados

Es la **misma máquina de estados** de UC-01 vista desde el lado del técnico: lo que Roberto marca es lo que María ve.

```mermaid
stateDiagram-v2
    [*] --> Nueva
    Nueva --> Rechazada: Rechazar con motivo
    Nueva --> Cotizada: Enviar cotización
    Cotizada --> Confirmada: Cliente paga
    Confirmada --> EnCamino: Marcar En camino
    EnCamino --> EnServicio: Marcar Llegué
    EnServicio --> Finalizada: Marcar Trabajo terminado
    Finalizada --> PagoLiberado: Cliente confirma y califica
    PagoLiberado --> [*]
    Rechazada --> [*]
```
