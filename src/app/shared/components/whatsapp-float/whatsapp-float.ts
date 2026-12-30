import { Component } from '@angular/core';

@Component({
  selector: 'app-whatsapp-float',
  templateUrl: './whatsapp-float.html',
  styleUrl: './whatsapp-float.css',
})
export class WhatsappFloat {
  readonly whatsappUrl =
    'https://wa.me/5491151035503?text=' +
    encodeURIComponent('Hola NewGie, quiero pedir una cotización.');
}