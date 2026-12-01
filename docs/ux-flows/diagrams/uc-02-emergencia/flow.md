# UC-02 · Emergencia 24/7 — Flujo de pantallas

Variante rápida de UC-01: se salta la elección de servicio y de técnico.

```mermaid
graph TD
    A[Cualquier página] -->|Emergencia 24/7 en el header| B[Hoja de emergencia]
    B -->|Escribir por WhatsApp| C[WhatsApp 998 204 667]
    B -->|Pedir por la web| D{¿Tu distrito tiene cobertura?}
    D -->|No| E[Aviso + mapa de Cobertura]
    D -->|Sí| F[Paso 1 con 'Hoy, lo antes posible' marcado]
    F --> G[El sistema asigna al técnico disponible más cercano]
    G --> H[Paso 2 · Cotización — continúa como UC-01]

    classDef screen fill:#e8e8e8,stroke:#999,stroke-width:2px
    classDef nuevo fill:#dbeafe,stroke:#2563eb,stroke-width:2px
    classDef decision fill:#fff3cd,stroke:#ffc107,stroke-width:2px
    classDef error fill:#f8d7da,stroke:#dc3545,stroke-width:1px
    classDef action fill:#d4edda,stroke:#28a745,stroke-width:1px
    class A,F,H screen
    class B nuevo
    class D decision
    class E error
    class C,G action
```
