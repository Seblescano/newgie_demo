import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Whatsapp } from './shared/whatsapp/whatsapp';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Whatsapp],
  template: '<router-outlet /><app-whatsapp />',
})
export class App {}
