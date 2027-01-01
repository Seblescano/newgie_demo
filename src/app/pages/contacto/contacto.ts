import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cotizar } from '../../shared/cotizar/cotizacion';
import { Pie } from '../../shared/pie/pie';

@Component({
  selector: 'app-contacto',
  imports: [Cotizar, Pie, RouterLink],
  templateUrl: './contacto.html',
  styleUrls: ['../../shared/base.css', './contacto.css'],
})
export class Contacto {}
