import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { paginas } from './paginas';
import { DataService } from './services/data';

/** En cada cambio de página actualiza título, descripción, datos para compartir y dirección oficial. */
@Injectable({ providedIn: 'root' })
export class Metadatos extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly data = inject(DataService);
  /** El dominio lo define la compilación; acá solo se reutiliza. */
  private readonly sitio = new URL(
    this.meta.getTag('property="og:url"')?.content || this.document.location.origin
  ).origin;

  override updateTitle({ url }: RouterStateSnapshot): void {
    const ruta = url.split(/[?#]/)[0].replace(/^\//, '');
    const pagina = paginas(this.data.projects()).find((p) => p.ruta === ruta);
    if (!pagina) {
      this.title.setTitle('Página no encontrada | NewGie');
      return;
    }

    const direccion = `${this.sitio}/${ruta}`;
    this.title.setTitle(pagina.titulo);
    this.meta.updateTag({ name: 'description', content: pagina.descripcion });
    this.meta.updateTag({ property: 'og:title', content: pagina.titulo });
    this.meta.updateTag({ property: 'og:description', content: pagina.descripcion });
    this.meta.updateTag({ property: 'og:url', content: direccion });
    this.meta.updateTag({ property: 'og:image', content: `${this.sitio}/images/compartir/${pagina.foto}.jpg` });
    this.document.querySelector('link[rel="canonical"]')?.setAttribute('href', direccion);
  }
}
