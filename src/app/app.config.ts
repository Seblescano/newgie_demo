import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  IsActiveMatchOptions,
  provideRouter,
  Router,
  withInMemoryScrolling,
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
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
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