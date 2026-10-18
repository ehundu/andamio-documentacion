---
titulo: Organizar las secciones
descripcion: Cómo se agrupan las páginas, cómo se ordenan y cómo añadir una sección nueva.
orden: 10
---
Las secciones del menú son carpetas de `contenido/`. La documentación trae tres, `empezar/`, `guias/` y `referencia/`, y cada una de sus páginas aparece bajo el título de su sección.

## El orden

Hay dos órdenes, y los dos son fáciles de cambiar:

- **El de las secciones** es el de `datos/secciones.yml`. La primera de esa lista va arriba del menú.
- **El de las páginas dentro de una sección** lo da el campo `orden` de cada una, de menor a mayor. Los números solo se comparan entre las páginas de la misma sección, así que no hace falta que sigan una cuenta: usa 10, 20, 30 y te quedan huecos para páginas nuevas.

El «anterior» y el «siguiente» siguen el orden del menú, de arriba abajo, y pasan de una sección a la siguiente.

## Añadir una sección

Tres pasos:

1. Crea la carpeta, por ejemplo `contenido/tutoriales/`.
2. Dentro, un `_datos.yml` con lo que comparten sus páginas. Copia el de otra sección y cambia la clave:

   ```yaml
   plantilla: documentacion
   seccion: tutoriales
   etiquetas: [documentacion]
   ```

3. Una entrada en `datos/secciones.yml` con esa misma clave, un título y un resumen de una frase:

   ```yaml
   - clave: tutoriales
     titulo: Tutoriales
     resumen: Paso a paso, de principio a fin.
   ```

Las páginas que pongas en la carpeta salen solas en el menú y en la portada.

## Qué pasa con una página sin sección

Si una página no dice a qué sección pertenece, no sale en el menú ni en la portada, pero existe, y se llega a ella por su dirección. Sirve para páginas que quieres tener sin anunciar.
