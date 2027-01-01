import { Component } from '@angular/core';
import { Cotizar } from '../cotizar/cotizacion';

/** Dudas habituales y una última invitación a cotizar. Las respuestas salen de newgie.com.ar. */
@Component({
  selector: 'app-preguntas',
  imports: [Cotizar],
  templateUrl: './preguntas.html',
  styleUrls: ['../base.css', './preguntas.css'],
})
export class Preguntas {
  readonly preguntas = [
    {
      pregunta: '¿Qué trabajos hacen?',
      respuesta: 'Electricidad, iluminación, agua y cañerías, remodelaciones, obra nueva y mantenimiento. Trabajamos en casas, edificios, hoteles, comercios e industrias.',
    },
    {
      pregunta: '¿Tienen electricistas matriculados?',
      respuesta: 'Sí. Hacen tableros, iluminación LED, sistemas de emergencia y fuerza motriz, con normas de seguridad.',
    },
    {
      pregunta: '¿Dan garantía?',
      respuesta: 'Sí, de cumplimiento y calidad. Antes de la entrega final hacemos un control técnico.',
    },
    {
      pregunta: '¿Cómo es la cotización?',
      respuesta: 'Primero coordinamos una reunión técnica. Después te pasamos el presupuesto con un cronograma estimado.',
    },
    {
      pregunta: '¿Llegan a mi zona?',
      respuesta: 'Estamos en San Fernando y trabajamos en CABA y Gran Buenos Aires. Si es más lejos, consultanos.',
    },
  ];
}
