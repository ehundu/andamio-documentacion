---
titulo: Publicar la documentación
descripcion: Cómo se sube a un servidor y qué hacer para que se actualice cuando cambias algo.
orden: 40
---
La documentación es un sitio estático: compilas y subes el resultado. No hace falta que el servidor tenga PHP.

## Subirla a mano

Descomenta la sección `despliegue` de `sitio.yml` y rellénala. La contraseña no va ahí, porque `sitio.yml` se comparte: va en un fichero `.secretos.yml`, que no se versiona.

```
composer desplegar -- --simular
composer desplegar
```

El primero dice qué haría sin subir nada, y el segundo lo hace. Ehundu solo sube lo que ha cambiado desde la última vez.

## Que se actualice sola

Como el sitio solo cambia cuando se vuelve a compilar, hay que compilar y desplegar cada vez que alguien edita una página. Para no hacerlo a mano, lo habitual es dejarlo en manos del repositorio: una tarea que se ejecute al subir cambios, que ejecute `composer install` y `composer desplegar`. La contraseña la guardas como un secreto del repositorio y la escribes en `.secretos.yml` durante la tarea.

## Más detalles

La guía [Desplegar el sitio](https://ehundu.com/documentacion/guias/desplegar/) de Ehundu explica los destinos (carpeta, FTP, SFTP y S3), cómo decide qué sube y qué borra, y qué hacer si cambias la dirección del sitio.
