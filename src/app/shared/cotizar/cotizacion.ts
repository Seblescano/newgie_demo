import { Directive, Injectable, inject, input, signal } from '@angular/core';

export interface Pedido {
  /** Opción de "¿Qué necesitás?" ya elegida. */
  trabajo?: string;
  /** Opción de "¿Para dónde es?" ya elegida. */
  lugar?: string;
  /** Obra desde la que se abrió la ventana. */
  obra?: string;
}

/** Abre la ventana de cotización desde cualquier botón del sitio. */
@Injectable({ providedIn: 'root' })
export class Cotizacion {
  readonly pedido = signal<Pedido | null>(null);
}

/** Uso: <button type="button" appCotizar>, con datos opcionales: [appCotizar]="{ lugar: '...' }". */
@Directive({ selector: 'button[appCotizar]', host: { 'aria-haspopup': 'dialog', '(click)': 'abrir()' } })
export class Cotizar {
  private readonly cotizacion = inject(Cotizacion);
  readonly appCotizar = input<Pedido | ''>('');

  abrir(): void {
    this.cotizacion.pedido.set({ ...(this.appCotizar() || {}) });
  }
}
