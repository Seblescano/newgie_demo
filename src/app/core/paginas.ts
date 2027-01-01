import type { Project } from './models/project.model';

/** Título y descripción de cada página fija: los muestran Google y la vista previa al compartir. */
const FIJAS: Record<string, { titulo: string; descripcion: string }> = {
  '': {
    titulo: 'NewGie | Electricistas matriculados, remodelaciones y construcción',
    descripcion:
      'Electricistas matriculados de San Fernando. Instalaciones eléctricas, remodelaciones y obras nuevas en CABA y GBA. Pedí tu cotización por WhatsApp.',
  },
  nosotros: {
    titulo: 'Nosotros | NewGie',
    descripcion:
      'Una empresa nueva con 30 años de experiencia sumada en el equipo. Conocé cómo trabajamos la electricidad y la construcción.',
  },
  obras: {
    titulo: 'Obras | NewGie',
    descripcion:
      'Fotos y detalles de nuestros trabajos: iluminación, sensores, baños, cocinas, habitaciones de hotel y la torre Gran Atlántida.',
  },
  contacto: {
    titulo: 'Contacto | NewGie',
    descripcion: 'Escribinos por WhatsApp, llamanos o visitanos en 3 de Febrero 14, San Fernando, Buenos Aires.',
  },
  'politica-de-privacidad': {
    titulo: 'Política de privacidad | NewGie',
    descripcion: 'Qué datos usa el sitio de NewGie y para qué.',
  },
  terminos: {
    titulo: 'Términos de servicio | NewGie',
    descripcion: 'Condiciones de uso del sitio de NewGie.',
  },
};

export interface Pagina {
  /** Dirección sin la barra inicial. */
  ruta: string;
  titulo: string;
  descripcion: string;
  /** Nombre del archivo en /images/compartir. */
  foto: string;
}

/** Todas las páginas del sitio. La usan Metadatos, al navegar, y scripts/paginas.mjs, al compilar. */
export const paginas = (obras: Project[]): Pagina[] => [
  ...Object.entries(FIJAS).map(([ruta, p]) => ({ ruta, ...p, foto: 'newgie' })),
  ...obras.map((o) => ({
    ruta: `obras/${o.slug}`,
    titulo: `${o.title} | NewGie`,
    descripcion: o.description,
    foto: o.slug,
  })),
];
