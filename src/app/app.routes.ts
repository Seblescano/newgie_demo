import { Routes } from '@angular/router';

/** Direcciones del sitio publicado (/projects/p1…) y la obra que les corresponde. */
const OBRAS_ANTERIORES: Record<string, string> = {
  p1: 'habitacion-doble-hotel',
  p2: 'habitacion-singular-hotel',
  p3: 'torre-gran-atlantida',
  p4: 'caneria-iluminacion-daisa',
  p5: 'instalacion-luces-colgantes',
  p6: 'luminarias-led-temporizadores',
  p7: 'sensores-movimiento',
  p8: 'remodelacion-bano',
  p9: 'senalizacion-emergencia',
  p10: 'equipamiento-cocina',
  p11: 'interiorismo-departamento-gran-atlantida',
};

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'nosotros',
    loadComponent: () => import('./pages/nosotros/nosotros').then((m) => m.Nosotros),
  },
  {
    path: 'obras',
    loadComponent: () => import('./pages/obras/obras').then((m) => m.Obras),
  },
  {
    path: 'obras/torre-gran-atlantida',
    loadComponent: () => import('./pages/atlantida/atlantida').then((m) => m.Atlantida),
  },
  {
    path: 'obras/:slug',
    loadComponent: () => import('./pages/obra/obra').then((m) => m.Obra),
  },
  {
    path: 'contacto',
    loadComponent: () => import('./pages/contacto/contacto').then((m) => m.Contacto),
  },
  {
    path: 'politica-de-privacidad',
    loadComponent: () => import('./pages/legal/legal').then((m) => m.Legal),
  },
  {
    path: 'terminos',
    loadComponent: () => import('./pages/legal/legal').then((m) => m.Legal),
  },

  // Redirecciones desde direcciones anteriores
  { path: 'about', redirectTo: '/nosotros' },
  { path: 'projects', pathMatch: 'full', redirectTo: '/obras' },
  {
    path: 'projects/:id',
    redirectTo: ({ params }) => {
      const slug = OBRAS_ANTERIORES[params['id']];
      return slug ? `/obras/${slug}` : '/obras';
    },
  },
  { path: 'proyectos', pathMatch: 'full', redirectTo: '/obras' },
  { path: 'proyectos/:slug', redirectTo: '/obras/:slug' },
  { path: 'contact', redirectTo: '/contacto' },
  { path: 'privacy-policy', redirectTo: '/politica-de-privacidad' },
  { path: 'terms', redirectTo: '/terminos' },
  { path: 'propuesta', pathMatch: 'full', redirectTo: '/' },
  { path: 'propuesta/nosotros', redirectTo: '/nosotros' },
  { path: 'propuesta/gran-atlantida', redirectTo: '/obras/torre-gran-atlantida' },
  { path: 'propuesta/obras', pathMatch: 'full', redirectTo: '/obras' },
  { path: 'propuesta/obras/:slug', redirectTo: '/obras/:slug' },

  { path: '**', redirectTo: '/' },
];
