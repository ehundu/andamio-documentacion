---
titulo: Escribir con Markdown
descripcion: Encabezados, enlaces entre páginas, código, tablas, notas e imágenes.
orden: 20
---
El cuerpo de cada página es Markdown corriente. Esto es lo que más vas a usar.

## Encabezados

Los encabezados de nivel 2 y 3 (`##` y `###`) llevan un enlace permanente, y con ellos se hace el índice «En esta página» de la derecha. El título de la página ya es el `<h1>`, así que dentro del texto se empieza por el nivel 2.

### Un encabezado de nivel 3

Aparece en el índice, sangrado bajo el de nivel 2 que lo contiene.

## Enlaces entre páginas

Para enlazar otra página de la documentación, escribe su dirección completa desde la raíz, que es el nombre del fichero sin la extensión: [Organizar las secciones](/guias/organizar-las-secciones/). Si renombras un fichero, el enlace deja de funcionar, y Ehundu no lo avisa. Antes de publicar, repasa los enlaces.

Un enlace a otra web se abre en una pestaña nueva y lleva un aviso para los lectores de pantalla: [Ehundu](https://ehundu.com).

## Código

Un bloque de código se escribe entre tres acentos graves, con el lenguaje detrás del primero:

```php
<?php

echo 'Hola desde la documentación';
```

Y el código dentro de una frase, entre acentos graves simples, como `composer servir`.

## Tablas y notas

Una tabla:

| Orden | Sale |
|---|---|
| 10 | Primero |
| 20 | Después |

Una nota destacada es una cita:

> **Ojo.** Una cita sirve para avisar de algo importante sin interrumpir el texto.

## Imágenes

Pon las imágenes en `publico/img/` y escríbelas con su dirección desde la raíz. Una imagen sola en su párrafo se convierte en una figura, y su texto alternativo es a la vez el pie de foto:

```markdown
![El menú de la documentación](/img/menu.png)
```
