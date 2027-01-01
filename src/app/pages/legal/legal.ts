import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Pie } from '../../shared/pie/pie';
import { Barra } from '../../shared/barra/barra';

@Component({
  selector: 'app-legal',
  imports: [Barra, Pie],
  templateUrl: './legal.html',
  styleUrls: ['../../shared/base.css', './legal.css'],
})
export class Legal {
  private readonly router = inject(Router);

  readonly isPrivacy = computed(() =>
    this.router.url.includes('politica-de-privacidad')
  );
}