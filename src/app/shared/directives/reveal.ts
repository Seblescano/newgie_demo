import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** Hace aparecer el elemento suavemente cuando entra en pantalla. */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      let hidden = false;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) {
          element.style.opacity = '0';
          hidden = true;
          return;
        }

        observer.disconnect();
        if (hidden) {
          element.style.opacity = '';
          element.animate(
            [
              { opacity: 0, translate: '0 32px' },
              { opacity: 1, translate: '0 0' },
            ],
            { duration: 600, easing: 'ease-out' }
          );
        }
      });

      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
