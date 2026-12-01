# UC-03 · Comprar en Tienda Chapa — Flujo de pantallas

```mermaid
graph TD
    A[Tienda Chapa] -->|Filtra, ordena o busca| B[Ficha de producto]
    B --> C{¿Hay stock en el proveedor?}
    C -->|No| D[Agotado · Avísame]
    C -->|Sí| E[Añadir al carrito]
    E --> F[Confirmación: Ver carrito o Seguir comprando]
    F -->|Seguir| A
    F -->|Ver carrito| G[Carrito · solo productos]
    B -->|¿Te lo instalamos?| S[UC-01 con la especialidad elegida]
    G --> H{¿Tiene sesión?}
    H -->|No| I[Iniciar sesión o comprar como invitado]
    I --> J
    H -->|Sí| J[Checkout: envío → pago → revisión]
    J --> K{¿Pago aprobado?}
    K -->|No| L[Error claro + otro método]
    L --> J
    K -->|Sí| M[Pedido confirmado]
    M --> N[Mi cuenta › Mis pedidos]

    classDef screen fill:#e8e8e8,stroke:#999,stroke-width:2px
    classDef nuevo fill:#dbeafe,stroke:#2563eb,stroke-width:2px
    classDef decision fill:#fff3cd,stroke:#ffc107,stroke-width:2px
    classDef error fill:#f8d7da,stroke:#dc3545,stroke-width:1px
    classDef action fill:#d4edda,stroke:#28a745,stroke-width:1px
    class A,B,G,I,J,N screen
    class M nuevo
    class C,H,K decision
    class D,L error
    class E,F,S action
```

## Reglas de dropshipping visibles para el cliente

| Dónde | Mensaje | Por qué |
|---|---|---|
| Ficha de producto | "Llega en 2–5 días hábiles · Enviado por proveedor aliado" | Expectativa honesta: no hay stock propio. Reemplaza el falso "Envío en 30 min". |
| Carrito | Fecha estimada de entrega por producto | Nielsen #1: visibilidad del estado. |
| Pedido confirmado | Estados: Confirmado → Despachado por proveedor → En camino → Entregado | Reduce las consultas a soporte. |
| Ficha de producto | Bloque *"¿Necesitas que te lo instalen?"* | Une los dos negocios: la herramienta lleva al servicio. |
