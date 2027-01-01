import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectCategory } from '../../core/models/project.model';
import { DataService } from '../../core/services/data';
import { RUBROS, enfoqueObra, nombreObra, portadaObra, rutaObra } from '../../core/obras';
import { Foto } from '../directives/foto';

/** Con más láminas quedan angostas y cuesta elegir. El resto de las obras está en /obras. */
const MAXIMO = 5;

@Component({
  selector: 'app-abanico',
  imports: [Foto, RouterLink],
  templateUrl: './abanico.html',
  styleUrl: './abanico.css',
})
export class Abanico {
  private readonly data = inject(DataService);

  readonly rubros = RUBROS;
  readonly rubro = signal<ProjectCategory>('electricidad');
  private readonly fila = viewChild.required<ElementRef<HTMLElement>>('fila');
  /** Recién al llegar a la sección se bajan las fotos del otro rubro: así no demoran la portada. */
  readonly cerca = signal(false);
  readonly total = computed(() => this.data.projects().length);

  private readonly porRubro = computed(() => this.rubros.map((r) => ({ id: r.id, obras: this.obrasDe(r.id) })));
  readonly laminas = computed(() => {
    const elegido = this.rubro();
    const obras = this.porRubro().find((r) => r.id === elegido)?.obras ?? [];
    return obras.map((obra, i) => ({
      ruta: obra.ruta,
      obras: this.porRubro()
        .filter((r) => r.obras[i])
        .map((r) => ({ ...r.obras[i], visible: r.id === elegido })),
    }));
  });

  constructor() {
    const destruir = inject(DestroyRef);
    afterNextRender(() => {
      const vista = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        this.cerca.set(true);
        vista.disconnect();
      });
      vista.observe(this.fila().nativeElement);
      destruir.onDestroy(() => vista.disconnect());
    });
  }

  elegir(nuevo: ProjectCategory): void {
    if (nuevo === this.rubro()) return;
    this.rubro.set(nuevo);
    // En celular la fila se desliza: cada rubro arranca desde su primera obra.
    this.fila().nativeElement.scrollTo({ left: 0, behavior: 'smooth' });
  }

  /** Primero las destacadas y después el resto, en el orden en que están cargadas. */
  private obrasDe(rubro: ProjectCategory) {
    return this.data
      .projects()
      .filter((o) => o.category === rubro)
      .sort((a, b) => Number(b.featured) - Number(a.featured))
      .slice(0, MAXIMO)
      .map((o) => ({ slug: o.slug, nombre: nombreObra(o), foto: portadaObra(o), enfoque: enfoqueObra(o), ruta: rutaObra(o.slug) }));
  }
}
