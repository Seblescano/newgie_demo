// Después de compilar: un HTML por página con su título, descripción y foto, y el mapa del sitio.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { ANCHOS } from '../src/app/core/fotos.ts';
import { portadaObra } from '../src/app/core/obras.ts';
import { paginas } from '../src/app/core/paginas.ts';
import { PROYECTOS } from '../src/app/core/proyectos.ts';
import { PORTADA, PORTADA_INICIO, tamanosFoto, versionesFoto } from '../src/app/core/versiones.ts';

const SALIDA = process.argv[2] ?? 'dist/newgie-demo/browser';
// Vercel informa el dominio principal: hoy el de prueba, newgie.com.ar cuando esté conectado.
const SITIO = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'newgie.com.ar'}`;

/** Foto de portada de cada página y su tamaño: igual que en su HTML. */
const PORTADAS = {
  '': ['/images/obras/vitral-encendido.jpeg', PORTADA_INICIO],
  nosotros: ['/images/obras/colgantes.webp', PORTADA],
  ...Object.fromEntries(PROYECTOS.map((o) => [`obras/${o.slug}`, [portadaObra(o), PORTADA]])),
};
const todas = paginas(PROYECTOS);

const escapar = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const base = readFileSync(`${SALIDA}/index.html`, 'utf8').replaceAll('https://newgie.com.ar/', `${SITIO}/`);

function cambiar(html, patron, nuevo) {
  if (!patron.test(html)) throw new Error(`No se encontró ${patron} en index.html`);
  return html.replace(patron, () => nuevo);
}

for (const { ruta, titulo, descripcion, foto } of todas) {
  const url = `${SITIO}/${ruta}`;
  const meta = (nombre, valor) => `<meta property="og:${nombre}" content="${escapar(valor)}">`;
  let html = cambiar(base, /<title>[^<]*<\/title>/, `<title>${escapar(titulo)}</title>`);
  html = cambiar(html, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${escapar(descripcion)}">`);
  html = cambiar(html, /<meta property="og:url"[^>]*>/, `${meta('url', url)}<link rel="canonical" href="${url}">`);
  html = cambiar(html, /<meta property="og:title"[^>]*>/, meta('title', titulo));
  html = cambiar(html, /<meta property="og:description"[^>]*>/, meta('description', descripcion));
  html = cambiar(html, /<meta property="og:image"[^>]*>/, meta('image', `${SITIO}/images/compartir/${foto}.jpg`));
  if (PORTADAS[ruta]) {
    // El navegador pide la portada enseguida, sin esperar a que arranque la aplicación.
    const [src, medida] = PORTADAS[ruta];
    const versiones = versionesFoto(src, ANCHOS[src]) ?? src;
    html = cambiar(
      html,
      /<\/head>/,
      `<link rel="preload" as="image" href="${src}" imagesrcset="${versiones}" imagesizes="${tamanosFoto(medida.celular, medida.escritorio)}" fetchpriority="high"></head>`
    );
  }
  mkdirSync(`${SALIDA}/${ruta}`, { recursive: true });
  writeFileSync(`${SALIDA}/${ruta}/index.html`, html);
}

writeFileSync(
  `${SALIDA}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${todas
    .map((p) => `  <url><loc>${SITIO}/${p.ruta}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
writeFileSync(`${SALIDA}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITIO}/sitemap.xml\n`);

// Para direcciones que no existen: Vercel responde 404 con este archivo y Google no las guarda.
writeFileSync(`${SALIDA}/404.html`, cambiar(base, /<\/head>/, '<meta name="robots" content="noindex"></head>'));
