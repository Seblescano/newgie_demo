import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cotizar } from '../cotizar/cotizacion';
import { VentanaCotizar } from '../cotizar/ventana';
import { GOOGLE_URL } from '../../core/obras';

/** Cierre de todas las páginas del sitio. Incluye la ventana de cotización. */
@Component({
  selector: 'app-pie',
  imports: [Cotizar, RouterLink, VentanaCotizar],
  templateUrl: './pie.html',
  styleUrl: './pie.css',
})
export class Pie {
  /** Obra que se está viendo, para nombrarla en el mensaje. */
  readonly obra = input<string>();

  /** Cada servicio abre la ventana con ese trabajo ya elegido. */
  readonly servicios = [
    { nombre: 'Instalaciones eléctricas', trabajo: 'Electricidad' },
    { nombre: 'Iluminación', trabajo: 'Iluminación' },
    { nombre: 'Agua y sanitarios', trabajo: 'Agua y cañerías' },
    { nombre: 'Remodelaciones', trabajo: 'Remodelación' },
    { nombre: 'Obras nuevas', trabajo: 'Obra nueva' },
  ];
  readonly googleUrl = GOOGLE_URL;
  readonly anio = new Date().getFullYear();
}
