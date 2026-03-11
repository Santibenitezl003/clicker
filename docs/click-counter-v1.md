# Click Counter V1

## Fuente de verdad
- `docs/01-product-intent.md`
- `docs/02-functional-spec.md`

## Objetivo
Implementar la primera version de Click Counter Web como una pagina estatica simple usando HTML, CSS y JavaScript vanilla.

## Alcance
Incluye:
- una sola pagina
- un titulo principal
- un contador visible
- un unico boton para incrementar
- actualizacion inmediata en pantalla
- estado en memoria

No incluye:
- backend
- base de datos
- login o autenticacion
- persistencia
- analytics
- multiusuario
- decremento
- multiples botones

## Stack elegido
- HTML
- CSS
- JavaScript vanilla

## Estructura de archivos
```text
click-counter-sdd/
├── docs/
│   ├── 01-product-intent.md
│   ├── 02-functional-spec.md
│   └── click-counter-v1.md
├── index.html
├── styles.css
└── script.js
```

## Responsabilidad por archivo

### `index.html`
- definir la estructura base de la pagina
- renderizar un titulo principal
- renderizar un valor numerico visible para el contador
- renderizar un unico boton para incrementar
- vincular `styles.css`
- cargar `script.js` al final del `body`

### `styles.css`
- aplicar layout simple y claro
- centrar el contenido principal
- dar jerarquia visual al titulo, contador y boton
- asegurar legibilidad del valor del contador

### `script.js`
- inicializar el estado del contador en `0`
- obtener referencias del DOM
- renderizar el valor inicial en pantalla
- escuchar el click del boton
- incrementar exactamente `1` por click valido
- actualizar el valor visible inmediatamente

## Estructura exacta esperada

### HTML base
```html
<main>
  <h1>Click Counter</h1>
  <p id="count">0</p>
  <button id="increment-button">Sumar click</button>
</main>
```

### Logica base
```js
let count = 0;

const countElement = document.getElementById("count");
const incrementButton = document.getElementById("increment-button");

function renderCount() {
  countElement.textContent = count;
}

incrementButton.addEventListener("click", () => {
  count += 1;
  renderCount();
});

renderCount();
```

## Orden de implementacion
1. Crear `index.html` con titulo, contador y boton.
2. Asignar ids claros a contador y boton.
3. Crear `styles.css` con estilos simples y legibles.
4. Crear `script.js` con estado en memoria y render inicial en `0`.
5. Agregar el listener del boton para incrementar el contador de a `1`.
6. Verificar que cada click actualice inmediatamente el numero en pantalla.
7. Probar recarga de pagina para confirmar que no existe persistencia.

## Mapeo contra requisitos
- `FR-1`: se cumple con titulo, contador visible y boton en `index.html`.
- `FR-2`: se cumple inicializando `count` en `0`.
- `FR-3`: se cumple sumando exactamente `1` por click.
- `FR-4`: se cumple re-renderizando inmediatamente luego de cada click.
- `FR-5`: se cumple al no guardar estado fuera de memoria.

## Validacion manual
- abrir la pagina y confirmar que el contador muestra `0`
- hacer un click y confirmar que muestra `1`
- llevar el contador a `3`, hacer un click y confirmar que muestra `4`
- recargar la pagina y confirmar que el contador puede volver a `0`

## Criterio de terminado
La version queda lista cuando la pagina muestra el contador en `0`, el boton incrementa exactamente de a `1`, la actualizacion es inmediata y la recarga reinicia el estado sin errores.
