import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected readonly nombreSistema = 'Gestor de Cursos';
  protected readonly subtitulo = 'Desarrollo de Aplicaciones Web Avanzado';
}
