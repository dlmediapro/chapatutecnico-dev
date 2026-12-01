# UC-03 · Comprar en Tienda Chapa — Estados

## Estados del carrito

```mermaid
stateDiagram-v2
    [*] --> Vacio
    Vacio --> ConProductos: Añadir producto
    ConProductos --> ConProductos: Cambiar cantidad o aplicar cupón
    ConProductos --> Vacio: Quitar el último producto
    ConProductos --> EnCheckout: Ir a pagar
    EnCheckout --> ConProductos: Volver al carrito
    EnCheckout --> Pagado: Pago aprobado
    Pagado --> [*]
```

## Estados del pedido (dropshipping)

```mermaid
stateDiagram-v2
    [*] --> Confirmado: Pago aprobado
    Confirmado --> DespachadoProveedor: El proveedor prepara el envío
    DespachadoProveedor --> EnCamino: Courier recoge
    EnCamino --> Entregado
    Confirmado --> Cancelado: Sin stock en el proveedor · reembolso
    Entregado --> EnDevolucion: Solicitar devolución (7 días)
    Entregado --> [*]
    EnDevolucion --> [*]
    Cancelado --> [*]
```
