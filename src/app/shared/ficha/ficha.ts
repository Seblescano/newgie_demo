import { Component, computed, inject, input } from '@angular/core';
import { DataService } from '../../core/services/data';

const conDato = (valor?: string): boolean => !!valor && valor !== 'Según proyecto';

/** Ficha técnica única para todas las obras: mismos datos, mismo orden y mismo tamaño. */
@Component({
  selector: 'app-ficha',
  template: `
    <dl>
      @for (d of datos(); track d.nombre) {
        <div><dt>{{ d.nombre }}</dt><dd>{{ d.valor }}</dd></div>
      }
    </dl>
  `,
  styleUrl: './ficha.css',
})
export class Ficha {
  private readonly obras = inject(DataService).projects;
  readonly slug = input.required<string>();

  /** Un dato se muestra solo si lo tienen todas las obras, para que ninguna ficha quede distinta. */
  readonly datos = computed(() => {
    const obra = this.obras().find((o) => o.slug === this.slug());
    return [
      { nombre: 'Qué hicimos', valor: obra?.scope, completo: this.obras().every((o) => conDato(o.scope)) },
      { nombre: 'Tipo', valor: obra?.type, completo: this.obras().every((o) => conDato(o.type)) },
      { nombre: 'Dónde', valor: obra?.location, completo: this.obras().every((o) => conDato(o.location)) },
      { nombre: 'Cuánto llevó', valor: obra?.duration, completo: this.obras().every((o) => conDato(o.duration)) },
    ].filter((d) => d.valor && d.completo);
  });
}
