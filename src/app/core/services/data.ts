import { Injectable, signal } from '@angular/core';
import { Project } from '../models/project.model';
import { PROYECTOS } from '../proyectos';

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly _projects = signal<Project[]>(PROYECTOS);

  readonly projects = this._projects.asReadonly();

  getProjectBySlug(slug: string): Project | undefined {
    return this._projects().find((p) => p.slug === slug);
  }
}