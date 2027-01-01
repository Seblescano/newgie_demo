export type ProjectCategory = 'electricidad' | 'remodelacion';

export interface Project {
  id: string;
  slug: string;
  title: string;
  /** Nombre breve para tarjetas y láminas. Si falta, se usa el título. */
  shortTitle?: string;
  category: ProjectCategory;
  description: string;
  location?: string;
  scope?: string;
  duration?: string;
  type?: string;
  coverImage: string;
  gallery: string[];
  featured: boolean;
}