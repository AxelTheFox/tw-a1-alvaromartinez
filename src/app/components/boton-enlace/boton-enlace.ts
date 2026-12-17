import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-boton-enlace',
  styleUrl: './boton-enlace.css',
  templateUrl: './boton-enlace.html',
})
export class BotonEnlace {
  titulo = input.required<string>();
  url = input.required<string>();
  icono = input<string>('');
}
