---
titulo: Los ficheros del andamio
descripcion: Qué hay en cada carpeta y cuáles vas a tocar.
orden: 20
---
Estas son las carpetas del proyecto y para qué sirve cada una:

```
sitio.yml                  el nombre, la dirección, los encabezados y adónde se publica
contenido/                 las páginas, en Markdown: cada fichero es una página
  index.md                 la portada
  404.md                   la página de error
  buscar.md                la página del buscador
  buscar-indice.twig       el índice que lee el buscador (se escribe como buscar.json)
  empezar/, guias/, referencia/
                           las secciones; cada una con su _datos.yml
datos/                     los datos que leen las plantillas
  secciones.yml            las secciones del menú, en orden
  cliente.yml              el nombre, el lema y el repositorio
  buscar.yml               los mensajes y las direcciones del buscador
plantillas/                el HTML de cada tipo de página, con Twig
parciales/                 trozos de HTML que reutilizan las plantillas
publico/                   el CSS, el JavaScript, las imágenes y el icono: se copia tal cual a la raíz
```

`salida/` (el sitio compilado) y `.ehundu/` (lo que recuerda el motor) los crea Ehundu y no se versionan.

## Lo que vas a tocar

Casi siempre, `contenido/` y `datos/secciones.yml`. Una vez, `sitio.yml`, `datos/cliente.yml` y el CSS, para ponerlo a tu gusto.

## Las plantillas

Solo hay cuatro, y se leen en un rato:

- **`inicio.twig`** pinta la portada: el título, el texto de `index.md` y una tarjeta por página, agrupadas por sección.
- **`documentacion.twig`** pinta cada página de la documentación: el menú, el texto, el índice, el «anterior» y «siguiente» y el enlace para editar.
- **`buscar.twig`** pinta la página del buscador: el formulario y el sitio donde salen los resultados.
- **`pagina.twig`** pinta lo que no es ninguna de las anteriores, como la página 404.

El menú y el índice están en `parciales/menu.twig` y `parciales/indice.twig`, que usa `documentacion.twig` dos veces: una para pantallas anchas y otra para el desplegable de las estrechas. La cabecera, con el campo del buscador, está en `parciales/cabecera.twig`, y el índice de la búsqueda lo construye `parciales/busqueda-indice.twig`.
