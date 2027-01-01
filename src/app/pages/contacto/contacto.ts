import { Component } from '@angular/core';
import { Cotizar } from '../../shared/cotizar/cotizacion';
import { Pie } from '../../shared/pie/pie';
import { Barra } from '../../shared/barra/barra';

@Component({
  selector: 'app-contacto',
  imports: [Barra, Cotizar, Pie],
  templateUrl: './contacto.html',
  styleUrls: ['../../shared/base.css', './contacto.css'],
})
export class Contacto {}
