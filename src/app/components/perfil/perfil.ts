import { Component } from '@angular/core';
import { ListaEnlaces } from '../lista-enlaces/lista-enlaces';
import { Destacado } from '../destacado/destacado';

@Component({
  imports: [ListaEnlaces, Destacado],
  selector: 'app-perfil',
  styleUrl: './perfil.css',
  templateUrl: './perfil.html',
})
export class Perfil {
  temaOscuro = localStorage.getItem('temaOscuro') !== 'false';
  cambiarTema() {
    this.temaOscuro = !this.temaOscuro;
    localStorage.setItem('temaOscuro', String(this.temaOscuro));
  }
}
