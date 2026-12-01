# UC-04 · Iniciar sesión sin perder lo que estaba haciendo — Flujo

```mermaid
graph TD
    A[Acción protegida: enviar solicitud, pagar o Mi cuenta] --> B[Guarda returnUrl y lo escrito]
    B --> C[Iniciar sesión]
    C --> D{¿Rol?}
    D -->|Soy cliente| E[Correo o celular +51 · Google · código por WhatsApp]
    D -->|Soy técnico| F[Correo o celular · contraseña]
    E --> G{¿Datos válidos?}
    F --> G
    G -->|No| H[Error junto al campo · se conserva lo escrito]
    H --> C
    G -->|Sí| I{¿Hay returnUrl?}
    I -->|Sí| J[Vuelve exactamente a donde estaba]
    I -->|No, cliente| K[Mi cuenta]
    I -->|No, técnico| L[Panel del técnico]

    classDef screen fill:#e8e8e8,stroke:#999,stroke-width:2px
    classDef decision fill:#fff3cd,stroke:#ffc107,stroke-width:2px
    classDef error fill:#f8d7da,stroke:#dc3545,stroke-width:1px
    classDef action fill:#d4edda,stroke:#28a745,stroke-width:1px
    class A,C,K,L screen
    class D,G,I decision
    class H error
    class B,E,F,J action
```
