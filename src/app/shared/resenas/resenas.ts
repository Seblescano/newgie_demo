import { Component, computed, input } from '@angular/core';
import { Reveal } from '../directives/reveal';
import { GOOGLE_URL } from '../../core/obras';

/** Opiniones publicadas en la ficha de Google de NewGie. Los textos van tal como los escribieron. */
@Component({
  selector: 'app-resenas',
  imports: [Reveal],
  templateUrl: './resenas.html',
  styleUrl: './resenas.css',
})
export class Resenas {
  readonly titulo = input('Lo que dicen nuestros clientes');
  /** Cuántas opiniones mostrar. Sin este dato van todas. */
  readonly cantidad = input<number>();
  readonly googleUrl = GOOGLE_URL;

  /** Las cinco tienen 5 estrellas en Google. */
  readonly resenas = [
    { nombre: 'Diego Lopez', texto: '100% recomendables! Buena predisposición,atentos a cada detalle y muy responsables.' },
    { nombre: 'Sebastian Gabriel Angelli', texto: 'Buena recomendación, Gran predisposición y cumplimiento de los trabajos solicitados!' },
    { nombre: 'William Antelo Escobar', texto: 'Excelente servicio y buenos profesionales!👏…' },
    { nombre: 'Agustina Bobbio', texto: 'Excelente trabajo! Estoy muy confirme!' },
    { nombre: 'Demy Perewb732j', texto: 'Excelente servicio. Buena recomendación...' },
  ];
  readonly visibles = computed(() => this.resenas.slice(0, this.cantidad()));
}
