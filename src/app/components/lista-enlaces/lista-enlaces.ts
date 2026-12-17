import { Component } from '@angular/core';
import { BotonEnlace } from '../boton-enlace/boton-enlace';

@Component({
  imports: [BotonEnlace],
  selector: 'app-lista-enlaces',
  styleUrl: './lista-enlaces.css',
  templateUrl: './lista-enlaces.html',
})
export class ListaEnlaces {
  enlaces = [
    { titulo: 'GitHub', url: 'https://github.com/AxelTheFox', icono: 'fa-brands fa-github' },
    { titulo: 'Proyectos de GitHub', url: 'https://github.com/AxelTheFox?tab=repositories', icono: 'fa-brands fa-github' },
    { titulo: 'Twitter', url: 'https://x.com/axelthefox_', icono: 'fa-brands fa-x-twitter' },
    { titulo: 'Instagram', url: 'https://instagram.com/_axelthefox_', icono: 'fa-brands fa-instagram' },
    { titulo: 'LinkedIn', url: 'https://www.linkedin.com/in/%C3%A1lvaro-mart%C3%ADnez-cam%C3%BAs-090b7b280/', icono: 'fa-brands fa-linkedin' },
    { titulo: 'Telegram', url: 'https://t.me/Ax3lTheFox', icono: 'fa-brands fa-telegram' }
  ];
}
