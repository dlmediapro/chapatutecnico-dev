# UC-04 · Iniciar sesión — Estados de la sesión

Un solo lugar decide el estado de sesión (`auth.js` + `ctt_is_authenticated` / `ctt_profile`), y **todas** las páginas lo leen. Así se acaba el "Iniciar sesión" en páginas donde ya hay sesión.

```mermaid
stateDiagram-v2
    [*] --> Visitante
    Visitante --> Autenticando: Enviar credenciales
    Autenticando --> Visitante: Error (mensaje junto al campo)
    Autenticando --> Cliente: Rol cliente
    Autenticando --> Tecnico: Rol técnico
    Cliente --> Visitante: Cerrar sesión
    Tecnico --> Visitante: Cerrar sesión
```

| Estado | Header muestra |
|---|---|
| Visitante | *Iniciar sesión* |
| Cliente | "María ▾" → Mi cuenta · Mis servicios · Mis pedidos · Mensajes · Cerrar sesión |
| Técnico | "Roberto ▾" → Panel · Mis trabajos · Mensajes · Cerrar sesión |
