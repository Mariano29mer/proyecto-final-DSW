# No Manches, Mi Termo

Foro escolar de objetos perdidos, creado con React, Vite y React Router. Proyecto demostrativo sin servidor ni base de datos.

## Abrir en Visual Studio Code

1. Descomprime el ZIP y abre la carpeta que contiene `package.json` en VS Code.
2. Instala Node.js 22.12 o superior (se recomienda una versión LTS reciente). El proyecto conserva las dependencias del archivo original.
3. Abre Terminal > Nueva terminal y ejecuta:

```bash
npm ci
npm run dev
```

4. Abre la dirección que indica Vite (habitualmente `http://localhost:5173`).

## Códigos para la demostración

| Objeto fijo | Código de borrado |
| --- | --- |
| Termo Azul | `123456` |
| Mochila Negra | `234567` |
| Llaves con Llavero | `345678` |
| Chamarra de la Escuela | `456789` |
| Estuche de Lápices | `567890` |
| Termo Rojo | `678901` |

Los nuevos reportes reciben un código aleatorio de seis dígitos, diferente de los códigos de las publicaciones existentes. El código se muestra en el modal de confirmación; anótalo antes de cerrarlo. Los códigos de ejemplo no aparecen en las tarjetas.

## Prueba manual

1. Abre la página inicial. Deben aparecer seis tarjetas.
2. Pulsa «¿Lo encontraste?» en Termo Azul. Introduce `234567`: debe aparecer un error y no debe eliminarse ningún objeto.
3. Introduce `123456`: solo debe eliminarse Termo Azul y aparecer «¡Publicación borrada!».
4. Publica otro objeto llenando los campos obligatorios (foto opcional, máximo 2 MB). Anota el código que aparece en el modal.
5. Pulsa «Ver publicación». La tarjeta nueva debe aparecer al inicio. Prueba un código incorrecto y luego el correcto.
6. Recarga la página para comprobar que las publicaciones y los borrados permanecen guardados.

Para reiniciar la demostración y recuperar las seis tarjetas originales, abre las herramientas de desarrollador del navegador (F12) y ejecuta en la consola:

```js
localStorage.removeItem('no-manches-mi-termo-v1');
location.reload();
```

## Archivos principales

- `src/App.jsx`: rutas, estado compartido y almacenamiento local.
- `src/paginas/Home.jsx`: foro, listado de objetos y modales de borrado.
- `src/paginas/Publicacion.jsx`: formulario, imagen y confirmación con código.
- `src/componentes/publicacion.jsx`: tarjeta reutilizable de cada objeto.
- `src/componentes/Modal.jsx`: ventana modal accesible con el elemento `dialog`.
- `src/datos/publicaciones.js`: seis objetos de ejemplo, creación y validación de códigos.
- `src/paginas/Nosotros.jsx`: información del equipo.

## Pruebas

`npm test` ejecuta las pruebas de la lógica de creación, borrado y almacenamiento con Node, sin dependencias adicionales. `npm run build` compila la aplicación después de instalar las dependencias. En el entorno de entrega se comprobaron las pruebas de lógica y la sintaxis JSX; no fue posible descargar las dependencias para ejecutar Vite ni comprobar el flujo completo en un navegador.

## Alcance

La información se guarda en `localStorage` del navegador y no se sincroniza entre dispositivos o usuarios. Si se agota el almacenamiento, se muestra un aviso y los cambios se mantienen mientras la aplicación siga abierta. Los códigos son una validación de demostración, no seguridad real: pueden verse o modificarse desde las herramientas de desarrollador. Para un foro real se necesitarían un servidor, una base de datos, autenticación y protección de datos personales. Para presentar el proyecto, usa contactos ficticios.
