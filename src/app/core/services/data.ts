import { Injectable, computed, signal } from '@angular/core';
import { Project } from '../models/project.model';
import { FaqItem, ServiceItem } from '../models/service.model';

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly _services = signal<ServiceItem[]>([
    {
      id: 'obras-nuevas',
      title: 'Construcción de obras nuevas',
      shortDescription:
        'Ejecutamos edificaciones completas con materiales de primera línea y dirección técnica en obra.',
      highlights: ['Documentación técnica', 'Control de calidad', 'CABA y GBA'],
      icon: 'foundation',
    },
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
      slug: 'habitacion-doble-hotel',
      title: 'Remodelación hotelera — Habitación Doble',
      summary: 'Renovación integral de una habitación pensada para mejorar confort, funcionalidad y experiencia.',
      description: 'El proyecto contempló la renovación integral de una habitación doble, combinando mejoras constructivas y funcionales con una puesta en valor del espacio existente.',
      scope: 'Remodelación integral',
      duration: 'Ocho meses',
      location: 'Zona norte',
      type: 'Habitación doble',
      tags: ['Remodelación', 'Hotelería', 'Construcción'],
      coverImage: '/images/projects/habitacion-doble/DOBLE01.webp',
      gallery: [
        '/images/projects/habitacion-doble/DOBLE02.webp',
        '/images/projects/habitacion-doble/DOBLE03.webp',
        '/images/projects/habitacion-doble/DOBLE04.webp',
      ],
      featured: true,
    },
    {
      id: 'p2',
      slug: 'habitacion-singular-hotel',
      title: 'Remodelación hotelera — Habitación Simple',
      summary: 'Una renovación pensada para aprovechar cada espacio sin perder confort ni funcionalidad.',
      description: 'La intervención buscó renovar completamente el ambiente, optimizando su distribución y actualizando sus terminaciones para adaptarlo a las necesidades de la actividad hotelera.',
      scope: 'Remodelación interior',
      duration: '4 meses',
      location: 'Puerto Madero',
      type: 'Habitación simple',
      tags: ['Remodelación', 'Hotelería', 'Interiorismo'],
      coverImage: '/images/projects/SIMPLE01.jpg',
      gallery: [
        '/images/projects/SIMPLE02.jpg',
      ],
      featured: true,
    },
    {
      id: 'p3',
      slug: 'torre-gran-atlantida',
      title: 'Torre de vivienda Gran Atlántida',
      summary: 'Trabajos de instalaciones eléctricas, iluminación cañerías de detección de incendio, tableros de servicios generales.',
      description: 'El proyecto se enfocó en recuperar y actualizar distintos sectores del establecimiento, combinando la identidad existente con soluciones constructivas adaptadas a las necesidades actuales.',
      scope: 'Instalaciones eléctricas y de incendio',
      duration: '1 año',
      location: 'Azopardo y México',
      type: 'Departamentos de vivienda y áreas comunes',
      tags: ['Remodelación', 'Obra Nueva', 'Construcción'],
      coverImage: '/images/projects/frente.jpeg',
      gallery: [
        '/images/projects/interior.jpeg',
        '/images/projects/torre-atlantida-01.webp',
        '/images/projects/torre-atlantida-02.webp',
      ],
      featured: false,
    },
    {
      id: 'p4',
      slug: 'caneria-iluminacion-daisa',
      title: 'Cañería de iluminación Daisa',
      summary: 'Instalación de cañerías y canalizaciones para una infraestructura de iluminación segura y ordenada.',
      description: 'El trabajo comprendió la ejecución y colocación de cañerías destinadas al sistema de iluminación Daisa, preparando la infraestructura necesaria para una instalación prolija, funcional y segura.',
      scope: 'Instalación eléctrica',
      duration: 'Según proyecto',
      location: 'Buenos Aires',
      type: 'Cañería de iluminación',
      tags: ['Instalación eléctrica', 'Iluminación', 'Obra'],
      coverImage: '/images/projects/ILUMINACION01.jpeg',
      gallery: [
        '/images/projects/ILUMINACION02.jpeg',
        '/images/projects/ILUMINACION03.jpeg',
      ],
      featured: false,
    },
    {
      id: 'p5',
      slug: 'instalacion-luces-colgantes',
      title: 'Instalación de luces colgantes',
      summary: 'Incorporación de iluminación colgante para aportar funcionalidad y carácter a los espacios.',
      description: 'La intervención estuvo centrada en la instalación de luminarias colgantes, cuidando tanto su correcta fijación como la distribución de la iluminación dentro del espacio.',
      scope: 'Instalación de luminarias',
      duration: 'Según proyecto',
      location: 'Buenos Aires',
      type: 'Iluminación colgante',
      tags: ['Iluminación', 'Instalación', 'Mantenimiento'],
      coverImage: '/images/projects/ILUMINACION04.jpeg',
      gallery: [
        '/images/projects/ILUMINACION05.jpeg',
      ],
      featured: true,
    },
    {
      id: 'p6',
      slug: 'luminarias-led-temporizadores',
      title: 'Luminarias LED con temporizadores',
      summary: 'Soluciones de iluminación eficientes diseñadas para optimizar el consumo y automatizar su funcionamiento.',
      description: 'El proyecto incorporó luminarias LED junto con temporizadores para automatizar los períodos de funcionamiento, buscando mejorar la eficiencia del sistema de iluminación y optimizar el consumo energético.',
      scope: 'Instalación y automatización',
      duration: 'Según proyecto',
      location: 'Buenos Aires',
      type: 'Iluminación LED',
      tags: ['Iluminación LED', 'Eficiencia', 'Instalación'],
      coverImage: '/images/projects/ILUMINACION06.jpeg',
      gallery: [
        '/images/projects/ILUMINACION07.jpeg',
        '/images/projects/ILUMINACION08.jpeg',
        '/images/projects/ILUMINACION09.jpeg',
        '/images/projects/ILUMINACION10.jpeg',
        '/images/projects/ILUMINACION11.jpeg',
      ],
      featured: false,
    },
    {
      id: 'p7',
      slug: 'sensores-movimiento',
      title: 'Sensores de movimiento y apliques censados',
      summary: 'Automatización de la iluminación mediante sensores para mejorar eficiencia, seguridad y comodidad.',
      description: 'Se realizó la colocación de sensores de movimiento y apliques censados para automatizar la iluminación en sectores de circulación, permitiendo activar las luminarias únicamente cuando resulta necesario.',
      scope: 'Automatización de iluminación',
      duration: 'Según proyecto',
      location: 'Buenos Aires',
      type: 'Sensores y apliques',
      tags: ['Automatización', 'Iluminación', 'Instalación'],
      coverImage: '/images/projects/ILUMINACION11.jpeg',
      gallery: [
        '/images/projects/ILUMINACION06.jpeg',
      ],
      featured: false,
    },
    {
      id: 'p8',
      slug: 'remodelacion-bano',
      title: 'Remodelación e iluminación de baño',
      summary: 'Renovación de un espacio funcional incorporando nuevas soluciones de iluminación.',
      description: 'La intervención combinó trabajos de remodelación con la incorporación de nuevas soluciones de iluminación, buscando mejorar tanto la funcionalidad como la estética del ambiente.',
      scope: 'Remodelación e iluminación',
      duration: 'Según proyecto',
      location: 'Buenos Aires',
      type: 'Baño',
      tags: ['Remodelación', 'Baños', 'Iluminación'],
      coverImage: '/images/projects/ILUMINACION12.jpeg',
      gallery: [],
      featured: false,
    },
    {
      id: 'p9',
      slug: 'senalizacion-emergencia',
      title: 'Instalación de señalización de emergencia',
      summary: 'Incorporación de señalización luminosa para facilitar la identificación de las vías de evacuación.',
      description: 'El trabajo consistió en la instalación de un cartel luminoso de salida de emergencia, incorporando señalización visible para facilitar la orientación y evacuación ante una eventual emergencia.',
      scope: 'Instalación de señalización',
      duration: 'Según proyecto',
      location: 'Buenos Aires',
      type: 'Salida de emergencia',
      tags: ['Seguridad', 'Instalación eléctrica', 'Emergencias'],
      coverImage: '/images/projects/SALIDA-EMERGENCIA2.jpeg',
      gallery: [
        '/images/projects/SALIDA-EMERGENCIA.jpeg',
      ],
      featured: false,
    },
    {
      id: 'p10',
      slug: 'equipamiento-cocina',
      title: 'Instalación de equipamiento de cocina',
      summary: 'Montaje y conexión de equipamiento destinado a mejorar la funcionalidad y operación de la cocina.',
      description: 'El proyecto contempló la colocación y puesta en funcionamiento de distintos equipos de cocina, incluyendo horno, anafe y sistemas de extracción, adaptando las instalaciones a las necesidades del espacio.',
      scope: 'Instalación de equipamiento',
      duration: 'Según proyecto',
      location: 'Buenos Aires',
      type: 'Cocina',
      tags: ['Cocinas', 'Instalación', 'Equipamiento'],
      coverImage: '/images/projects/COCINA01.jpeg',
      gallery: [
        '/images/projects/COCINA02.jpeg',
      ],
      featured: false,
    },
    {
      id: 'p11',
      slug: 'interiorismo-departamento-gran-atlantida',
      title: 'Interiorismo en departamento Gran Atlántida',
      summary: 'Proyecto de interiorismo en un departamento de Gran Atlántida.',
      description: 'Se realizó el proyecto, instalación eléctrica, colocación de luminarias, fabricación de muebles a medida, empapelado, mampara y pintura.',
      scope: 'Instalación de equipamiento',
      duration: 'Según proyecto',
      location: 'Buenos Aires',
      type: 'Cocina',
      tags: ['Cocinas', 'Instalación', 'Equipamiento'],
      coverImage: '/images/projects/interior1.jpeg',
      gallery: [
        '/images/projects/interior2.jpeg',
        '/images/projects/interior3.jpeg',
      ],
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