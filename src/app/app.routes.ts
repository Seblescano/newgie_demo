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

  {
    path: 'propuesta',
    title: 'Propuesta | NewGie',
    loadComponent: () => import('./pages/propuesta/propuesta').then((m) => m.Propuesta),
  },

  // Redirecciones desde las URLs anteriores
  { path: 'about', redirectTo: 'nosotros', pathMatch: 'full' },
  { path: 'projects', redirectTo: 'proyectos', pathMatch: 'full' },
  { path: 'projects/p1', redirectTo: 'proyectos/habitacion-doble-hotel', pathMatch: 'full' },
  { path: 'projects/p2', redirectTo: 'proyectos/habitacion-singular-hotel', pathMatch: 'full' },
  { path: 'projects/p3', redirectTo: 'proyectos/torre-gran-atlantida', pathMatch: 'full' },
  { path: 'projects/p4', redirectTo: 'proyectos/caneria-iluminacion-daisa', pathMatch: 'full' },
  { path: 'projects/p5', redirectTo: 'proyectos/instalacion-luces-colgantes', pathMatch: 'full' },
  { path: 'projects/p6', redirectTo: 'proyectos/luminarias-led-temporizadores', pathMatch: 'full' },
  { path: 'projects/p7', redirectTo: 'proyectos/sensores-movimiento', pathMatch: 'full' },
  { path: 'projects/p8', redirectTo: 'proyectos/remodelacion-bano', pathMatch: 'full' },
  { path: 'projects/p9', redirectTo: 'proyectos/senalizacion-emergencia', pathMatch: 'full' },
  { path: 'projects/p10', redirectTo: 'proyectos/equipamiento-cocina', pathMatch: 'full' },
  { path: 'projects/p11', redirectTo: 'proyectos/interiorismo-departamento-gran-atlantida', pathMatch: 'full' },
  { path: 'contact', redirectTo: 'contacto', pathMatch: 'full' },
  { path: 'privacy-policy', redirectTo: 'politica-de-privacidad', pathMatch: 'full' },
  { path: 'terms', redirectTo: 'terminos', pathMatch: 'full' },

  { path: '**', redirectTo: '' },
];