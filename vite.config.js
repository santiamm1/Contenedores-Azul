// La web terminada sale en docs/, la carpeta que GitHub Pages sabe publicar sin compilar nada.
// base './' = rutas relativas: anda igual en usuario.github.io/repo/ y en el dominio propio.

// Direcciones de la web vieja. GitHub Pages no tiene redirecciones: cada una es una página que salta.
const viejas = {
  valores: '#valores',
  nosotros: '#nosotros',
  'importante-2-3': '#importante',
  contacto: '#contacto',
  'contenedores-en-mendoza': '',
  blog: '',
  catalogo: '',
}

export default {
  base: './',
  build: { outDir: 'docs' },
  plugins: [{
    name: 'pagina-lista',
    enforce: 'post',
    generateBundle(_, bundle) {
      // Mete el CSS dentro del HTML: evita que un archivo aparte frene el primer pintado.
      const html = bundle['index.html']
      for (const [nombre, f] of Object.entries(bundle)) {
        if (!nombre.endsWith('.css')) continue
        // El CSS estaba en assets/; al pasar al HTML sus rutas se cuentan desde la raíz.
        const css = f.source.toString().replace(/url\((["']?)\.\.\//g, 'url($1./').replace(/url\((["']?)(?:\.\/)?(?=[\w-]+\.woff2)/g, 'url($1./assets/')
        const antes = html.source
        html.source = antes.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
        if (html.source === antes) this.error('No encontré el <link> del CSS en index.html')
        delete bundle[nombre]
      }
      for (const [ruta, ancla] of Object.entries(viejas)) {
        this.emitFile({ type: 'asset', fileName: `${ruta}.html`, source: `<!doctype html><html lang="es-AR"><meta charset="utf-8"><title>Contenedores Azul</title><link rel="canonical" href="https://azulcontenedores.com/"><meta http-equiv="refresh" content="0;url=./${ancla}"><a href="./${ancla}">Ir a Contenedores Azul</a></html>\n` })
      }
    },
  }],
}
