## Ejercicio 0.6: Nueva nota en aplicación de una sola página

```mermaid
sequenceDiagram
    participant browser
    participant server

    Note right of browser: El usuario escribe en el campo de texto y hace clic en Save

    Note right of browser: El JavaScript crea la nota, la agrega a la lista y vuelve a dibujar las notas en pantalla

    browser->>server: HTTP POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    activate server
    Note right of browser: El cuerpo de la petición es JSON: { content: "...", date: "..." }
    server-->>browser: 201 Created
    deactivate server

    Note left of server: El servidor guarda la nota y responde sin pedir recargar la página
```