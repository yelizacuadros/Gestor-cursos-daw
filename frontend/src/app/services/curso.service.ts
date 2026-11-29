import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Curso } from '../models/curso';

/** URL base de la API de cursos (ASP.NET Core, puerto 5106 según launchSettings.json). */
const API_CURSOS = 'http://localhost:5106/api/cursos';

export type NuevoCurso = Omit<Curso, 'id'>;

/**
 * Estado de los cursos en el frontend, sincronizado con la API.
 * La lista se carga desde GET /api/cursos al crear el servicio; cada cambio
 * se envía a la API y solo se refleja en pantalla cuando el backend responde bien.
 */
@Injectable({ providedIn: 'root' })
export class CursoService {
  private readonly http = inject(HttpClient);

  readonly cursos = signal<Curso[]>([]);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  constructor() {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.http.get<Curso[]>(API_CURSOS).subscribe({
      next: (datos) => {
        this.cursos.set(datos);
        this.cargando.set(false);
        this.error.set(null);
      },
      error: () => this.fallar('No se pudo cargar la lista de cursos. ¿Está encendida la API?'),
    });
  }

  /** Envía el curso a la API; quien llama decide qué mostrar según el resultado. */
  agregar(datos: NuevoCurso): Observable<Curso> {
    return this.http.post<Curso>(API_CURSOS, datos).pipe(
      tap((creado) => this.cursos.update((lista) => [...lista, creado]))
    );
  }

  cambiarEstado(curso: Curso): void {
    const cambios: NuevoCurso = { nombre: curso.nombre, docente: curso.docente, activo: !curso.activo };
    this.http.put(`${API_CURSOS}/${curso.id}`, cambios).subscribe({
      next: () => {
        this.cursos.update((lista) =>
          lista.map((c) => (c.id === curso.id ? { ...c, activo: cambios.activo } : c))
        );
        this.error.set(null);
      },
      error: () => this.fallar('No se pudo cambiar el estado del curso.'),
    });
  }

  eliminar(id: number): void {
    this.http.delete(`${API_CURSOS}/${id}`).subscribe({
      next: () => {
        this.cursos.update((lista) => lista.filter((c) => c.id !== id));
        this.error.set(null);
      },
      error: () => this.fallar('No se pudo eliminar el curso.'),
    });
  }

  private fallar(mensaje: string): void {
    this.cargando.set(false);
    this.error.set(mensaje);
  }
}
