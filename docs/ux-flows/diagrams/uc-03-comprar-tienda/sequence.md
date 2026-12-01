# UC-03 · Comprar en Tienda Chapa — Secuencia

En la demo, el carrito vive en `localStorage` (`chapa_cart`) y el pedido se simula. El proveedor aliado es quien despacha.

```mermaid
sequenceDiagram
    actor C as María (cliente)
    participant W as Web (front-end)
    participant A as API Chapa
    participant P as Proveedor aliado

    C->>W: Añade el taladro DWD024K
    W->>W: Guarda en chapa_cart y actualiza el contador
    C->>W: Ir a pagar
    W->>A: POST /pedidos {items, dirección}
    A->>P: GET /stock?sku=DWD024K
    alt Hay stock
        P-->>A: 200 {stock: 12}
        A-->>W: 201 {pedido: TC-1042, entrega: 2–5 días}
        W-->>C: Pedido confirmado
        A->>P: POST /ordenes (despachar a la dirección de María)
        P-->>A: Guía del courier
        A-->>W: Estado Despachado → En camino → Entregado
    else Sin stock
        P-->>A: 200 {stock: 0}
        A-->>W: 409 {motivo: sin stock}
        W-->>C: "Este producto se agotó" + alternativas
    end
```
