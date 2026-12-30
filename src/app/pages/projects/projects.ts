import { Component, computed, inject, signal } from '@angular/core';
import { DataService } from '../../core/services/data';
import { Project } from '../../core/models/project.model';
import { ProjectCard } from '../../shared/components/project-card/project-card';

type CategoryFilter = 'todos' | Project['category'];

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  private readonly dataService = inject(DataService);

  readonly activeCategory = signal<CategoryFilter>('todos');

  readonly categories: { id: CategoryFilter; label: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'hoteleria', label: 'Hotelería' },
    { id: 'iluminacion', label: 'Iluminación' },
    { id: 'cocinas', label: 'Cocinas' },
    { id: 'residencial', label: 'Residencial' },
    { id: 'industrial', label: 'Industrial' },
  ];

  readonly filteredProjects = computed(() => {
    const category = this.activeCategory();
    const all = this.dataService.projects();
    return category === 'todos'
      ? all
      : all.filter((project) => project.category === category);
  });

  setCategory(category: CategoryFilter): void {
    this.activeCategory.set(category);
  }
}