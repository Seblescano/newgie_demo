import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';
import { WhatsappFloat } from './shared/components/whatsapp-float/whatsapp-float';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, WhatsappFloat],
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);

  /** La propuesta nueva tiene su propio encabezado y pie. */
  readonly esPropuesta = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects.startsWith('/propuesta'))
    ),
    { initialValue: location.pathname.startsWith('/propuesta') }
  );
}