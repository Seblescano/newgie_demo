import { Reveal } from '../../shared/directives/reveal';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../../core/services/data';
import { ProjectCard } from '../../shared/components/project-card/project-card';

@Component({
  selector: 'app-home',
  imports: [Reveal, RouterLink, ProjectCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly dataService = inject(DataService);

  readonly services = this.dataService.services;
  readonly featuredProjects = this.dataService.featuredProjects;
  readonly faqs = this.dataService.faqs;

  readonly openFaqIndex = signal<number | null>(0);
  readonly whatsappUrl =
    'https://wa.me/5491151035503?text=' +
    encodeURIComponent('Hola NewGie, quiero pedir una cotización para una obra.');

  serviceWhatsappUrl(service: string): string {
    const message = `Hola NewGie, quiero cotizar: ${service}.`;
    return 'https://wa.me/5491151035503?text=' + encodeURIComponent(message);
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.update((current) => (current === index ? null : index));
  }
}