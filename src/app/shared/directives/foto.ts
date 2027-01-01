import { Directive, computed, input } from '@angular/core';
import { ANCHOS } from '../../core/fotos';
import { tamanosFoto, versionesFoto } from '../../core/versiones';

/** Deja que el celular baje una versión chica de la foto. Las versiones las crea scripts/fotos.mjs. */
@Directive({
  selector: 'img[appFoto]',
  host: { '[attr.sizes]': 'tamanos()', '[attr.srcset]': 'versiones()', '[attr.src]': 'appFoto()' },
})
export class Foto {
  readonly appFoto = input.required<string>();
  /** Ancho que ocupa en el celular. Si la foto se recorta a lo alto, el ancho que tendría entera. */
  readonly enCelular = input('100vw');

  readonly tamanos = computed(() => tamanosFoto(this.enCelular()));
  readonly versiones = computed(() => versionesFoto(this.appFoto(), ANCHOS[this.appFoto()]));
}
