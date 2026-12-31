import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../../core/services/data';
import { Reveal } from '../../shared/directives/reveal';

@Component({
  selector: 'app-propuesta',
  imports: [Reveal, RouterLink],
  templateUrl: './propuesta.html',
  styleUrls: ['./propuesta.css', './propuesta-secciones.css'],
})
export class Propuesta {
  private readonly data = inject(DataService);

  readonly googleUrl =
    'https://www.google.com/maps/place/NewGie/data=!4m2!3m1!1s0x694aaf99148151b7:0xbf17f557fb869f8c';

  readonly caminos = [
    {
      id: 'hogar',
      etiqueta: 'Para tu casa',
      titulo: 'Arreglos y mejoras',
      items: ['Luces, apliques y sensores', 'Tableros y térmicas', 'Baños y cocinas'],
      boton: 'Consultar por mi casa',
      mensaje: 'Hola NewGie, quiero consultar por un trabajo en mi casa: ',
    },
    {
      id: 'empresas',
      etiqueta: 'Para tu empresa',
      titulo: 'Obras e instalaciones',
      items: ['Obra nueva y remodelaciones', 'Hoteles, comercios y edificios', 'Cuadrillas y mantenimiento'],
      boton: 'Pedir una reunión',
      mensaje: 'Hola NewGie, quiero coordinar una reunión por una obra de mi empresa: ',
    },
  ];

  private readonly slugs = [
    'habitacion-singular-hotel',
    'instalacion-luces-colgantes',
    'caneria-iluminacion-daisa',
    'equipamiento-cocina',
  ];

  /** Versiones retocadas, solo para las portadas. */
  readonly portadas: Record<string, string> = {
    'instalacion-luces-colgantes': '/images/propuesta/colgantes.webp',
    'caneria-iluminacion-daisa': '/images/propuesta/daisa.webp',
  };

  readonly obras = computed(() =>
    this.slugs.flatMap((slug) => this.data.projects().filter((p) => p.slug === slug))
  );

  readonly rubros = [
    'Instalaciones eléctricas',
    'Iluminación',
    'Cañerías de detección de incendio',
    'Tableros de servicios generales',
  ];

  readonly pasos = [
    { titulo: 'Visita', texto: 'Vamos, miramos y escuchamos qué necesitás.' },
    { titulo: 'Presupuesto', texto: 'Te detallamos el trabajo, los materiales y los plazos.' },
    { titulo: 'Obra', texto: 'Ejecutamos con orden y te mantenemos al tanto.' },
    { titulo: 'Entrega', texto: 'Recorremos juntos el resultado y probamos todo.' },
  ];

  readonly resenas = [
    { nombre: 'Diego Lopez', texto: '100% recomendables! Buena predisposición,atentos a cada detalle y muy responsables.' },
    { nombre: 'Demy Perewb732j', texto: 'Excelente servicio. Buena recomendación...' },
    { nombre: 'Sebastian Gabriel Angelli', texto: 'Buena recomendación, Gran predisposición y cumplimiento de los trabajos solicitados!' },
    { nombre: 'Agustina Bobbio', texto: 'Excelente trabajo! Estoy muy confirme!' },
    { nombre: 'William Antelo Escobar', texto: 'Excelente servicio y buenos profesionales!👏…' },
  ];

  whatsapp(mensaje = 'Hola NewGie, quiero hacer una consulta.'): string {
    return 'https://wa.me/5491151035503?text=' + encodeURIComponent(mensaje);
  }

  ir(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
