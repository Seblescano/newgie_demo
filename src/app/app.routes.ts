import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'NewGie | Electricistas Matriculados, Remodelaciones y Construcción',
    loadComponent: () =>
      import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'nosotros',
    title: 'Nosotros | NewGie',
    loadComponent: () =>
      import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'proyectos',
    title: 'Proyectos | NewGie',
    loadComponent: () =>
      import('./pages/projects/projects').then((m) => m.Projects),
  },
  {
    path: 'proyectos/:slug',
    title: 'Detalle de Proyecto | NewGie',
    loadComponent: () =>
      import('./pages/project-detail/project-detail').then(
        (m) => m.ProjectDetail
      ),
  },
  {
    path: 'contacto',
    title: 'Cotizar y Contacto | NewGie',
    loadComponent: () =>
      import('./pages/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'politica-de-privacidad',
    title: 'Política de Privacidad | NewGie',
    loadComponent: () =>
      import('./pages/legal/legal').then((m) => m.Legal),
  },
  {
    path: 'terminos',
    title: 'Términos de Servicio | NewGie',
    loadComponent: () =>
      import('./pages/legal/legal').then((m) => m.Legal),
  },

  // Redirecciones desde las URLs anteriores
  { path: 'about', redirectTo: 'nosotros', pathMatch: 'full' },
  { path: 'projects', redirectTo: 'proyectos', pathMatch: 'full' },
  { path: 'contact', redirectTo: 'contacto', pathMatch: 'full' },
  { path: 'privacy-policy', redirectTo: 'politica-de-privacidad', pathMatch: 'full' },
  { path: 'terms', redirectTo: 'terminos', pathMatch: 'full' },

  { path: '**', redirectTo: '' },
];