import { Reveal } from '../../shared/directives/reveal';
import { Component, computed, inject, signal } from '@angular/core';
import { DataService } from '../../core/services/data';
import { ProjectCard } from '../../shared/components/project-card/project-card';

@Component({
  selector: 'app-projects',
  imports: [Reveal, ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  private readonly dataService = inject(DataService);

  readonly activeCategory = signal('Todos');
  readonly search = signal('');

  readonly categories = [
    'Todos',
    'Remodelación',
    'Seguridad',
    'Instalación eléctrica',
    'Emergencias',
  ];

  readonly filteredProjects = computed(() => {
    const category = this.activeCategory();
    const text = this.search().trim().toLowerCase();
    return this.dataService
      .projects()
      .filter((p) => category === 'Todos' || p.tags.includes(category))
      .filter((p) => p.title.toLowerCase().includes(text));
  });

  setCategory(category: string): void {
    this.activeCategory.set(category);
  }
}
