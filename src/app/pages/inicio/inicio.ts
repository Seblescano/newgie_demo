import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../shared/directives/reveal';
import { Abanico } from '../../shared/abanico/abanico';
import { Cotizar } from '../../shared/cotizar/cotizacion';
import { Ficha } from '../../shared/ficha/ficha';
import { Pie } from '../../shared/pie/pie';
import { Resenas } from '../../shared/resenas/resenas';
import { PORTADA_INICIO } from '../../core/versiones';
import { Foto } from '../../shared/directives/foto';
import { Barra } from '../../shared/barra/barra';
import { Preguntas } from '../../shared/preguntas/preguntas';
import { Despejar } from '../../shared/whatsapp/despejar';

@Component({
  selector: 'app-inicio',
  imports: [Barra, Foto, Abanico, Cotizar, Ficha, Pie, Preguntas, Resenas, Reveal, RouterLink, Despejar],
  templateUrl: './inicio.html',
  styleUrls: ['../../shared/base.css', './inicio.css'],
})
export class Inicio {
  readonly medida = PORTADA_INICIO;
  readonly caminos = [
    {
      id: 'hogar',
      etiqueta: 'Para tu casa',
      titulo: 'Mejoras para el día a día',
      items: ['Luces, apliques y sensores', 'Tableros y térmicas', 'Baños y cocinas'],
      boton: 'Consultar por mi casa',
      lugar: 'Casa o departamento',
    },
    {
      id: 'empresas',
      etiqueta: 'Para tu empresa',
      titulo: 'Construcción e instalaciones',
      items: ['Obra nueva y remodelaciones', 'Locales, oficinas y consorcios', 'Cuadrillas y mantenimiento'],
      boton: 'Pedir una reunión',
      lugar: '',
    },
  ];

  readonly pasos = [
    { titulo: 'Visita', texto: 'Vamos, miramos y escuchamos qué necesitás.' },
    { titulo: 'Presupuesto', texto: 'Trabajo, materiales y plazos, punto por punto.' },
    { titulo: 'Obra', texto: 'Trabajamos con orden y te contamos cómo avanza.' },
    { titulo: 'Entrega', texto: 'La recorremos con vos antes de darla por terminada.' },
  ];

  ir(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
