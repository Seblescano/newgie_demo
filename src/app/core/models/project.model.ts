export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  location?: string;
  scope?: string;
  duration?: string;
  type?: string;
  coverImage: string;
  gallery: string[];
  featured: boolean;
}