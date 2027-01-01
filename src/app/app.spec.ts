import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { DataService } from './core/services/data';

@Component({ template: '' })
class PaginaVacia {}

/** Las rutas reales, sin cargar las páginas. */
const rutas = routes.map((r) => (r.loadComponent ? { ...r, loadComponent: undefined, component: PaginaVacia } : r));

describe('Rutas', () => {
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(rutas)] });
    TestBed.createComponent(App);
    router = TestBed.inject(Router);
  });

  const llegaA = async (desde: string): Promise<string> => {
    await router.navigateByUrl(desde);
    return router.url;
  };

  it('lleva cada dirección del sitio anterior a una obra que existe', async () => {
    const data = TestBed.inject(DataService);
    for (const obra of data.projects()) {
      expect(await llegaA(`/projects/${obra.id}`)).toBe(`/obras/${obra.slug}`);
    }
  });

  it.each([
    ['/about', '/nosotros'],
    ['/projects', '/obras'],
    ['/projects/p99', '/obras'],
    ['/proyectos/remodelacion-bano', '/obras/remodelacion-bano'],
    ['/privacy-policy', '/politica-de-privacidad'],
    ['/terms', '/terminos'],
    ['/contact', '/contacto'],
    ['/propuesta', '/'],
    ['/propuesta/gran-atlantida', '/obras/torre-gran-atlantida'],
    ['/propuesta/obras/remodelacion-bano', '/obras/remodelacion-bano'],
    ['/no-existe', '/'],
  ])('redirige %s a %s', async (desde, hasta) => {
    expect(await llegaA(desde)).toBe(hasta);
  });
});
