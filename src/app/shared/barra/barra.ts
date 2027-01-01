import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Cotizar } from '../cotizar/cotizacion';

/** Barra fija con el menú, igual en todas las páginas. */
@Component({
  selector: 'app-barra',
  imports: [Cotizar, RouterLink, RouterLinkActive],
  templateUrl: './barra.html',
  styleUrl: './barra.css',
})
export class Barra {}
