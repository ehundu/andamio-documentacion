---
titulo: Preguntas frecuentes
descripcion: Lo que este andamio no trae y cómo resolverlo.
orden: 30
---
## ¿Tiene buscador?

Sí. El campo de la cabecera lleva a la página [Buscar](/buscar/), que busca en el texto de todas las páginas y de sus secciones y enseña el trozo donde aparece lo que has escrito.

La búsqueda se hace en el navegador, sin servidor y sin enviar nada a ningún sitio. Al compilar, Ehundu escribe un índice con el texto de la documentación (`buscar.json`) y un poco de JavaScript (`js/buscar.js`) lo consulta mientras se escribe. Salen las páginas y las secciones que contienen todas las palabras, como principio de palabra y sin distinguir mayúsculas ni tildes, con las coincidencias del título por delante.

Se indexan las páginas del menú, es decir, las de la colección «documentacion». El visitante se descarga el índice entero la primera vez que busca: cuanto más texto, más pesa (el de la documentación completa de Ehundu ronda los 110 KB comprimido). Si tu documentación crece hasta que eso sea demasiado, un servicio de búsqueda externo se enlaza o se incrusta desde `plantillas/base.twig`.

Los mensajes del buscador están en `datos/buscar.yml`, por si escribes en otro idioma. Y si no lo quieres, borra `contenido/buscar.md`, `contenido/buscar-indice.twig`, `plantillas/buscar.twig`, `parciales/busqueda-indice.twig`, `publico/js/buscar.js` y `datos/buscar.yml`, y quita el `<form>` de `parciales/cabecera.twig`.

## ¿Puedo tener varias versiones de la documentación?

De serie no. Lo más sencillo es una sección por versión, o un sitio por versión desplegado cada uno en su carpeta del servidor.

## ¿Y en varios idiomas?

Ehundu lo permite, pero este andamio es de un solo idioma. La guía [Varios idiomas](https://ehundu.com/documentacion/guias/varios-idiomas/) explica cómo se organiza: el idioma predeterminado sin prefijo y los demás bajo el suyo, con un fichero por idioma.

## ¿Puede editarla alguien que no sepa Git?

Sí. Con `repositorio` rellenado en `datos/cliente.yml`, cada página lleva un enlace **Editar esta página** que abre su fichero en el editor de GitHub. Quien no tenga permiso propone el cambio con un clic, y tú lo revisas antes de publicarlo.

## ¿Se avisa de los enlaces rotos?

No. Ehundu no comprueba los enlaces entre páginas, así que si renombras un fichero, revisa los que apuntaban a él.

## ¿Cómo cambio el orden de una página?

Con su campo `orden`, y con `datos/secciones.yml` para el de las secciones. Lo cuenta [Organizar las secciones](/guias/organizar-las-secciones/).
