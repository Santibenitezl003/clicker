# Color Change Spec

## Feature
Cambio aleatorio de color del boton al hacer click

## User story
Como usuario, quiero que el boton cambie de color de manera aleatoria cada vez que hago click, para percibir una respuesta visual inmediata a mi interaccion.

## Functional requirements

### FR-1: Cambio de color por click
Cada vez que el usuario haga click en el boton principal, el boton debe cambiar su color visual.

### FR-2: Aleatoriedad controlada
El nuevo color debe elegirse de manera aleatoria en el momento exacto del click.

### FR-3: Sin repeticion consecutiva
El color elegido para un click no puede ser igual al color aplicado inmediatamente antes de ese click.

### FR-4: Sin cambios fuera del click
El color del boton no debe cambiar automaticamente al cargar la pagina, al pasar el mouse, por temporizadores, animaciones ni por otros eventos distintos del click del usuario.

### FR-5: Conservacion del contador
El cambio de color no debe alterar la logica existente del contador.
Cada click valido debe seguir incrementando el contador exactamente en 1.

### FR-6: Actualizacion inmediata
El nuevo color debe verse inmediatamente despues del click, en la misma interaccion.

## Non-functional requirements

### NFR-1: Legibilidad
El boton debe seguir siendo legible despues del cambio de color.

### NFR-2: Simplicidad tecnica
La funcionalidad debe implementarse solo con HTML, CSS y JavaScript vanilla.

### NFR-3: Alcance
No se requiere persistencia del color entre recargas.

## Acceptance criteria

### AC-1
Dado que el usuario abre la pagina,
cuando la interfaz termina de cargar,
entonces el boton conserva su color inicial sin cambios aleatorios automaticos.

### AC-2
Dado que el usuario hace un click en el boton,
cuando el click es procesado,
entonces el contador aumenta en 1 y el boton cambia a un color elegido aleatoriamente.

### AC-3
Dado que el usuario hace dos clicks consecutivos en el boton,
cuando ambos clicks son procesados,
entonces el segundo color aplicado no debe ser igual al color inmediatamente anterior.

### AC-4
Dado que el usuario no interactua con el boton,
cuando pasa el tiempo o mueve el mouse,
entonces el color del boton no cambia aleatoriamente.

### AC-5
Dado que el usuario hace varios clicks seguidos,
cuando cada click es procesado,
entonces cada click mantiene el incremento del contador de a 1 y el color solo cambia como resultado directo de ese click.

## Out of scope
- persistencia del color
- multiples botones
- configuracion manual de paleta por el usuario
- animaciones complejas
