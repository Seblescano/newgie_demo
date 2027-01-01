import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { Cotizacion } from './cotizacion';

/** Ventana para pedir cotización: dos preguntas de un toque y un mensaje listo para WhatsApp. */
@Component({
  selector: 'app-ventana-cotizar',
  templateUrl: './ventana.html',
  styleUrl: './ventana.css',
})
export class VentanaCotizar {
  private readonly cotizacion = inject(Cotizacion);
  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');
  private readonly pregunta = viewChild.required<ElementRef<HTMLElement>>('pregunta');

  readonly preguntas = ['¿Qué necesitás?', '¿Para dónde es?', 'Contanos un poco más'];
  readonly trabajos = [
    'Electricidad',
    'Iluminación',
    'Agua y cañerías',
    'Baño o cocina',
    'Remodelación',
    'Obra nueva',
    'Mantenimiento',
    'Otra cosa',
  ];
  readonly lugares = ['Casa o departamento', 'Edificio o consorcio', 'Hotel', 'Local u oficina'];

  readonly paso = signal(0);
  readonly trabajo = signal('');
  readonly lugar = signal('');
  readonly nombre = signal('');
  readonly zona = signal('');
  readonly detalle = signal('');
  private readonly obra = signal('');

  /** Solo entra en el mensaje lo que la persona completó. */
  readonly mensaje = computed(() => {
    const nombre = this.nombre().trim();
    const datos = [
      ['Trabajo', this.trabajo()],
      ['Lugar', this.lugar()],
      ['Zona', this.zona().trim()],
      ['Detalle', this.detalle().trim()],
      ['Vi esta obra', this.obra()],
    ];
    return [
      `Hola NewGie, ${nombre ? `soy ${nombre} y ` : ''}quiero pedir una cotización.`,
      ...datos.filter(([, valor]) => valor).map(([dato, valor]) => `${dato}: ${valor}`),
    ].join('\n');
  });
  readonly enlace = computed(() => 'https://wa.me/5491151035503?text=' + encodeURIComponent(this.mensaje()));

  constructor() {
    effect(() => {
      const pedido = this.cotizacion.pedido();
      if (!pedido) return;
      this.cotizacion.pedido.set(null);
      this.trabajo.set(pedido.trabajo ?? '');
      this.lugar.set(pedido.lugar ?? '');
      this.obra.set(pedido.obra ?? '');
      this.paso.set(pedido.trabajo ? 1 : 0);
      this.dialogo().nativeElement.showModal();
    });
  }

  elegirTrabajo(valor: string): void {
    this.trabajo.set(valor);
    // Si el botón ya decía para dónde es, no se vuelve a preguntar.
    this.ir(this.lugar() ? 2 : 1);
  }

  elegirLugar(valor: string): void {
    this.lugar.set(valor);
    this.ir(2);
  }

  ir(paso: number): void {
    this.paso.set(paso);
    this.pregunta().nativeElement.focus();
  }

  cerrar(): void {
    this.dialogo().nativeElement.close();
  }

  /** Cierra al tocar el fondo, fuera de la ventana. */
  fondo(evento: MouseEvent): void {
    if (evento.target === this.dialogo().nativeElement) this.cerrar();
  }
}
