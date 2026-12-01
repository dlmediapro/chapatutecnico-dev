# UC-05 · Mi cuenta — Flujo de pantallas

```mermaid
graph TD
    A[Menú de usuario del header] --> B[Mi cuenta]
    B --> C[Mis servicios]
    B --> D[Mis pedidos]
    B --> E[Mensajes]
    B --> F[Direcciones · Pagos · Datos]
    C --> G{¿Servicio activo?}
    G -->|Sí| H[Paso 4 · Seguimiento]
    G -->|Finalizado| I[Comprobante · Calificar · Volver a contratar]
    I -->|Volver a contratar| J[Paso 1 con el mismo técnico]
    D --> K[Detalle y estado del envío]
    E --> L[Chat con el técnico]

    classDef screen fill:#e8e8e8,stroke:#999,stroke-width:2px
    classDef decision fill:#fff3cd,stroke:#ffc107,stroke-width:2px
    classDef action fill:#d4edda,stroke:#28a745,stroke-width:1px
    class A,B,C,D,E,F,H,K,L screen
    class G decision
    class I,J action
```
