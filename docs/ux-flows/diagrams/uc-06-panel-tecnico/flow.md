# UC-06 · El técnico atiende una solicitud — Flujo de pantallas

```mermaid
graph TD
    A[Iniciar sesión · Soy técnico] --> B[Panel del técnico]
    B --> C[Solicitudes nuevas]
    C --> D[Detalle de la solicitud de María]
    D --> E{¿Acepta el trabajo?}
    E -->|No| F[Rechazar con motivo]
    F --> C
    E -->|Sí| G[Chat · enviar cotización formal]
    G --> H{¿María pagó?}
    H -->|Esperando| G
    H -->|Sí| I[Marcar En camino]
    I --> J[Marcar Llegué]
    J --> K[Marcar Trabajo terminado]
    K --> L[Calificación y pago liberado]
    B --> M[Cambiar disponibilidad hoy]

    classDef screen fill:#e8e8e8,stroke:#999,stroke-width:2px
    classDef decision fill:#fff3cd,stroke:#ffc107,stroke-width:2px
    classDef error fill:#f8d7da,stroke:#dc3545,stroke-width:1px
    classDef action fill:#d4edda,stroke:#28a745,stroke-width:1px
    class A,B,C,D,G screen
    class E,H decision
    class F error
    class I,J,K,L,M action
```
