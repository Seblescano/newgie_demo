import type { Project, ProjectCategory } from './models/project.model';

/** Fotos retocadas (luz, color y nitidez) que reemplazan a la original. */
const RETOCADAS: Record<string, string> = {
  '/images/projects/ILUMINACION01.jpeg': '/images/obras/daisa.webp',
  '/images/projects/ILUMINACION02.jpeg': '/images/obras/daisa-2.webp',
  '/images/projects/ILUMINACION03.jpeg': '/images/obras/daisa-3.webp',
  '/images/projects/ILUMINACION04.jpeg': '/images/obras/colgantes.webp',
  '/images/projects/ILUMINACION05.jpeg': '/images/obras/colgantes-2.webp',
  '/images/projects/ILUMINACION06.jpeg': '/images/obras/led-pasillo.webp',
  '/images/projects/ILUMINACION07.jpeg': '/images/obras/led-terraza-1.webp',
  '/images/projects/ILUMINACION08.jpeg': '/images/obras/led-terraza-2.webp',
  '/images/projects/ILUMINACION09.jpeg': '/images/obras/led-terraza-3.webp',
  '/images/projects/ILUMINACION10.jpeg': '/images/obras/led-terraza-4.webp',
  '/images/projects/ILUMINACION11.jpeg': '/images/obras/led-interior.webp',
  '/images/projects/ILUMINACION12.jpeg': '/images/obras/hogar.webp',
  '/images/projects/SALIDA-EMERGENCIA.jpeg': '/images/obras/salida-1.webp',
  '/images/projects/SALIDA-EMERGENCIA2.jpeg': '/images/obras/salida-2.webp',
  '/images/projects/COCINA01.jpeg': '/images/obras/cocina.webp',
  '/images/projects/COCINA02.jpeg': '/images/obras/cocina-2.webp',
};

const retocada = (foto: string): string => RETOCADAS[foto] ?? foto;

export const portadaObra = (obra: Project): string => retocada(obra.coverImage);

export const fotosObra = (obra: Project): string[] => [obra.coverImage, ...obra.gallery].map(retocada);

/** Qué parte de la foto se ve cuando la portada la recorta. Sin dato, el centro. */
const ENFOQUES: Record<string, string> = {
  'instalacion-luces-colgantes': '50% 38%',
  'remodelacion-bano': '50% 72%',
};

export const enfoqueObra = (obra: Project): string => ENFOQUES[obra.slug] ?? '50% 50%';

export const RUBROS: { id: ProjectCategory; nombre: string }[] = [
  { id: 'electricidad', nombre: 'Electricidad y luz' },
  { id: 'remodelacion', nombre: 'Remodelaciones' },
];

export const nombreObra = (obra: Project): string => obra.shortTitle ?? obra.title;

export const rutaObra = (slug: string): string => `/obras/${slug}`;

export const GOOGLE_URL =
  'https://www.google.com/maps/place/NewGie/data=!4m2!3m1!1s0x694aaf99148151b7:0xbf17f557fb869f8c';
