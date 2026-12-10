/* El buscador de la documentación. Descarga el índice (parciales/busqueda-indice.twig) y lo consulta en el navegador, a
   medida que se escribe; no envía nada a ningún sitio. Una entrada es una página (u, t, d, x) o una sección de una
   página (u, t, p, x); x es el texto. Salen las entradas que contienen todas las palabras escritas, como principio de
   palabra y sin tildes ni mayúsculas, con el título por encima del texto, y cada una enseña un fragmento de donde
   aparecen. Los mensajes llegan del formulario (datos/buscar.yml) y no hay que tocarlos aquí. */
(() => {
  const formulario = document.querySelector('.buscar__formulario');
  if (!formulario) return;

  const campo = formulario.elements.q;
  const estado = document.querySelector('.buscar__estado');
  const lista = document.querySelector('.buscar__resultados');
  const mensajes = formulario.dataset;
  const MAXIMO = 40;
  const LARGO = 180;
  // Palabras que están en todas partes y no distinguen nada: «selector de idioma» busca «selector» e «idioma».
  // Añade las de tu idioma si no es el castellano ni el inglés.
  const VACIAS = new Set('de del la las el lo los un una en y o a al con por para que se su es son no como the of an and or to in for on with is are it as at be by from this that how what'.split(' '));
  let indice = null;

  const normalizar = (texto) => texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const separar = (normal) => [...new Set(normal.split(/[^a-z0-9]+/).filter(Boolean))];
  // «imágenes» y «imagen», «recortes» y «recorte»: el plural no impide encontrarlo
  const raiz = (palabra) => (palabra.length > 5 && palabra.endsWith('es') ? palabra.slice(0, -2) : palabra.length > 3 && palabra.endsWith('s') ? palabra.slice(0, -1) : palabra);
  const poner = (plantilla, valores) => plantilla.replace(/\{(\w+)\}/g, (_, clave) => valores[clave]);

  const puntos = (palabras, buscada, exacta, parcial) => {
    let mejor = 0;
    for (const palabra of palabras) {
      if (palabra === buscada) return exacta;
      if (palabra.startsWith(buscada)) mejor = parcial;
    }
    return mejor;
  };

  // Los puntos de cada palabra: la del título vale más que la de la página a la que pertenece, y esta, más que una en el
  // texto, que vale más cuantas más veces sale (hasta cinco). Con varias palabras, suma que estén juntas o formen la frase
  const buscar = (buscadas, frase) => {
    const patrones = buscadas.map((buscada) => new RegExp(`(^|[^a-z0-9])${buscada}`, 'g'));
    const encontradas = [];

    for (const entrada of indice) {
      let total = normalizar(entrada.t).includes(frase) ? 8 : 0;
      let propio = false;
      let enElTitulo = false;
      for (const [i, buscada] of buscadas.entries()) {
        const delTitulo = puntos(entrada.palabrasT, buscada, 10, 6);
        const veces = (entrada.normal.match(patrones[i]) || []).length;
        const delTexto = veces ? 2 + Math.min(veces - 1, 4) * 0.5 : 0;
        const sumado = Math.max(delTitulo, delTexto, puntos(entrada.palabrasP, buscada, 3, 3));
        if (!sumado) { total = 0; break; }
        propio ||= delTitulo > 0 || delTexto > 0;
        enElTitulo ||= delTitulo > 0;
        total += sumado;
      }
      // Una sección no sale solo porque lo diga su página: alguna de las palabras tiene que estar en ella
      if (!total || (entrada.p && !propio)) continue;

      if (buscadas.length > 1) {
        const sitios = patrones.map((patron) => entrada.normal.search(patron)).filter((sitio) => sitio >= 0);
        if (entrada.normal.includes(frase)) total += 4;
        else if (sitios.length === buscadas.length && Math.max(...sitios) - Math.min(...sitios) < 200) total += 3;
      }
      // Con el mismo título, salen antes las páginas que sus secciones
      encontradas.push({ entrada, total: total + (enElTitulo ? (entrada.p ? 0.1 : 0.2) : 0) });
    }
    // Y con los mismos puntos, antes lo más corto, que es lo más concreto
    return encontradas.sort((a, b) => b.total - a.total || a.entrada.texto.length - b.entrada.texto.length);
  };

  // El fragmento de la entrada donde aparece lo buscado, con las palabras que lo contienen para marcarlas
  const fragmento = ({ texto, normal, d }, buscadas) => {
    const patron = new RegExp(`(^|[^a-z0-9])(?:${buscadas.join('|')})[a-z0-9]*`, 'g');
    // Si quitar las tildes cambiara el largo del texto, las posiciones no valdrían para marcar
    const marcas = normal.length === texto.length ? [...normal.matchAll(patron)].map((m) => [m.index + m[1].length, m.index + m[0].length]) : [];
    const primera = marcas.length ? marcas[0][0] : 0;

    let inicio = Math.max(0, primera - 50);
    if (inicio > 0) { const espacio = texto.indexOf(' ', inicio); if (espacio !== -1 && espacio < primera) inicio = espacio + 1; }
    let fin = Math.min(texto.length, inicio + LARGO);
    if (fin < texto.length) { const espacio = texto.lastIndexOf(' ', fin); if (espacio > primera) fin = espacio; }

    // Sin nada que enseñar en el texto (lo buscado estaba en el título), la descripción de una página o el principio
    if (!marcas.length && d) return [d];
    const partes = [inicio > 0 ? '…' : ''];
    let desde = inicio;
    for (const [a, b] of marcas.filter(([a, b]) => a >= inicio && b <= fin)) {
      const marca = document.createElement('mark');
      marca.textContent = texto.slice(a, b);
      partes.push(texto.slice(desde, a), marca);
      desde = b;
    }
    partes.push(texto.slice(desde, fin), fin < texto.length ? '…' : '');
    return partes;
  };

  const dibujar = (encontradas, buscadas) => {
    lista.replaceChildren(...encontradas.slice(0, MAXIMO).map(({ entrada }) => {
      const elemento = document.createElement('li');
      const enlace = document.createElement('a');
      const titulo = document.createElement('strong');
      titulo.textContent = entrada.t;
      enlace.href = entrada.u;
      enlace.append(titulo);
      if (entrada.p) {
        const donde = document.createElement('span');
        donde.className = 'buscar__donde';
        donde.textContent = entrada.p;
        enlace.append(donde);
      }
      if (entrada.texto) {
        const resumen = document.createElement('span');
        resumen.className = 'buscar__texto';
        resumen.append(...fragmento(entrada, buscadas));
        enlace.append(resumen);
      }
      elemento.append(enlace);
      return elemento;
    }));
  };

  const consultar = () => {
    const consulta = campo.value.trim();
    history.replaceState(null, '', consulta ? `?q=${encodeURIComponent(consulta)}` : location.pathname);
    const escritas = separar(normalizar(consulta));
    const utiles = escritas.filter((palabra) => !VACIAS.has(palabra));
    const buscadas = (utiles.length ? utiles : escritas).map(raiz);
    if (!buscadas.length) { lista.replaceChildren(); estado.textContent = mensajes.vacio; return; }
    if (!indice) { estado.textContent = mensajes.cargando; return; }

    const encontradas = buscar(buscadas, normalizar(consulta).trim());
    dibujar(encontradas, buscadas);
    const valores = { q: consulta, n: encontradas.length, m: MAXIMO };
    estado.textContent = !encontradas.length ? poner(mensajes.ninguno, valores)
      : encontradas.length === 1 ? poner(mensajes.uno, valores)
      : poner(encontradas.length > MAXIMO ? mensajes.limite : mensajes.varios, valores);
  };

  campo.addEventListener('input', consultar);
  formulario.addEventListener('submit', (suceso) => { suceso.preventDefault(); consultar(); });

  campo.value = new URLSearchParams(location.search).get('q') || '';
  if (campo.value) estado.textContent = mensajes.cargando;

  fetch(mensajes.indice)
    .then((respuesta) => (respuesta.ok ? respuesta.json() : Promise.reject(new Error(respuesta.status))))
    .then((entradas) => {
      indice = entradas.map((entrada) => {
        const texto = `${entrada.d || ''} ${entrada.x || ''}`.replace(/\s+/g, ' ').trim();
        const normal = normalizar(texto);
        return { ...entrada, texto, normal, palabrasT: separar(normalizar(entrada.t)), palabrasP: separar(normalizar(entrada.p || '')) };
      });
      consultar();
    })
    .catch(() => { estado.textContent = mensajes.error; });
})();
