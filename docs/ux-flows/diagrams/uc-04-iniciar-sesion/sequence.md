# UC-04 · Iniciar sesión — Secuencia

```mermaid
sequenceDiagram
    actor U as Visitante
    participant W as Web (front-end)
    participant A as API Chapa

    U->>W: Pulsa "Enviar solicitud" sin sesión
    W->>W: Guarda borrador y returnUrl=solicitud.html
    W-->>U: Muestra Iniciar sesión
    U->>W: Correo + contraseña (Soy cliente)
    W->>A: POST /auth/login
    alt Credenciales válidas
        A-->>W: 200 {token, perfil, rol: cliente}
        W->>W: Guarda ctt_profile y ctt_is_authenticated
        W-->>U: Vuelve a solicitud.html con el borrador
    else Credenciales inválidas
        A-->>W: 401
        W-->>U: "Correo o contraseña incorrectos" junto al campo
    end
```
