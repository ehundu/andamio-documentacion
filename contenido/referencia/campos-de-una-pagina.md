---
titulo: Campos de una página
descripcion: Todo lo que puedes poner en el front matter de una página y lo que hace cada campo.
orden: 10
---
El front matter es el bloque entre `---` al principio de cada fichero. Estos son los campos que usa la documentación.

## Los de siempre

| Campo | Qué hace |
|---|---|
| `titulo` | El título de la página: el encabezado, la entrada del menú y el título de la pestaña. |
| `descripcion` | Una frase que dice de qué trata. Sale bajo el título, en la tarjeta de la portada y como descripción para los buscadores. |
| `orden` | Un número que decide su sitio dentro de la sección, de menor a mayor. |

## Los que casi nunca hacen falta

| Campo | Qué hace |
|---|---|
| `url` | Cambia la dirección de la página. Por ejemplo, `url: /instalacion/` la saca en `/instalacion/` en vez de en la de su carpeta. |
| `borrador` | Con `borrador: sí` la página no se publica. Para verla mientras trabajas: `composer servir -- --borradores`. |
| `listada` | Con `listada: no` la página se publica, pero no entra en el menú, en la portada, en el «anterior» y «siguiente» ni en el sitemap. Es lo que usa la página 404. |

## Los que ponen las carpetas

Estos no se escriben en cada página. Los pone el `_datos.yml` de la carpeta, y todas las páginas de ella los heredan:

| Campo | Qué hace |
|---|---|
| `seccion` | La clave de la sección de `datos/secciones.yml` a la que pertenece. |
| `plantilla` | La plantilla que la pinta. Las de la documentación usan `documentacion`. |
| `etiquetas` | La etiqueta `documentacion` es la que reúne todas las páginas en la colección que lee el menú. |

Una página puede escribir cualquiera de ellos en su front matter y gana el suyo.
