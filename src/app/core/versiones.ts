/** Lista de versiones de una foto para el navegador. También la usa scripts/paginas.mjs para adelantar la portada. */
export function versionesFoto(foto: string, anchos: number[] = []): string | null {
  const [original, ...chicas] = anchos;
  if (!chicas.length) return null;
  const base = foto.replace('/images/', '/images/chicas/').replace(/\.\w+$/, '');
  return [...chicas.map((a) => `${base}-${a}.webp ${a}w`), `${foto} ${original}w`].join(', ');
}

export const tamanosFoto = (enCelular: string): string => `(max-width: 800px) ${enCelular}, 100vw`;
