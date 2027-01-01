/** Lista de versiones de una foto para el navegador. También la usa scripts/paginas.mjs para adelantar la portada. */
export function versionesFoto(foto: string, anchos: number[] = []): string | null {
  const [original, ...versiones] = anchos;
  if (!versiones.length) return null;
  const base = foto.replace('/images/', '/images/chicas/').replace(/\.\w+$/, '');
  const lista = versiones.map((a) => `${base}-${a}.webp ${a}w`);
  if (!versiones.includes(original)) lista.push(`${foto} ${original}w`);
  return lista.join(', ');
}

export const EN_CELULAR = '90vw';
/** Portadas de las páginas internas: media pantalla de ancho, pero recortadas a lo alto. */
export const PORTADA = { celular: '200vw', escritorio: 'max(60vw, 135vh)' };
export const PORTADA_INICIO = { celular: EN_CELULAR, escritorio: 'max(100vw, 170vh)' };

export const tamanosFoto = (celular: string, escritorio: string): string => `(max-width: 800px) ${celular}, ${escritorio}`;
