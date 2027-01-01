// Después de compilar: un HTML por página con su título, descripción y foto, y el mapa del sitio.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { PAGINAS } from '../src/app/core/paginas.ts';
import { PROYECTOS } from '../src/app/core/proyectos.ts';

const SALIDA = process.argv[2] ?? 'dist/newgie-demo/browser';
// Vercel informa el dominio principal: hoy el de prueba, newgie.com.ar cuando esté conectado.
const SITIO = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'newgie.com.ar'}`;

const paginas = [
  ...Object.entries(PAGINAS).map(([ruta, p]) => ({ ruta, ...p, foto: 'newgie' })),
  ...PROYECTOS.map((o) => ({
    ruta: `obras/${o.slug}`,
    titulo: `${o.title} | NewGie`,
    descripcion: o.description,
    foto: o.slug,
  })),
];

const escapar = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const base = readFileSync(`${SALIDA}/index.html`, 'utf8').replaceAll('https://newgie.com.ar/', `${SITIO}/`);

function cambiar(html, patron, nuevo) {
  if (!patron.test(html)) throw new Error(`No se encontró ${patron} en index.html`);
  return html.replace(patron, () => nuevo);
}

for (const { ruta, titulo, descripcion, foto } of paginas) {
  const url = `${SITIO}/${ruta}`;
  const meta = (nombre, valor) => `<meta property="og:${nombre}" content="${escapar(valor)}">`;
  let html = cambiar(base, /<title>[^<]*<\/title>/, `<title>${escapar(titulo)}</title>`);
  html = cambiar(html, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${escapar(descripcion)}">`);
  html = cambiar(html, /<meta property="og:url"[^>]*>/, `${meta('url', url)}<link rel="canonical" href="${url}">`);
  html = cambiar(html, /<meta property="og:title"[^>]*>/, meta('title', titulo));
  html = cambiar(html, /<meta property="og:description"[^>]*>/, meta('description', descripcion));
  html = cambiar(html, /<meta property="og:image"[^>]*>/, meta('image', `${SITIO}/images/compartir/${foto}.jpg`));
  mkdirSync(`${SALIDA}/${ruta}`, { recursive: true });
  writeFileSync(`${SALIDA}/${ruta}/index.html`, html);
}

writeFileSync(
  `${SALIDA}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paginas
    .map((p) => `  <url><loc>${SITIO}/${p.ruta}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
writeFileSync(`${SALIDA}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITIO}/sitemap.xml\n`);
