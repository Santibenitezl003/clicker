# Functional Spec

## Feature
Click counter page

## User story
Como usuario, quiero presionar un botón y ver aumentar un contador para confirmar que mi interacción fue registrada.

## Functional requirements

### FR-1: Render inicial
La página debe mostrar:
- un título principal
- un valor numérico visible del contador
- un botón para incrementar el contador

### FR-2: Valor inicial
Al cargar la página por primera vez, el contador debe iniciar en 0.

### FR-3: Incremento por click
Cada vez que el usuario haga click en el botón, el contador debe aumentar exactamente en 1.

### FR-4: Actualización visual inmediata
Después de cada click válido, el nuevo valor debe mostrarse inmediatamente en pantalla.

### FR-5: Persistencia
En esta versión no se requiere persistencia.
Si el usuario recarga la página, el contador puede volver a 0.

## Non-functional requirements

### NFR-1: Simplicidad
La interfaz debe ser simple y entendible sin instrucciones.

### NFR-2: Tiempo de respuesta
La actualización visual del contador debe sentirse inmediata para el usuario.

### NFR-3: Alcance técnico
La primera versión debe poder implementarse sin backend ni base de datos.

## Acceptance criteria

### AC-1
Dado que el usuario abre la página,
cuando la interfaz carga,
entonces debe ver el contador en 0.

### AC-2
Dado que el contador está en 0,
cuando el usuario hace un click en el botón,
entonces el contador debe mostrar 1.

### AC-3
Dado que el contador está en 3,
cuando el usuario hace un click en el botón,
entonces el contador debe mostrar 4.

### AC-4
Dado que el usuario recarga la página,
cuando la aplicación vuelve a iniciar,
entonces el contador puede volver a 0.

## Out of scope
Esta versión no incluye:
- persistencia local
- base de datos
- autenticación
- múltiples botones
- decremento
- analytics
- tests end-to-end
- soporte multiusuario

## Open questions
- Ninguna por ahora.
