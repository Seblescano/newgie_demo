import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { DataService } from '../../core/services/data';
import { Ficha } from '../../shared/ficha/ficha';
import { Galeria } from '../../shared/galeria/galeria';
import { Pie } from '../../shared/pie/pie';
import { enfoqueObra, fotosObra, portadaObra, rutaObra } from '../../core/obras';
import { PORTADA } from '../../core/versiones';
import { Foto } from '../../shared/directives/foto';
import { Barra } from '../../shared/barra/barra';

@Component({
  selector: 'app-obra',
  imports: [Barra, Foto, Ficha, Galeria, Pie, RouterLink],
  templateUrl: './obra.html',
  styleUrls: ['../../shared/base.css', './obra-comun.css', './obra.css'],
})
export class Obra {
  readonly medida = PORTADA;
  private readonly data = inject(DataService);
  private readonly route = inject(ActivatedRoute);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')), {
    initialValue: '',
  });

  /** Con ?borrador en la URL se ven las preguntas pendientes para NewGie. */
  readonly borrador = this.route.snapshot.queryParamMap.has('borrador');
  readonly portada = portadaObra;
  readonly enfoque = enfoqueObra;
  readonly ruta = rutaObra;

  /** Lista de cero o un elemento, para volver a crear la página al pasar a otra obra. */
  readonly vista = computed(() => {
    const obras = this.data.projects();
    const i = obras.findIndex((o) => o.slug === this.slug());
    if (i < 0) return [];
    const obra = obras[i];
    return [
      {
        obra,
        fotos: fotosObra(obra),
        siguiente: obras[(i + 1) % obras.length],
      },
    ];
  });
}
