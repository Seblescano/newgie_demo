import { Directive, computed, input } from '@angular/core';
import { ANCHOS } from '../../core/fotos';

/** Deja que el celular baje una versión chica de la foto. Las versiones las crea scripts/fotos.mjs. */
@Directive({
  selector: 'img[appFoto]',
  host: { '[attr.sizes]': 'tamanos()', '[attr.srcset]': 'versiones()', '[attr.src]': 'appFoto()' },
})
export class Foto {
  readonly appFoto = input.required<string>();
  /** Ancho que ocupa en el celular. Si la foto se recorta a lo alto, el ancho que tendría entera. */
  readonly enCelular = input('100vw');

  readonly tamanos = computed(() => `(max-width: 800px) ${this.enCelular()}, 100vw`);
  readonly versiones = computed(() => {
    const foto = this.appFoto();
    const [original, ...chicas] = ANCHOS[foto] ?? [];
    if (!chicas.length) return null;
    const base = foto.replace('/images/', '/images/chicas/').replace(/\.\w+$/, '');
    return [...chicas.map((a) => `${base}-${a}.webp ${a}w`), `${foto} ${original}w`].join(', ');
  });
}
