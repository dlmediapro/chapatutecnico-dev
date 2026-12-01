# UC-01 · Contratar un servicio — Flujo de pantallas

```mermaid
graph TD
    A[Inicio o Servicios] --> B[Servicio por especialidad]
    B -->|Ver técnicos disponibles| C[Técnicos]
    C --> D{¿Hay técnicos en tu distrito?}
    D -->|No| E[Estado vacío: Avisarme o WhatsApp 24/7]
    D -->|Sí| F[Perfil público del técnico]
    F -->|Solicitar a Roberto| G[Paso 1 · Describe tu problema]
    G --> H{¿Tiene sesión?}
    H -->|No| I[Iniciar sesión · vuelve con lo escrito]
    I --> J
    H -->|Sí| J[Paso 2 · Cotización en chat]
    J --> K{¿Acepta la cotización?}
    K -->|No| L[Negociar o buscar otro técnico]
    L --> C
    K -->|Sí| M[Paso 3 · Confirma y paga]
    M --> N{¿Pago aprobado?}
    N -->|No| O[Error claro + otro método]
    O --> M
    N -->|Sí o efectivo| P[Paso 4 · Técnico en camino]
    P --> Q[Paso 5 · Servicio finalizado]
    Q --> R[Calificar y ver comprobante]

    classDef screen fill:#e8e8e8,stroke:#999,stroke-width:2px
    classDef nuevo fill:#dbeafe,stroke:#2563eb,stroke-width:2px
    classDef decision fill:#fff3cd,stroke:#ffc107,stroke-width:2px
    classDef error fill:#f8d7da,stroke:#dc3545,stroke-width:1px
    classDef action fill:#d4edda,stroke:#28a745,stroke-width:1px
    class A,B,C,G,I,J,P screen
    class F,M,Q nuevo
    class D,H,K,N decision
    class E,O,L error
    class R action
```

## El indicador de progreso (igual en los 5 pasos)

```
① Describe   ② Cotización   ③ Confirma y paga   ④ En camino   ⑤ Finalizado
```

- Los pasos completados se pueden volver a ver, pero no editar después de pagar.
- El monto (**S/ 85.00** en la demo) nace en la cotización del Paso 2 y se muestra **idéntico** en los Pasos 3, 4 y 5 y en el comprobante.
- La tarjeta del técnico muestra **"Desde S/ 80"**: es la tarifa de visita y diagnóstico, y la cotización la reemplaza.
