import { Component, inject } from '@angular/core';
import { CursoService } from '../../services/curso.service';
import { Curso } from '../../models/curso';

@Component({
  selector: 'app-lista',
  standalone: false,
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {
  private readonly servicio = inject(CursoService);

  protected readonly cursos = this.servicio.cursos;
  protected readonly cargando = this.servicio.cargando;
  protected readonly error = this.servicio.error;

  protected alternarEstado(curso: Curso): void {
    this.servicio.cambiarEstado(curso);
  }

  protected eliminar(id: number): void {
    this.servicio.eliminar(id);
  }
}
