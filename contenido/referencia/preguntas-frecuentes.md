---
titulo: Preguntas frecuentes
descripcion: Lo que este andamio no trae y cómo resolverlo.
orden: 30
---
## ¿Tiene buscador?

No. Ehundu todavía no genera un índice de búsqueda. Mientras tanto, la portada lista todas las páginas con su descripción, y el navegador busca dentro de cada una con `Ctrl + F`. Si la documentación crece mucho, un servicio de búsqueda externo se enlaza o se incrusta desde `plantillas/base.twig`.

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
