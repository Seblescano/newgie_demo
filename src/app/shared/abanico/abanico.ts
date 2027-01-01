import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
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
  /** Hacia dónde se abre el abanico: 1 al avanzar de pestaña, -1 al volver, 0 antes del primer cambio. */
  readonly sentido = signal<-1 | 0 | 1>(0);
  private readonly fila = viewChild.required<ElementRef<HTMLElement>>('fila');
  readonly total = computed(() => this.data.projects().length);

  readonly laminas = computed(() => this.obrasDe(this.rubro()));
  readonly otras = computed(() =>
    this.rubros.filter((r) => r.id !== this.rubro()).flatMap((r) => this.obrasDe(r.id))
  );

  elegir(nuevo: ProjectCategory): void {
    if (nuevo === this.rubro()) return;
    const lugar = (id: ProjectCategory) => this.rubros.findIndex((r) => r.id === id);
    this.sentido.set(lugar(nuevo) > lugar(this.rubro()) ? 1 : -1);
    this.rubro.set(nuevo);
    // En celular la fila se desliza: cada rubro arranca desde su primera obra.
    this.fila().nativeElement.scrollLeft = 0;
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
