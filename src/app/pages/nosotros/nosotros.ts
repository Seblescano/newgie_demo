import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DataService } from '../../core/services/data';
import { rutaObra } from '../../core/obras';
import { Pie } from '../../shared/pie/pie';
import { Resenas } from '../../shared/resenas/resenas';
import { PORTADA } from '../../core/versiones';
import { Foto } from '../../shared/directives/foto';
import { Barra } from '../../shared/barra/barra';

@Component({
  selector: 'app-nosotros',
  imports: [Barra, Foto, Pie, Resenas, RouterLink],
  templateUrl: './nosotros.html',
  styleUrls: ['../../shared/base.css', './nosotros.css'],
})
export class Nosotros {
  readonly medida = PORTADA;
  /** Con ?borrador en la URL se ven las preguntas pendientes para NewGie. */
  readonly borrador = inject(ActivatedRoute).snapshot.queryParamMap.has('borrador');

  readonly compromisos = [
    {
      titulo: 'Sabés qué pagás.',
      texto: 'El precio viene con el detalle: qué se hace, con qué materiales y cuánto es la mano de obra.',
    },
    {
      titulo: 'Lo hace gente matriculada.',
      texto: 'Electricistas habilitados, que siguen la normativa vigente.',
    },
    {
      titulo: 'Nos entendemos con los otros gremios.',
      texto: 'Planificamos las etapas y coordinamos los tiempos con todos.',
    },
    {
      titulo: 'No nos vamos sin probar.',
      texto: 'Revisamos las instalaciones y las terminaciones antes de la entrega.',
    },
  ];

  private readonly data = inject(DataService);
  readonly total = computed(() => this.data.projects().length);
  readonly ruta = rutaObra;
  readonly obras = [
    { slug: 'remodelacion-bano', foto: '/images/obras/hogar.webp', nombre: 'Baño remodelado e iluminado' },
    { slug: 'habitacion-doble-hotel', foto: '/images/projects/habitacion-doble/DOBLE01.webp', nombre: 'Habitación de hotel renovada' },
    { slug: 'torre-gran-atlantida', foto: '/images/obras/vitral-terminado.jpeg', nombre: 'Torre Gran Atlántida' },
  ];
}
