import { Component, computed, inject, signal } from '@angular/core';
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
  readonly total = computed(() => this.data.projects().length);

  /** Primero las destacadas y después el resto, en el orden en que están cargadas. */
  readonly laminas = computed(() =>
    this.data
      .projects()
      .filter((o) => o.category === this.rubro())
      .sort((a, b) => Number(b.featured) - Number(a.featured))
      .slice(0, MAXIMO)
      .map((o) => ({ slug: o.slug, nombre: nombreObra(o), foto: portadaObra(o), enfoque: enfoqueObra(o), ruta: rutaObra(o.slug) }))
  );
}
