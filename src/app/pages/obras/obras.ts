import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectCategory } from '../../core/models/project.model';
import { DataService } from '../../core/services/data';
import { Cotizar } from '../../shared/cotizar/cotizacion';
import { RUBROS, nombreObra, portadaObra, rutaObra } from '../../core/obras';
import { Pie } from '../../shared/pie/pie';
import { Foto } from '../../shared/directives/foto';
import { Barra } from '../../shared/barra/barra';

const TANDA = 12;

/** Todas las obras, con filtro por rubro y de a tandas para que la página no se haga eterna. */
@Component({
  selector: 'app-obras',
  imports: [Barra, Foto, Cotizar, Pie, RouterLink],
  templateUrl: './obras.html',
  styleUrls: ['../../shared/base.css', './obras.css'],
})
export class Obras {
  private readonly data = inject(DataService);

  readonly rubro = signal<ProjectCategory | null>(null);
  readonly limite = signal(TANDA);

  readonly filtros = computed(() => {
    const obras = this.data.projects();
    return [
      { id: null, nombre: 'Todas', cantidad: obras.length },
      ...RUBROS.map((r) => ({ ...r, cantidad: obras.filter((o) => o.category === r.id).length })),
    ];
  });

  private readonly filtradas = computed(() =>
    this.data.projects().filter((o) => !this.rubro() || o.category === this.rubro())
  );
  readonly restantes = computed(() => Math.max(0, this.filtradas().length - this.limite()));
  readonly obras = computed(() =>
    this.filtradas()
      .slice(0, this.limite())
      .map((o) => ({ slug: o.slug, nombre: nombreObra(o), foto: portadaObra(o), ruta: rutaObra(o.slug) }))
  );

  filtrar(rubro: ProjectCategory | null): void {
    this.rubro.set(rubro);
    this.limite.set(TANDA);
  }

  verMas(): void {
    this.limite.update((n) => n + TANDA);
  }
}
