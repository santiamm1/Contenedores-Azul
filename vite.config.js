// Mete el CSS dentro del HTML al compilar: son 5 KB y evita que un archivo aparte frene el primer pintado.
export default {
  plugins: [{
    name: 'css-en-linea',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = bundle['index.html']
      for (const [nombre, f] of Object.entries(bundle)) {
        if (!nombre.endsWith('.css')) continue
        const antes = html.source
        html.source = antes.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${f.source}</style>`)
        if (html.source === antes) this.error('No encontré el <link> del CSS en index.html')
        delete bundle[nombre]
      }
    },
  }],
}
