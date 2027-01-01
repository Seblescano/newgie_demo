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
  withInMemoryScrolling,
  withRouterConfig,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';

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
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      // Permite volver a tocar "Servicios" después de haber bajado por la página.
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
      withViewTransitions({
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