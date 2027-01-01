import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Cotizar } from '../../shared/cotizar/cotizacion';
import { Pie } from '../../shared/pie/pie';

@Component({
  selector: 'app-legal',
  imports: [Cotizar, Pie, RouterLink],
  templateUrl: './legal.html',
  styleUrls: ['../../shared/base.css', './legal.css'],
})
export class Legal {
  private readonly router = inject(Router);

  readonly isPrivacy = computed(() =>
    this.router.url.includes('politica-de-privacidad')
  );
}