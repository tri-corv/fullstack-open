## Ejercicio 0.4: Diagrama de aplicación de una sola página

```mermaid

sequenceDiagram

\&#x20;   participant browser

\&#x20;   participant server



\&#x20;   Note right of browser: El usuario escribe en el campo de texto y hace clic en Save



\&#x20;   browser->>server: HTTP POST https://studies.cs.helsinki.fi/exampleapp/new\\\_note

\&#x20;   activate server

\&#x20;   Note right of browser: El cuerpo de la petición lleva la nota (note=...)

\&#x20;   server-->>browser: 302 Found, redirección a /exampleapp/notes

\&#x20;   deactivate server



\&#x20;   Note left of server: El servidor guarda la nota y pide al navegador recargar la página



\&#x20;   browser->>server: HTTP GET https://studies.cs.helsinki.fi/exampleapp/notes

\&#x20;   activate server

\&#x20;   server-->>browser: HTML-code

\&#x20;   deactivate server



\&#x20;   browser->>server: HTTP GET https://studies.cs.helsinki.fi/exampleapp/main.css

\&#x20;   activate server

\&#x20;   server-->>browser: main.css

\&#x20;   deactivate server



\&#x20;   browser->>server: HTTP GET https://studies.cs.helsinki.fi/exampleapp/main.js

\&#x20;   activate server

\&#x20;   server-->>browser: main.js

\&#x20;   deactivate server



\&#x20;   Note right of browser: El navegador ejecuta el JavaScript que pide el JSON al servidor



\&#x20;   browser->>server: HTTP GET https://studies.cs.helsinki.fi/exampleapp/data.json

\&#x20;   activate server

\&#x20;   server-->>browser: \\\[{ content: "HTML is easy", date: "2019-05-23" }, ...]

\&#x20;   deactivate server



\&#x20;   Note right of browser: El navegador ejecuta el callback que renderiza las notas, incluida la nueva

```
