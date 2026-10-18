---
titulo: Tu primera página
descripcion: Crear una página nueva en tres pasos y verla en el menú.
orden: 20
---
Una página es un fichero Markdown dentro de la carpeta de su sección. Para crear una:

1. Copia un fichero de `contenido/guias/` y ponle un nombre nuevo. El nombre es su dirección: `mi-pagina.md` sale en `/guias/mi-pagina/`.
2. Cambia su front matter, el bloque entre `---` del principio:

   ```yaml
   ---
   titulo: Mi página
   descripcion: Una frase que dice de qué trata. Sale en la portada.
   orden: 40
   ---
   ```

3. Escribe el texto debajo.

No hace falta tocar nada más. La página sale en el menú, en la portada y en el «anterior» y «siguiente», en el sitio que le toque por su `orden`.

## Verla mientras escribes

```
composer servir
```

Abre http://127.0.0.1:8000/ y la página se actualiza cada vez que guardas el fichero.

Cada campo del front matter, con lo que hace, está en [Campos de una página](/referencia/campos-de-una-pagina/).
