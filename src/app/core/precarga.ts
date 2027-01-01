import { Injectable } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, switchMap } from 'rxjs';

/** Espera a que la primera página termine de cargar, con sus fotos, y a que el navegador esté libre. */
const enPausa = new Observable<void>((aviso) => {
  const avisar = () => {
    aviso.next();
    aviso.complete();
  };
  const esperar = () => ('requestIdleCallback' in window ? requestIdleCallback(avisar) : setTimeout(avisar, 500));
  if (document.readyState === 'complete') esperar();
  else addEventListener('load', esperar, { once: true });
});

/** Baja las demás páginas sin demorar la primera: después, al tocar un enlace no hay espera. */
@Injectable({ providedIn: 'root' })
export class Precarga implements PreloadingStrategy {
  preload(_: Route, bajar: () => Observable<unknown>): Observable<unknown> {
    return enPausa.pipe(switchMap(bajar));
  }
}
