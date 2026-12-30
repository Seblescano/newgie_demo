import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { DataService } from '../../core/services/data';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css',
})
export class ProjectDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly dataService = inject(DataService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' }
  );

  readonly project = computed(() =>
    this.dataService.getProjectBySlug(this.slug())
  );

  readonly whatsappUrl = computed(() => {
    const title = this.project()?.title ?? 'un proyecto';
    return (
      'https://wa.me/5491151035503?text=' +
      encodeURIComponent(`Hola NewGie, quiero consultar por un trabajo similar a "${title}".`)
    );
  });
}