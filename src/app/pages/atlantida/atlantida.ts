import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DataService } from '../../core/services/data';
import { Ficha } from '../../shared/ficha/ficha';
import { Galeria } from '../../shared/galeria/galeria';
import { Pie } from '../../shared/pie/pie';
import { PORTADA } from '../../core/versiones';
import { Foto } from '../../shared/directives/foto';
import { Barra } from '../../shared/barra/barra';

@Component({
  selector: 'app-atlantida',
  imports: [Barra, Foto, Ficha, Galeria, Pie, RouterLink],
  templateUrl: './atlantida.html',
  styleUrls: ['../../shared/base.css', '../obra/obra-comun.css', './atlantida.css'],
})
export class Atlantida {
  readonly medida = PORTADA;
  /** Con ?borrador en la URL se ven las preguntas pendientes para NewGie. */
  readonly borrador = inject(ActivatedRoute).snapshot.queryParamMap.has('borrador');

  private readonly data = inject(DataService);
  readonly obra = computed(() => this.data.projects().find((o) => o.slug === 'torre-gran-atlantida'));

  readonly trabajos = [
    {
      titulo: 'Instalación eléctrica',
      texto: 'La red que le da energía al edificio.',
      pendiente: '¿Cuántos pisos y departamentos?',
    },
    {
      titulo: 'Iluminación',
      texto: 'La luz que guía, acompaña y muestra la arquitectura.',
      pendiente: '¿Cuántas luminarias y en qué sectores?',
    },
    {
      titulo: 'Detección de incendio',
      texto: 'Las cañerías del sistema que avisa a tiempo.',
      pendiente: '¿Qué sectores cubre?',
    },
    {
      titulo: 'Tableros generales',
      texto: 'El control de los servicios compartidos.',
      pendiente: '¿Cuántos tableros y qué alimentan?',
    },
  ];

  readonly departamento = [
    'Electricidad',
    'Luces',
    'Muebles a medida',
    'Empapelado',
    'Mampara',
    'Pintura',
  ];
}
