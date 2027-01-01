import { Component, Injector, afterNextRender, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, pairwise } from 'rxjs';
import { Whatsapp } from './shared/whatsapp/whatsapp';

const sinAncla = (url: string): string => url.split('#')[0];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Whatsapp],
  template: `
    <a class="saltar" href="#contenido" (click)="saltar($event)">Saltar al contenido</a>
    <router-outlet />
    <aside aria-label="Contacto rápido"><app-whatsapp /></aside>
  `,
  styles: `
    .saltar {
      position: fixed;
      top: 8px;
      left: 8px;
      z-index: 30;
      padding: 14px 22px;
      background: #fff;
      color: #161616;
      font-weight: 500;
    }
    .saltar:not(:focus) { transform: translateY(-200%); }
  `,
})
export class App {
  constructor() {
    const injector = inject(Injector);
    // Al cambiar de página, el teclado y el lector de pantalla siguen desde el contenido nuevo.
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        map((e) => e.urlAfterRedirects),
        pairwise(),
        filter(([antes, ahora]) => sinAncla(antes) !== sinAncla(ahora)),
        takeUntilDestroyed()
      )
      .subscribe(() => afterNextRender(() => this.enfocar(), { injector }));
  }

  saltar(evento: Event): void {
    evento.preventDefault();
    this.enfocar();
  }

  private enfocar(): void {
    const contenido = document.getElementById('contenido');
    if (!contenido) return;
    contenido.tabIndex = -1;
    contenido.focus({ preventScroll: true });
  }
}
