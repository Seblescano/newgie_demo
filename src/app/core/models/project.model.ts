export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: 'hoteleria' | 'iluminacion' | 'cocinas' | 'residencial' | 'industrial';
  tags: string[];
  location: string;
  status: 'completado' | 'en_marcha';
  year: number;
  scope?: string;
  coverImage: string;
  gallery: string[];
  featured: boolean;
}