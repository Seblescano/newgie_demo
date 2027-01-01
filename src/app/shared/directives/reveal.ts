import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** Acomoda el elemento con un movimiento corto cuando entra en pantalla. Nunca lo oculta. */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      let afuera = false;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) {
          afuera = true;
          return;
        }
        observer.disconnect();
        if (afuera) element.animate({ translate: ['0 20px', '0 0'] }, { duration: 350, easing: 'ease-out' });
      });

      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
