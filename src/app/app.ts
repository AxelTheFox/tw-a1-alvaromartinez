import { Component, signal } from '@angular/core';
import { Perfil } from './components/perfil/perfil';
import { BotonEnlace } from './components/boton-enlace/boton-enlace';

@Component({
  imports: [Perfil, BotonEnlace],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('link-bio');
}
