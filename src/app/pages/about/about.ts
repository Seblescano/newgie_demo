import { Reveal } from '../../shared/directives/reveal';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [Reveal, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly pillars = [
    {
      title: 'Documentación técnica',
      description:
        'Planificamos cada obra y montaje eléctrico con respaldo técnico antes de empezar a ejecutar.',
    },
    {
      title: 'Electricistas matriculados',
      description:
        'Trabajamos bajo normativa vigente para hoteles, comercios, consorcios, industria y residencias.',
    },
    {
      title: 'Control de calidad',
      description:
        'Verificamos cada instalación y terminación antes de la entrega para garantizar el resultado acordado.',
    },
  ];
}