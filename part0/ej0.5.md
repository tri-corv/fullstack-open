## Ejercicio 0.5: Aplicación de una sola página

```mermaid
sequenceDiagram
    participant browser
    participant server

    Note right of browser: El usuario abre https://studies.cs.helsinki.fi/exampleapp/spa

    browser->>server: HTTP GET https://studies.cs.helsinki.fi/exampleapp/spa
    activate server
    server-->>browser: HTML-code
    deactivate server

    browser->>server: HTTP GET https://studies.cs.helsinki.fi/exampleapp/main.css
    activate server
    server-->>browser: main.css
    deactivate server

    browser->>server: HTTP GET https://studies.cs.helsinki.fi/exampleapp/spa.js
    activate server
    server-->>browser: spa.js
    deactivate server

    Note right of browser: El navegador ejecuta el JavaScript que pide el JSON al servidor

    browser->>server: HTTP GET https://studies.cs.helsinki.fi/exampleapp/data.json
    activate server
    server-->>browser: [{ content: "HTML is easy", date: "2019-05-23" }, ...]
    deactivate server

    Note right of browser: El navegador ejecuta el callback que renderiza las notas
```