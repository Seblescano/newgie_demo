// Crea las versiones chicas de las fotos y las imágenes para compartir. Solo procesa lo nuevo.
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import sharp from 'sharp';
import { enfoqueObra, portadaObra } from '../src/app/core/obras.ts';
import { PROYECTOS } from '../src/app/core/proyectos.ts';

const CHICAS = [480, 960, 1280];
const fecha = (f) => statSync(f, { throwIfNoEntry: false })?.mtimeMs ?? 0;
const falta = (destino, origen) => fecha(destino) < fecha(origen);
const preparar = (f) => mkdirSync(dirname(f), { recursive: true });

const anchos = {};
for (const carpeta of ['obras', 'projects']) {
  const archivos = readdirSync(`public/images/${carpeta}`, { recursive: true }).map((a) => a.replaceAll('\\', '/'));
  for (const archivo of archivos.filter((a) => /\.(webp|jpe?g|png)$/i.test(a)).sort()) {
    const ruta = `/images/${carpeta}/${archivo}`;
    const origen = `public${ruta}`;
    const { autoOrient } = await sharp(origen).metadata();
    anchos[ruta] = [autoOrient.width, ...CHICAS.filter((a) => a < autoOrient.width)];
    // Las JPG también se pasan a WebP en tamaño completo: se ven igual y pesan menos.
    if (!archivo.endsWith('.webp')) anchos[ruta].push(autoOrient.width);
    for (const ancho of anchos[ruta].slice(1)) {
      const destino = `public/images/chicas/${carpeta}/${archivo.replace(/\.\w+$/, '')}-${ancho}.webp`;
      if (!falta(destino, origen)) continue;
      preparar(destino);
      await sharp(origen).autoOrient().resize({ width: ancho }).webp({ quality: 80 }).toFile(destino);
    }
  }
}
writeFileSync(
  'src/app/core/fotos.ts',
  `/** Lo escribe scripts/fotos.mjs: ancho original de cada foto y los de sus versiones chicas. */\nexport const ANCHOS: Record<string, number[]> = ${JSON.stringify(anchos, null, 2)};\n`
);

// JPG de 1200 × 630: el formato que mejor toman WhatsApp, Facebook y LinkedIn.
const compartir = [['newgie', '/images/obras/vitral-terminado.jpeg'], ...PROYECTOS.map((o) => [o.slug, portadaObra(o), enfoqueObra(o)])];
for (const [nombre, foto, enfoque = '50% 50%'] of compartir) {
  const destino = `public/images/compartir/${nombre}.jpg`;
  if (!falta(destino, `public${foto}`)) continue;
  preparar(destino);
  const alto = parseInt(enfoque.split(' ')[1]);
  const position = alto < 34 ? 'top' : alto > 66 ? 'bottom' : 'centre';
  await sharp(`public${foto}`).autoOrient().resize(1200, 630, { fit: 'cover', position }).jpeg({ quality: 80 }).toFile(destino);
}
