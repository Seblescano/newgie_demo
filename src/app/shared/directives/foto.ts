import { Directive, computed, input } from '@angular/core';
import { ANCHOS } from '../../core/fotos';
import { EN_CELULAR, tamanosFoto, versionesFoto } from '../../core/versiones';

/** Deja que cada pantalla baje la versión de la foto que necesita. Las versiones las crea scripts/fotos.mjs. */
@Directive({
  selector: 'img[appFoto]',
  host: { '[attr.sizes]': 'tamanos()', '[attr.srcset]': 'versiones()', '[attr.src]': 'appFoto()' },
})
export class Foto {
  readonly appFoto = input.required<string>();
  /** Ancho que ocupa en el celular. Si la foto se recorta a lo alto, el ancho que tendría entera. */
  readonly enCelular = input(EN_CELULAR);
  /** Lo mismo, en pantallas de más de 800 px. */
  readonly enEscritorio = input('100vw');

  readonly tamanos = computed(() => tamanosFoto(this.enCelular(), this.enEscritorio()));
  readonly versiones = computed(() => versionesFoto(this.appFoto(), ANCHOS[this.appFoto()]));
}
