import { Component, inject, signal } from '@angular/core';
import { CursoService } from '../../services/curso.service';

@Component({
  selector: 'app-formulario',
  standalone: false,
  styleUrl: './formulario.css',
  templateUrl: './formulario.html',
})
export class Formulario {
  private readonly servicio = inject(CursoService);

  protected readonly abierto = signal(false);
  protected readonly guardando = signal(false);
  protected readonly errorEnvio = signal<string | null>(null);

  protected nombre = '';
  protected docente = '';
  protected activo = true;
  protected enviado = false;

  protected get nombreInvalido(): boolean {
    return this.enviado && this.nombre.trim() === '';
  }

  protected get docenteInvalido(): boolean {
    return this.enviado && this.docente.trim() === '';
  }

  protected abrir(): void {
    this.limpiar();
    this.abierto.set(true);
  }

  protected cerrar(): void {
    if (!this.guardando()) {
      this.abierto.set(false);
    }
  }

  protected guardar(): void {
    this.enviado = true;
    if (this.nombreInvalido || this.docenteInvalido) {
      return;
    }

    this.guardando.set(true);
    this.errorEnvio.set(null);
    this.servicio
      .agregar({ nombre: this.nombre.trim(), docente: this.docente.trim(), activo: this.activo })
      .subscribe({
        next: () => {
          this.guardando.set(false);
          this.abierto.set(false);
          this.limpiar();
        },
        error: () => {
          this.guardando.set(false);
          this.errorEnvio.set('No se pudo guardar el curso. Intenta de nuevo.');
        },
      });
  }

  protected limpiar(): void {
    this.nombre = '';
    this.docente = '';
    this.activo = true;
    this.enviado = false;
    this.errorEnvio.set(null);
  }
}
