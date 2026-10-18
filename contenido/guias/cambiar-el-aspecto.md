---
titulo: Cambiar el aspecto
descripcion: Los colores, la anchura y el icono del sitio, y dónde está cada cosa.
orden: 30
---
Todo el CSS está en un solo fichero, `publico/css/estilos.css`, y no hay nada que compilar: lo que escribes es lo que se sirve.

## Los colores y las medidas

Están al principio del fichero, como variables. Cambiando esas líneas cambia el aspecto de todo el sitio:

```css
:root {
  --fondo: #fbfaf7;
  --tinta: #1f2328;
  --acento: #a63d2f;
  --ancho: 76rem;
}
```

`--acento` es el color de los enlaces, del foco del teclado y de la página actual en el menú. `--ancho` es lo máximo que ocupa el conjunto del menú, el texto y el índice.

## El modo oscuro

Justo debajo hay otro bloque con los mismos nombres, que solo vale cuando el sistema del lector está en modo oscuro. Si cambias un color, cambia también su pareja de ahí.

## Las tipografías

El andamio usa las del sistema, que cargan al instante y no piden nada a ningún servidor. Para usar otra, pon los ficheros `.woff2` en `publico/fuentes/`, declara su `@font-face` en el CSS y cambia `--tipo`.

## El nombre y el icono

El nombre que sale en la cabecera es `nombre` de `datos/cliente.yml`; el del título de cada pestaña, `nombre` de `sitio.yml`. El icono es `publico/favicon.svg`: cámbialo por el tuyo, con el mismo nombre.
