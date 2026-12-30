import { Injectable, computed, signal } from '@angular/core';
import { Project } from '../models/project.model';
import { FaqItem, ServiceItem } from '../models/service.model';

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly _services = signal<ServiceItem[]>([
    {
      id: 'electricidad',
      title: 'Instalaciones eléctricas y tableros',
      shortDescription:
        'Montaje de tableros, cañerías Daisa, cableado integral, iluminación LED y fuerza motriz.',
      highlights: ['Electricistas matriculados', 'Tableros seccionales', 'Puesta a tierra'],
      icon: 'bolt',
    },
    {
      id: 'remodelaciones',
      title: 'Remodelaciones hoteleras e industriales',
      shortDescription:
        'Transformamos espacios existentes en ambientes funcionales, seguros y con terminaciones duraderas.',
      highlights: ['Hotelería y comercios', 'Sanitarias modernas', 'Plazos acordados'],
      icon: 'build',
    },
    {
      id: 'obras-nuevas',
      title: 'Construcción de obras nuevas',
      shortDescription:
        'Ejecutamos edificaciones completas con materiales de primera línea y dirección técnica en obra.',
      highlights: ['Documentación técnica', 'Control de calidad', 'CABA y GBA'],
      icon: 'foundation',
    },
    {
      id: 'sanitarias',
      title: 'Instalaciones de agua y sanitarias',
      shortDescription:
        'Instalaciones de agua y sanitarias para obras nuevas, remodelaciones y mantenimiento.',
      highlights: ['Obras nuevas', 'Remodelaciones', 'Mantenimiento'],
      icon: 'plumbing',
    },
    {
      id: 'mantenimiento',
      title: 'Cuadrillas y mantenimiento continuo',
      shortDescription:
        'Equipos especializados para preservar instalaciones eléctricas, edilicias y sanitarias.',
      highlights: ['Respuesta rápida', 'Soporte preventivo', 'Atención a consorcios'],
      icon: 'engineering',
    },
  ]);

  private readonly _projects = signal<Project[]>([
    {
      id: 'p1',
      slug: 'habitacion-singular-hotel',
      title: 'Habitación singular de hotel',
      summary:
        'Remodelación integral de habitación con iluminación de diseño, renovación eléctrica y terminaciones premium.',
      description:
        'Intervención completa en habitación individual: readecuación de circuitos eléctricos, iluminación ambiental cálida, pintura y acabados de estándar hotelero.',
      category: 'hoteleria',
      tags: ['Hotelería', 'Diseño', 'Remodelación'],
      location: 'CABA',
      status: 'completado',
      year: 2025,
      scope: 'Remodelación integral + iluminación LED',
      coverImage: '/images/projects/habitacion-singular.webp',
      gallery: [],
      featured: true,
    },
    {
      id: 'p2',
      slug: 'habitacion-doble-hotel',
      title: 'Habitación doble de hotel',
      summary:
        'Renovación de instalaciones eléctricas, sanitarias y revestimientos con estándar internacional.',
      description:
        'Reforma de habitación doble orientada a confort y durabilidad: tendido eléctrico normalizado, renovación de artefactos y terminaciones de alta resistencia.',
      category: 'hoteleria',
      tags: ['Hotelería', 'Remodelación', 'Acabados'],
      location: 'CABA',
      status: 'completado',
      year: 2025,
      scope: 'Instalaciones y terminaciones completas',
      coverImage: '/images/projects/habitacion-doble/download.webp',
      gallery: [
        '/images/projects/habitacion-doble/DOBLE02.webp',
        '/images/projects/habitacion-doble/DOBLE03.webp',
        '/images/projects/habitacion-doble/DOBLE04.webp',
      ],
      featured: true,
    },
    {
      id: 'p4',
      slug: 'instalacion-luces-colgantes',
      title: 'Instalación de luces colgantes',
      summary:
        'Montaje seguro, nivelación y puesta en funcionamiento de luminarias colgantes decorativas.',
      description:
        'Trabajo técnico de fijación, conexión en circuito dedicado y prueba de funcionamiento de luminarias suspendidas para ambiente comercial/residencial.',
      category: 'iluminacion',
      tags: ['Iluminación', 'Instalación', 'Mantenimiento'],
      location: 'GBA Norte',
      status: 'completado',
      year: 2025,
      scope: 'Montaje eléctrico y puesta en marcha',
      coverImage: '/images/projects/luces-colgantes.webp',
      gallery: [],
      featured: true,
    },
    {
      id: 'p5',
      slug: 'interiorismo-departamento-gran-atlantida',
      title: 'Interiorismo en departamento Gran Atlántida',
      summary:
        'Colocación y conexión de horno, anafe y sistemas de extracción en cocina moderna.',
      description:
        'Equipamiento integral de cocina: verificación de líneas eléctricas dedicadas, montaje de horno empotrado, anafe y campana extractora.',
      category: 'cocinas',
      tags: ['Cocinas', 'Instalación', 'Equipamiento'],
      location: 'Gran Buenos Aires',
      status: 'completado',
      year: 2025,
      scope: 'Equipamiento y conexiones eléctricas',
      coverImage: '/images/projects/gran-atlantida.webp',
      gallery: [],
      featured: true,
    },
  ]);

  private readonly _faqs = signal<FaqItem[]>([
    {
      question: '¿Qué tipos de proyectos y servicios realizan?',
      answer:
        'Realizamos instalaciones eléctricas y montaje de tableros, remodelaciones hoteleras, comerciales e industriales, obras nuevas, instalaciones sanitarias y mantenimiento continuo.',
    },
    {
      question: '¿Cuentan con electricistas matriculados?',
      answer:
        'Sí, trabajamos con electricistas matriculados y documentación técnica para obras, comercios, hoteles y consorcios.',
    },
    {
      question: '¿Ofrecen garantía por los trabajos realizados?',
      answer:
        'Sí. Antes de cada entrega realizamos un control técnico de calidad y garantizamos los trabajos ejecutados según el alcance acordado.',
    },
    {
      question: '¿Cómo es el proceso de cotización?',
      answer:
        'Nos escribís por WhatsApp o desde el formulario de contacto contando qué necesitás. Coordinamos una revisión técnica y te enviamos un presupuesto detallado.',
    },
    {
      question: '¿En qué zonas trabajan?',
      answer:
        'Tenemos base en San Fernando y cubrimos toda la Ciudad Autónoma de Buenos Aires (CABA) y el Gran Buenos Aires.',
    },
  ]);

  readonly services = this._services.asReadonly();
  readonly projects = this._projects.asReadonly();
  readonly faqs = this._faqs.asReadonly();
  readonly featuredProjects = computed(() =>
    this._projects().filter((p) => p.featured)
  );

  getProjectBySlug(slug: string): Project | undefined {
    return this._projects().find((p) => p.slug === slug);
  }
}