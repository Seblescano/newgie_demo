import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-legal',
  imports: [RouterLink],
  templateUrl: './legal.html',
  styleUrl: './legal.css',
})
export class Legal {
  private readonly router = inject(Router);

  readonly isPrivacy = computed(() =>
    this.router.url.includes('politica-de-privacidad')
  );
}