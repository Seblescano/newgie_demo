import { ViewportScroller } from '@angular/common';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  IsActiveMatchOptions,
  provideRouter,
  Router,
  TitleStrategy,
  withInMemoryScrolling,
  withPreloading,
  withRouterConfig,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';
import { Metadatos } from './core/metadatos';
import { Precarga } from './core/precarga';

const sameRouteMatchOptions: IsActiveMatchOptions = {
  paths: 'exact',
  queryParams: 'exact',
  fragment: 'ignored',
  matrixParams: 'ignored',
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Al ir a una sección, su título queda debajo de la barra fija y no tapado por ella.
    provideAppInitializer(() =>
      inject(ViewportScroller).setOffset(() => [0, document.querySelector<HTMLElement>('app-barra header')?.offsetHeight ?? 0])
    ),
    { provide: TitleStrategy, useExisting: Metadatos },
    provideRouter(
      routes,
      withPreloading(Precarga),
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      // Permite volver a tocar "Servicios" después de haber bajado por la página.
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
      withViewTransitions({
        // La primera página se muestra de una; la transición es para pasar de una a otra.
        skipInitialTransition: true,
        onViewTransitionCreated: ({ transition }) => {
          // El navegador aborta la animación si la pestaña queda oculta; no es un fallo
          transition.ready.catch(() => {});

          const router = inject(Router);
          const targetUrl = router.currentNavigation()?.finalUrl;

          // Si el usuario prefiere reducir movimiento o ya está en la misma ruta, saltea la animación
          if (
            matchMedia('(prefers-reduced-motion: reduce)').matches ||
            (targetUrl && router.isActive(targetUrl, sameRouteMatchOptions))
          ) {
            transition.skipTransition();
          }
        },
      })
    ),
  ],
};