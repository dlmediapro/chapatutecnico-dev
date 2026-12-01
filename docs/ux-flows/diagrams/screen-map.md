# Mapa general de pantallas

Navegación de toda la web agrupada por **quién puede ver cada pantalla**. Las pantallas en azul son **nuevas** en el rediseño.

```mermaid
graph LR
    subgraph PUB["Público (sin sesión)"]
        INI[Inicio]
        SRV[Servicios]
        CAT[Servicio por especialidad]
        TEC[Técnicos]
        PTE[Perfil público del técnico]
        TIE[Tienda Chapa]
        PRO[Ficha de producto]
        CAR[Carrito]
        COB[Cobertura]
        SOP[Ayuda y soporte]
        LOG[Iniciar sesión]
    end

    subgraph CLI["Cliente (con sesión)"]
        P1[Paso 1 · Describe tu problema]
        P2[Paso 2 · Cotización en chat]
        P3[Paso 3 · Confirma y paga]
        P4[Paso 4 · Técnico en camino]
        P5[Paso 5 · Servicio finalizado]
        CHK[Checkout de la tienda]
        PED[Pedido confirmado]
        CTA[Mi cuenta]
    end

    subgraph TCN["Técnico (con sesión)"]
        PAN[Panel del técnico]
    end

    INI --> SRV --> CAT --> TEC --> PTE --> P1
    INI -- Emergencia 24/7 --> P1
    P1 --> P2 --> P3 --> P4 --> P5 --> CTA
    INI --> TIE --> PRO --> CAR --> CHK --> PED --> CTA
    PRO -- ¿Te lo instalamos? --> CAT
    LOG -- cliente --> CTA
    LOG -- técnico --> PAN
    PAN -. responde cotización .-> P2
    CTA -. servicio activo .-> P4

    classDef screen fill:#e8e8e8,stroke:#999,stroke-width:2px
    classDef nuevo fill:#dbeafe,stroke:#2563eb,stroke-width:2px
    class INI,SRV,CAT,TEC,TIE,PRO,CAR,COB,SOP,LOG,P1,P2,P4,CHK,CTA,PAN screen
    class PTE,P3,P5,PED nuevo
```

## Navegación global

| Zona | Contenido | Por qué |
|---|---|---|
| **Header** | Logo (→ Inicio) · **Servicios · Técnicos · Tienda Chapa · Cobertura · Ayuda** · buscador · **Emergencia 24/7** · usuario · carrito | 5 secciones (Ley de Hick). "Inicio" sale del menú porque el logo ya lleva al inicio (convención de Jakob). "Emergencia" es el único botón de color en el header (efecto Von Restorff). |
| **Header del flujo de servicio** (Pasos 1–5) | Logo · indicador de 5 pasos · ayuda · salir | Se quita la distracción durante la conversión, pero siempre hay salida (Nielsen #3). |
| **Footer** | Solo páginas públicas: Servicios, Tienda, Cobertura, Nosotros, Ayuda, Libro de Reclamaciones, Términos | Se quitan "Perfil Técnico", "Detalle Solicitud" y "Bandeja de Mensajes", que son internas. |
| **Menú de usuario** (con sesión) | Mi cuenta · Mis servicios · Mis pedidos · Mensajes · Cerrar sesión | Todo lo privado en un solo lugar, siempre en la misma posición. |
| **Carrito** | Icono con número = productos de la tienda | El número cuenta solo productos; los servicios nunca entran al carrito. |
