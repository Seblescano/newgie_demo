import { Component, ElementRef, computed, input, signal, viewChild } from '@angular/core';
import { Foto } from '../directives/foto';

/** Alto del bloque por cada unidad de ancho, cuando todas las filas miden lo mismo de ancho. */
function altoRelativo(filas: { suma: number }[]): number {
  return filas.reduce((total, f) => total + 1 / f.suma, 0);
}

/** Muestra todas las fotos juntas, sin recortarlas, en una sola pantalla. Al tocar una se amplía. */
@Component({
  selector: 'app-galeria',
  imports: [Foto],
  templateUrl: './galeria.html',
  styleUrl: './galeria.css',
  host: { '(window:resize)': 'medir()' },
})
export class Galeria {
  readonly fotos = input.required<string[]>();
  readonly titulo = input.required<string>();
  readonly actual = signal(0);
  /** La foto ampliada se baja recién al abrirla. */
  readonly abierto = signal(false);

  private readonly visor = viewChild.required<ElementRef<HTMLDialogElement>>('visor');
  private readonly ventana = signal({ ancho: innerWidth, alto: innerHeight });
  /** Ancho dividido alto de cada foto. Hasta que carga se supone vertical. */
  private readonly proporciones = signal<Record<string, number>>({});

  /** Prueba cada cantidad de filas y se queda con la que muestra las fotos más grandes. Si empatan, prefiere más filas: llenan mejor el alto. */
  readonly filas = computed(() => {
    const fotos = this.fotos().map((src, i) => ({ src, i, prop: this.proporciones()[src] ?? 0.75 }));
    const { ancho, alto } = this.ventana();
    // Mismo alto de barra que --barra en base.css.
    const barra = ancho > 800 ? Math.min(100, Math.max(72, ancho * 0.042)) : 110;
    const total = (ancho - 2 * Math.min(96, Math.max(20, ancho * 0.06))) * (ancho > 800 ? 0.64 : 1);
    let mejor = { area: 0, filas: [] as { suma: number; fotos: typeof fotos }[] };

    for (let cantidad = 1; cantidad <= fotos.length; cantidad++) {
      const porFila = Math.ceil(fotos.length / cantidad);
      const filas = [];
      for (let i = 0; i < fotos.length; i += porFila) {
        const grupo = fotos.slice(i, i + porFila);
        filas.push({ suma: grupo.reduce((total, f) => total + f.prop, 0), fotos: grupo });
      }
      const relacion = altoRelativo(filas);
      const anchoBloque = Math.min(total, (alto - barra - 58) / relacion);
      const area = anchoBloque ** 2 * relacion;
      if (area > mejor.area * 0.9) mejor = { area, filas };
    }
    return mejor.filas;
  });

  readonly relacion = computed(() => altoRelativo(this.filas()));

  medir(): void {
    this.ventana.set({ ancho: innerWidth, alto: innerHeight });
  }

  cargada(src: string, evento: Event): void {
    const { naturalWidth, naturalHeight } = evento.target as HTMLImageElement;
    this.proporciones.update((p) => ({ ...p, [src]: naturalWidth / naturalHeight }));
  }

  abrir(i: number): void {
    this.actual.set(i);
    this.abierto.set(true);
    this.visor().nativeElement.showModal();
  }

  mover(paso: number): void {
    const total = this.fotos().length;
    this.actual.update((i) => (i + paso + total) % total);
  }

  cerrar(): void {
    this.visor().nativeElement.close();
  }
}
