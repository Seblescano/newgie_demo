import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  name = '';
  phone = '';
  zone = '';
  service = 'Instalaciones eléctricas y tableros';
  message = '';
  accepted = false;

  readonly submitted = signal(false);

  readonly serviceOptions = [
    'Instalaciones eléctricas y tableros',
    'Remodelaciones hoteleras e industriales',
    'Construcción de obras nuevas',
    'Instalaciones de agua y sanitarias',
    'Cuadrillas y mantenimiento continuo',
  ];

  sendViaWhatsApp(): void {
    if (!this.name.trim() || !this.message.trim() || !this.accepted) {
      return;
    }

    const lines = [
      `Hola NewGie, soy ${this.name.trim()}.`,
      `Servicio: ${this.service}`,
      this.zone.trim() ? `Zona: ${this.zone.trim()}` : '',
      this.phone.trim() ? `Teléfono de contacto: ${this.phone.trim()}` : '',
      `Consulta: ${this.message.trim()}`,
    ].filter(Boolean);

    const url =
      'https://wa.me/5491151035503?text=' + encodeURIComponent(lines.join('\n'));

    window.open(url, '_blank', 'noopener,noreferrer');
    this.submitted.set(true);
  }
}