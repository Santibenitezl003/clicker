# Color Change Plan

## Objetivo
Agregar una mejora visual para que el boton principal cambie a un color aleatorio cada vez que el usuario haga click, sin repetir el color inmediatamente anterior y sin afectar el contador.

## Plan de implementacion

### 1. Definir la fuente de colores
- Crear una paleta predefinida de colores validos para el boton.
- Asegurar que los colores mantengan contraste suficiente con el texto.

### 2. Extender la logica del boton
- Mantener la logica actual de incremento del contador.
- Registrar el color actual del boton para poder evitar repeticiones consecutivas.
- Agregar una funcion que seleccione un color aleatorio distinto del actual.

### 3. Restringir el cambio al click
- Ejecutar el cambio de color exclusivamente dentro del handler del click del boton.
- Evitar que `hover`, carga inicial o cualquier otro evento alteren el color aleatoriamente.

### 4. Ajustar estilos base
- Mantener un color inicial fijo para el boton.
- Si hace falta, agregar una transicion corta para que el cambio se sienta intencional sin introducir animaciones fuera del click.

### 5. Verificar comportamiento esperado
- Confirmar que al cargar la pagina el boton no cambia solo.
- Confirmar que cada click incrementa el contador en 1.
- Confirmar que cada click cambia el color del boton.
- Confirmar que nunca se repite el color inmediatamente anterior.

## Archivos previstos
- `docs/color-change-spec.md`
- `script.js`
- `styles.css`

## Riesgos y cuidados
- No usar colores demasiado claros que hagan ilegible el texto.
- No introducir logica aleatoria fuera del evento de click.
- Mantener la solucion simple y alineada con la version actual sin backend.
