import { Component, signal } from '@angular/core';
import { Perfil } from './components/perfil/perfil';

@Component({
  imports: [Perfil],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('link-bio');
}
