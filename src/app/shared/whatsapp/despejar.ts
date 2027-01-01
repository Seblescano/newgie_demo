import { DestroyRef, Directive, ElementRef, Injectable, afterNextRender, inject, signal } from '@angular/core';

/** Indica si hay una sección que no debe quedar tapada por los botones fijos. */
@Injectable({ providedIn: 'root' })
export class Despeje {
  /** Arranca escondido solo en el inicio, para que no asomen antes de que cargue la portada. */
  readonly activo = signal(location.pathname === '/');
}

/** En celular, esconde los botones fijos mientras esta sección ocupa la parte de abajo de la pantalla. */
@Directive({ selector: '[appDespejar]' })
export class Despejar {
  constructor() {
    const despeje = inject(Despeje);
    const seccion = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destruir = inject(DestroyRef);
    despeje.activo.set(true);
    destruir.onDestroy(() => despeje.activo.set(false));
    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) return despeje.activo.set(false);
      const observador = new IntersectionObserver((e) => despeje.activo.set(e[e.length - 1].isIntersecting), {
        rootMargin: '-80% 0px 0px',
      });
      observador.observe(seccion);
      destruir.onDestroy(() => observador.disconnect());
    });
  }
}
